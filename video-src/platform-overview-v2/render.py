"""Render index.html to MP4 frame by frame (deterministic, no dropped frames).

Usage:
  python render.py                 # full render -> ../../videos/accugps-platform-overview-hero-v2.mp4 + poster
  python render.py --stills 1 3 6  # just save PNG stills at those seconds (for review)

Needs: pip install playwright imageio-ffmpeg ; playwright install chromium
"""
import subprocess, sys, pathlib
import imageio_ffmpeg
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = ROOT / "videos" / "accugps-platform-overview-hero-v2.mp4"
POSTER = ROOT / "images" / "accugps-platform-overview-hero-v2-poster.jpg"
FPS, W, H, DSF = 30, 1280, 800, 1.5
FF = imageio_ffmpeg.get_ffmpeg_exe()


def open_page(p):
    b = p.chromium.launch(executable_path=__import__("os").path.expandvars(r"%LOCALAPPDATA%/ms-playwright/chromium-1223/chrome-win64/chrome.exe"))
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=DSF)
    pg.goto((HERE / "index.html").as_uri() + "?render=1")
    pg.evaluate("window.__ready")
    return b, pg


def shot(pg, t, fmt="jpeg"):
    pg.evaluate(f"window.__seek({t})")
    return pg.screenshot(type=fmt, quality=95) if fmt == "jpeg" else pg.screenshot(type="png")


def main():
    args = sys.argv[1:]
    with sync_playwright() as p:
        b, pg = open_page(p)
        if args[:1] == ["--stills"]:
            outdir = HERE / "stills"; outdir.mkdir(exist_ok=True)
            for s in args[1:]:
                (outdir / f"t{float(s):05.2f}.png").write_bytes(shot(pg, float(s), "png"))
            b.close(); return
        dur = pg.evaluate("window.__dur")
        n = int(dur * FPS)
        ff = subprocess.Popen([FF, "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                               "-vf", f"scale={W}:{H}:flags=lanczos", "-c:v", "libx264", "-preset", "slow",
                               "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", str(OUT)],
                              stdin=subprocess.PIPE)
        for i in range(n):
            ff.stdin.write(shot(pg, i / FPS))
            if i % 60 == 0: print(f"frame {i}/{n}", flush=True)
        ff.stdin.close(); ff.wait()
        # poster: the live-video moment (most representative single frame)
        POSTER.write_bytes(shot(pg, 7.9))
        b.close()
    subprocess.run([FF, "-v", "error", "-y", "-i", str(POSTER), "-vf", f"scale={W}:{H}", "-q:v", "4", str(POSTER)], check=False)
    print("wrote", OUT, f"{OUT.stat().st_size/1e6:.2f} MB")


if __name__ == "__main__":
    main()
