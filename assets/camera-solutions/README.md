# Fleet Camera Systems concept assets

Curated November 27, 2026 from the owner's `videos/` packages. Original packages and production assets are preserved.

- `aio-hero.png`, `aio-full.png`: All-In-One image pack revision 2.
- `mdvr-system.png`, `cabin-head.png`, `dual-head.png`, `aux-head.png`: MDVR camera image pack.
- `aio-setup.mp4`, `aio-poster.png`: 24-second All-In-One Live Video revision 2 and its matching poster.
- `mdvr-setup.mp4`, `mdvr-poster.png`: 24-second MDVR installation / Live Video revision 1 and its poster.
- `road-poster.jpg`, `cabin-poster.jpg`: covers extracted at one second from the existing project sample clips. Regenerate with `python assets/camera-solutions/prepare-posters.py` (requires imageio-ffmpeg).

Exact sources, byte sizes and SHA-256 hashes are in `manifest.json`. Product stills are supplied generated/retouched illustrations based on hardware references, not new photography or engineering CAD. MDVR overview depicts compatible components, not bundle contents.

**2026-11-29 update:** owner asked for the corner AccuGPS watermark (top-left of each render, separate from the label printed on the device itself) to be removed, same as the tracking-solutions page assets the day before. Edited all 6 product stills (`aio-hero.png`, `aio-full.png`, `mdvr-system.png`, `cabin-head.png`, `dual-head.png`, `aux-head.png`) in place, pasting an adjacent patch of each image's own flat studio background over the watermark; no other pixels, geometry, or video content touched. New sizes/checksums are in `manifest.json`.

Both animation workflows are native 3D illustrations with fictional map names and video feeds. They do not demonstrate actual image quality, latency, activation timing, vehicle-specific installation, or a customer's configured system. MDVR heads require a compatible recorder and wired connections. Source notes are in `videos/mdvr-install-animation/README.txt` and the AIO Live Video revision 2 ZIP's README.

The concept separately references `videos/Road-View-Truck.mp4`, `videos/In-Cabin-Truck.mp4`, `images/accugps-platform-live-video-dual.jpg`, and `images/AccuGPSLogo.svg`. These were already used in the homepage concepts. No private customer account captures were added.
