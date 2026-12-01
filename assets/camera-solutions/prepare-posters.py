"""Extract covers from existing public project clips without changing the clips."""
from pathlib import Path
import hashlib
import json
import subprocess
import imageio_ffmpeg

root = Path(__file__).resolve().parents[2]
dest = Path(__file__).resolve().parent
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
manifest = json.loads((dest / 'manifest.json').read_text())
for source, name in [('videos/Road-View-Truck.mp4', 'road-poster.jpg'), ('videos/In-Cabin-Truck.mp4', 'cabin-poster.jpg')]:
    subprocess.run([ffmpeg, '-y', '-ss', '1', '-i', str(root / source), '-frames:v', '1', '-vf', 'scale=960:-2', '-q:v', '3', str(dest / name)], capture_output=True, check=True)
    data = (dest / name).read_bytes()
    manifest = [entry for entry in manifest if entry['file'] != name]
    manifest.append(dict(file=name, source=source + ' frame at 1 second, scaled to 960px width', bytes=len(data), sha256=hashlib.sha256(data).hexdigest()))
for source in ['assets/camera-solutions/aio-setup.mp4', 'assets/camera-solutions/mdvr-setup.mp4']:
    subprocess.run([ffmpeg, '-v', 'error', '-i', str(root / source), '-t', '1', '-f', 'null', '-'], capture_output=True, check=True)
    print('Decoded first second:', source)
(dest / 'manifest.json').write_text(json.dumps(manifest, indent=2))
page = root / 'concepts/accugps_camera_solutions_v2.html'
text = page.read_text(encoding='utf-8')
for label, poster in [('Recorded road', 'road-poster.jpg'), ('Recorded in-cabin', 'cabin-poster.jpg')]:
    text = text.replace('preload="none" aria-label="' + label, 'preload="none" poster="../assets/camera-solutions/' + poster + '" aria-label="' + label)
page.write_text(text, encoding='utf-8')
