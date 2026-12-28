"""Bake the homepage's customer-logo marquee into product detail pages.

Run: python docs/sync-customer-logos.py
Source: docs/shared-customer-logos.html and docs/shared-customer-logos.css.
Inserted right before each page's </main>, so it sits above the footer.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    'accugps_obd_tracker.html', 'accugps_aio_camera.html', 'accugps_t234_tracker.html',
    'accugps_magnetic_tracker.html', 'accugps_4g_lte_tracker.html', 'accugps_mdvr.html',
    'accugps_camera_dual_ai.html', 'accugps_camera_in_cabin.html', 'accugps_camera_auxiliary.html',
]
CSS = (ROOT / 'docs/shared-customer-logos.css').read_text(encoding='utf-8').strip()
SECTION = (ROOT / 'docs/shared-customer-logos.html').read_text(encoding='utf-8').strip()
STYLE = '<style id="accugps-shared-customer-logos-styles">\n' + CSS + '\n</style>'
SECTION_RE = re.compile(
    r'<section class="customer-proof" id="accugps-shared-customer-logos".*?</section>', re.S
)

def apply(path):
    content = path.read_text(encoding='utf-8')
    if SECTION_RE.search(content):
        content, count = SECTION_RE.subn(lambda _: SECTION, content)
        if count != 1:
            raise ValueError(f'Expected one marquee section in {path}, got {count}')
    else:
        at = content.lower().rfind('</main>')
        if at < 0:
            raise ValueError(f'No </main> insertion point: {path}')
        content = content[:at] + SECTION + '\n' + content[at:]
    content = re.sub(r'<style id="accugps-shared-customer-logos-styles">.*?</style>\s*', '', content, flags=re.S)
    content = content.replace('</head>', STYLE + '\n</head>', 1)
    if content != path.read_text(encoding='utf-8'):
        path.write_text(content, encoding='utf-8')
        print(path.relative_to(ROOT))

if __name__ == '__main__':
    for name in PAGES:
        apply(ROOT / name)
