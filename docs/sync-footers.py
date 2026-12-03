"""Bake the homepage footer into standalone pages, without a runtime dependency.

Run: python docs/sync-footers.py
Source: docs/shared-footer.html and docs/shared-footer.css.
Archived concepts and Wix FAQ/schema fragments are intentionally excluded.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
ACTIVE_CONCEPTS = [
    'accugps_homepage_fieldguide_concept.html', 'accugps_tracking_solutions_v2.html',
    'accugps_camera_solutions_v2.html', 'accugps_platform_v2.html',
    'accugps_lte_pdp_v2.html', 'accugps_magnetic_pdp_v2.html',
    'accugps_mdvr_pdp_v2.html', 'accugps_api_v2.html',
]
CSS = (ROOT / 'docs/shared-footer.css').read_text(encoding='utf-8').strip()
TEMPLATE = (ROOT / 'docs/shared-footer.html').read_text(encoding='utf-8').strip()
STYLE = '<style id="accugps-shared-footer-styles">\n' + CSS + '\n</style>'

def apply(path):
    content = path.read_text(encoding='utf-8')
    prefix = '../' if path.parent.name == 'concepts' else ''
    footer = TEMPLATE.replace('{{ASSET_PREFIX}}', prefix)
    if re.search(r'<footer\b', content, re.I):
        content, count = re.subn(r'<footer\b[^>]*>.*?</footer>', lambda _: footer, content, flags=re.S|re.I)
        if count != 1:
            raise ValueError(f'Expected one footer in {path}, got {count}')
    else:
        # Put it after main content and before scripts where possible.
        at = content.lower().rfind('</main>')
        if at < 0:
            at = content.lower().rfind('</body>')
        else:
            at += len('</main>')
        if at < 0:
            raise ValueError(f'No insertion point: {path}')
        content = content[:at] + '\n' + footer + '\n' + content[at:]
    content = re.sub(r'<style id="accugps-shared-footer-styles">.*?</style>\s*', '', content, flags=re.S)
    content = content.replace('</head>', STYLE + '\n</head>', 1)
    if content != path.read_text(encoding='utf-8'):
        path.write_text(content, encoding='utf-8')
        print(path.relative_to(ROOT))

if __name__ == '__main__':
    for path in sorted(ROOT.glob('accugps_*.html')):
        if path.name not in {'accugps_wix_faq_blocks.html', 'accugps_footer.html'}:
            apply(path)
    for name in ACTIVE_CONCEPTS:
        apply(ROOT / 'concepts' / name)
    (ROOT / 'accugps_footer.html').write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>AccuGPS footer</title><meta name="robots" content="noindex">'
        '<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700;800&amp;display=swap" rel="stylesheet">'
        '<style>html,body{margin:0;padding:0;background:#CFDDDF}</style>' + STYLE + '</head><body>'
        + TEMPLATE.replace('{{ASSET_PREFIX}}', '') + '</body></html>', encoding='utf-8')
