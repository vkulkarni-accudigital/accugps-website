"""One-product migration to the approved immediate-billing checkout pattern."""
from pathlib import Path
import re,json
root=Path(__file__).resolve().parents[1]
p=root/'concepts/accugps_magnetic_pdp_v2.html'
s=p.read_text(encoding='utf-8')
lte=(root/'accugps_4g_lte_tracker.html').read_text(encoding='utf-8')
a=s.index('<div class="pricebox">');b=s.index('<p class="fitnote">',a)
box=lte[lte.index('<div class="pricebox">'):lte.index('<p class="fitnote">')]
box=box.replace('lte-quantity','magnetic-quantity')
s=s[:a]+box+s[b:]
s=s.replace('First-year inclusion and renewal shown separately.','One hardware charge, followed by monthly service per device.')
s=re.sub(r'<tr><th scope="row">Initial purchase</th>.*?<tr><th scope="row">Monthly renewal</th>.*?</tr>', '<tr><th scope="row">Hardware</th><td>$60 per device</td><td>One-time charge at the first payment.</td></tr><tr><th scope="row">Monthly service</th><td>$9.99/month per device</td><td>Starts at purchase and renews until canceled.</td></tr><tr><th scope="row">Initial payment</th><td>$69.99 per device, before tax</td><td>Hardware and first month are charged together.</td></tr>',s,flags=re.S)
s=re.sub(r'<details><summary>What happens after the first year\?</summary>.*?</details>','<details><summary>When does monthly service start?</summary><p>At purchase. Pay $60 hardware plus $9.99 for the first month per device. Service renews at $9.99/month until canceled. Each tracker has its own subscription.</p></details>',s,flags=re.S)
# Five supplied package views, with extra corner logos removed.
views=[('../assets/tracking-solutions/magnetic-hero.png','Illustrated magnetic asset tracker','Device'),('../assets/magnetic-pdp/accugps-magnetic-02-front-clean.png','Illustrated magnetic tracker front view','Front view'),('../assets/magnetic-pdp/accugps-magnetic-03-detail-clean.png','Illustrated magnetic tracker case detail','Case detail'),('../assets/magnetic-pdp/accugps-magnetic-04-mounted-clean.png','Illustrated magnetic tracker on a steel asset frame','Placement'),('../assets/magnetic-pdp/accugps-magnetic-05-handheld-clean.png','Illustrated magnetic tracker held in a hand','Scale illustration')]
thumbs='<div class="thumbs" role="group" aria-label="magnetic image views">'+''.join(f'<button type="button" data-image="{src}" data-alt="{alt}" aria-pressed="{str(i==0).lower()}" aria-controls="image-magnetic"><img src="{src}" alt="" loading="lazy">{label}</button>' for i,(src,alt,label) in enumerate(views))+'</div>'
s=re.sub(r'<div class="thumbs".*?</div>',thumbs,s,count=1,flags=re.S)
s=s.replace('.thumbs{display:grid;grid-template-columns:repeat(2,1fr)', '.thumbs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))')
controller=lte[lte.index('<script>\n(function(){'):lte.index('</script>',lte.index('<script>\n(function(){'))+9]
controller=controller.replace('lte-immediate-v1','magnetic-immediate-v1').replace('LTE','Magnetic').replace('accugps-4g-lte-tracker','accugps-magnetic-asset-tracker')
s=s.replace('</body>',controller+'</body>')
css=lte[lte.index('<style id="lte-checkout-styles">'):lte.index('</style>',lte.index('<style id="lte-checkout-styles">'))+8]
css=css.replace('lte-checkout-styles','magnetic-checkout-styles').replace('lte-quantity','magnetic-quantity')
css=css.replace('</style>','.thumbs{grid-template-columns:repeat(5,minmax(0,1fr))}.thumbs button{min-width:0;padding:8px 3px;font-size:11px}.thumbs img{height:52px}.sectionnav{position:relative;top:auto}</style>')
s=s.replace('</head>',css+'</head>')
assert not re.search(r'\$129|\$12\.99|first.year|year one',s,re.I)
if 'id="magnetic-iframe-scroll"' not in s:
 s=s.replace('</head>', '<script id="magnetic-iframe-scroll">'+(root/'docs/pdp-v2/magnetic-iframe-scroll.js').read_text(encoding='utf-8')+'</script></head>')
p.write_text(s,encoding='utf-8')
production=s.replace('../assets/','./assets/').replace('../images/','./images/')
production=re.sub(r'<header class="top">.*?</header>','',production,flags=re.S)
production=re.sub(r'<footer.*?</footer>','',production,flags=re.S)
production=production.replace('<meta name="robots" content="noindex,nofollow">','').replace(' | AccuGPS concept',' | AccuGPS')
(root/'accugps_magnetic_tracker.html').write_text(production,encoding='utf-8')
plans=json.loads((root/'docs/handoffs/magnetic-immediate-plans.json').read_text())['plans']
velo=(root/'docs/velo-lte-page-script.js').read_text(encoding='utf-8')
velo=velo.replace('LTE','MAGNETIC').replace('Lte','Magnetic').replace('lte','magnetic').replace('994f729a-4506-f9fd-72c7-ef59fd375246','77c223e1-e2cb-9785-7636-b221353ed349')
velo=re.sub(r'const MAGNETIC_UNIT_PLANS = \[.*?\n\];','const MAGNETIC_UNIT_PLANS = '+json.dumps([[x['id'],x['pricingVariant']['id']] for x in plans],indent=2)+';',velo,flags=re.S)
velo=velo.replace('AccuGPS 4G MAGNETIC GPS Tracker','AccuGPS Magnetic Asset Tracker').replace('complete MAGNETIC package','complete Magnetic package')
velo=velo.replace('fimagneticr','filter')
(root/'docs/velo-magnetic-page-script.js').write_text(velo,encoding='utf-8')
test=(root/'docs/handoffs/lte-subscription-cart.check.cjs').read_text(encoding='utf-8').replace('lte','magnetic').replace('LTE','MAGNETIC').replace('accugps_4g_magnetic_tracker.html','accugps_magnetic_tracker.html')
test=test.replace('fimagneticr','filter')
(root/'docs/handoffs/magnetic-subscription-cart.check.cjs').write_text(test,encoding='utf-8')
summary=(root/'assets/pdp-summaries/magnetic-summary.txt')
summary.write_text('''Magnetic Asset Tracker, AST-01-001
Product summary, December 4, 2026. Not a manufacturer datasheet.
Battery powered. Magnetic attachment to suitable ferromagnetic surfaces.
Approximately five years battery life, confirmed by AccuGPS. Actual runtime varies
with reporting settings, movement, reception and temperature.
$60 hardware plus $9.99/month per device, starting at purchase.
$69.99 initial payment per device before applicable tax. Renews until canceled.
Each tracker has its own subscription, no included year or free trial.
Follow the supplied device instructions for battery care, mounting and activation.
Exact dimensions, battery capacity, LTE bands and ingress rating are unconfirmed.
https://www.accugps.com/accugps-magnetic-asset-tracker
info@accugps.com | (888) 519-9128
''',encoding='utf-8')
print('Prepared Magnetic HTML, summary, bridge and controller tests.')
