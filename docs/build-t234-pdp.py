"""T-234 page using the current product template and verified catalog facts."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]
s=(root/'accugps_magnetic_tracker.html').read_text(encoding='utf-8')
s=s.replace('MAGNETIC','T234').replace('Magnetic','T-234').replace('magnetic','t234')
s=s.replace('AST-01-001','T234-01-001')
s=s.replace('T-234 Asset Tracker','T-234 4G Asset Tracker')
s=s.replace('accugps-t234-asset-tracker','accugps-t-234-4g-asset-tracker')
s=s.replace('Track the asset.<br>Plan for the field.','Built for assets.<br>Ready for the long term.')
s=s.replace('TRACK THE ASSET.','KEEP ASSETS VISIBLE.').replace('PLAN FOR THE FIELD.','PLAN FOR THE LONG TERM.')
s=s.replace('T-234 mounting and battery-powered tracking for trailers, equipment, and other suitable assets. Plan placement and service around how your assets move.','Battery-powered 4G tracking for trailers, containers, and equipment. Review reported locations, set boundaries, and plan longer deployments.')
s=s.replace('T-234 mount','4G connectivity').replace('Approx. 5-year battery life','Up to 5-year battery life')
s=re.sub(r'<p class="fitnote">.*?</p>','<p class="fitnote">Battery life depends on reporting frequency, movement, reception, and temperature. Confirm mounting, coverage, and reporting settings before deployment.</p>',s,count=1,flags=re.S)
views=[('T234-01-hero.png','T-234 hardware marketing illustration','Device'),('T234-04-mobile-app.png','Recorded T-234 mobile marketing example','Mobile example'),('T234-03-dashboard.png','Recorded T-234 platform marketing example','Platform example')]
gallery='<div class="thumbs" role="group" aria-label="T-234 image views">'+''.join(f'<button type="button" data-image="./assets/t234-pdp/{src}" data-alt="{alt}" aria-pressed="{str(i==0).lower()}" aria-controls="image-t234"><img src="./assets/t234-pdp/{src}" alt="" loading="lazy">{label}</button>' for i,(src,alt,label) in enumerate(views))+'</div>'
s=re.sub(r'<div class="thumbs".*?</div>',gallery,s,count=1,flags=re.S)
s=s.replace('./assets/tracking-solutions/t234-hero.png','./assets/t234-pdp/T234-01-hero.png')
s=s.replace('Illustrated t234 asset tracker','T-234 hardware marketing illustration')
s=s.replace('Supplied product illustrations. Mounting scenes and physical scale are illustrative.','Existing T-234 marketing assets. App screens are recorded examples. Runtime varies with use and reporting settings.')
s=s.replace('grid-template-columns:repeat(5,minmax(0,1fr))','grid-template-columns:repeat(3,minmax(0,1fr))')
rows=[
 ('Model / SKU','T-234 / T234-01-001','Identifies this product separately from the Magnetic and LTE trackers.'),
 ('Device type','Battery-powered 4G asset tracker','Track suitable equipment and assets without relying on vehicle power.'),
 ('Battery life','Up to 5 years','Catalog rating. Reporting frequency, reception, movement, and temperature affect actual runtime.'),
 ('Positioning','GPS, GLONASS, Galileo, BDS','Multiple satellite systems support positioning. A clear reception path still matters.'),
 ('Cellular connection','4G','Confirm supported bands, network coverage, and provisioning for your deployment.'),
 ('Enclosure rating','IP67','Dust and water ingress rating in the current listing. Follow the supplied installation and sealing instructions.'),
 ('Geofence regions','Up to 64','Define supported location boundaries and configure notifications.'),
 ('Location storage','Up to 96,000 points','Catalog capacity. Confirm reporting and upload settings for your application.'),
 ('Bluetooth','Sensor and tag support','Confirm supported sensor models, pairing, accessories, and service before ordering.'),
 ('Dimensions','4.25 × 2.56 × 1.38 in','Listed device size. Allow space for mounting and access.'),
 ('Weight','200 g','Listed device weight, excluding any separate mounting hardware.'),
 ('Warranty','1 year','See current terms and contact customer care for coverage details.'),
 ('Hardware','$60 per device','One-time charge at the first payment.'),
 ('Monthly service','$9.99/month per device','Starts at purchase and renews until canceled.'),
 ('Initial payment','$69.99 per device, before tax','Hardware and first month are charged together.')]
s=re.sub(r'<tbody>.*?</tbody>','<tbody>'+''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a,b,c in rows)+'</tbody>',s,count=1,flags=re.S)
s=s.replace('Summary of confirmed product and service facts, not a manufacturer datasheet.','Specifications reflect the current T-234 catalog listing, not an independently verified manufacturer datasheet.')
s=s.replace('Request battery capacity, charging method, and expected runtime for your actual movement and update settings.','Confirm battery care, charging method, reporting interval, and expected runtime for your operating pattern.')
s=s.replace('Confirm holding requirements, mounting security, temperature range, and ingress rating for your operating conditions.','The hardware graphic shows mounting flanges. Confirm supplied fasteners, mounting position, sealing, and operating temperature.')
s=s.replace('Confirm cellular variant, supported bands, SIM provisioning, reporting interval, dimensions, and weight for the supplied unit.','Confirm LTE bands, regional coverage, SIM provisioning, and compatible Bluetooth sensors for the supplied unit.')
setup='''<section class="section" id="setup"><div class="wrap"><div class="sectionhead"><div><span class="eyebrow">02 / Deployment planning</span><h2>Fit the device.<br>Set the reporting.</h2></div><p>Battery life and useful reporting start with the right setup. Follow the instructions supplied with your T-234.</p></div><div class="planning"><article><span class="num">01 / Mount</span><h3>Choose a secure position.</h3><p>Check the mounting surface, fasteners, environmental exposure, and access for battery maintenance.</p></article><article><span class="num">02 / Connect</span><h3>Confirm reception.</h3><p>Check cellular coverage and satellite reception before fixing the device in its final position.</p></article><article><span class="num">03 / Configure</span><h3>Balance updates and runtime.</h3><p>Set reporting and geofences for how the asset moves. Confirm the effect of frequent updates on battery life.</p></article></div></div></section>'''
s=re.sub(r'<section class="section" id="setup">.*?</section>',setup,s,count=1,flags=re.S)
faqs=[('Is this the Magnetic Asset Tracker?','No. T-234 is a separate product, SKU T234-01-001. Confirm the mounting method and accessories for this model.'),('Will the battery always last five years?','No. Up to five years is the catalog rating. Actual runtime depends on reporting frequency, movement, reception, and temperature.'),('What does IP67 mean for installation?','The listing specifies IP67. Follow the supplied sealing and mounting instructions, and confirm suitability for your operating environment.'),('Can I connect temperature sensors?','The catalog lists Bluetooth sensor and tag support. Confirm the compatible sensor model, accessories, and account configuration with AccuGPS.'),('When does monthly service start?','At purchase. Pay $60 hardware plus $9.99 for the first month per device. Each device renews separately at $9.99/month until canceled.'),('Where can I check returns and warranty?','The catalog lists a one-year warranty. Review the current return policy and confirm warranty coverage with customer care before ordering.')]
faq='<section class="section" id="questions"><div class="wrap faqgrid"><div><span class="eyebrow">Before you order</span><h2>The practical<br>questions.</h2></div><div>'+''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in faqs)+'</div></div></section>'
s=re.sub(r'<section class="section" id="questions">.*?</section>',faq,s,count=1,flags=re.S)
s=re.sub(r'<section class="section sage" id="reviews">.*?</section>','',s,count=1,flags=re.S)
s=s.replace('src="./images/accugps-platform-live-map.jpg"','src="./assets/t234-pdp/T234-03-dashboard.png"')
s=s.replace('<title>T-234 4G Asset Tracker | AccuGPS</title>','<title>T-234 4G Asset Tracker | AccuGPS</title>')
# Standalone concept and production share one body; native Wix provides chrome.
(root/'accugps_t234_tracker.html').write_text(s,encoding='utf-8')
concept=s.replace('./assets/','../assets/').replace('./images/','../images/')
footer=re.search(r'<footer.*?</footer>',(root/'accugps_footer.html').read_text(encoding='utf-8'),re.S).group(0)
concept=concept.replace('</body>',footer.replace('./images/','../images/')+'</body>')
(root/'concepts/accugps_t234_pdp_v2.html').write_text(concept,encoding='utf-8')
plans=json.loads((root/'docs/handoffs/t234-immediate-plans.json').read_text())['plans']
velo=(root/'docs/velo-magnetic-page-script.js').read_text(encoding='utf-8')
velo=velo.replace('MAGNETIC','T234').replace('Magnetic','T-234').replace('magnetic','t234').replace('77c223e1-e2cb-9785-7636-b221353ed349','27e201d3-4ad6-4d76-acc0-30ae611a8fdf')
# Restore valid identifiers affected by the display-name substitution.
velo=velo.replace('purchaseT-234','purchaseT234')
velo=re.sub(r'const T234_UNIT_PLANS = \[.*?\n\];','const T234_UNIT_PLANS = '+json.dumps([[p['id'],p['pricingVariant']['id']] for p in plans],indent=2)+';',velo,flags=re.S)
(root/'docs/velo-t234-page-script.js').write_text(velo,encoding='utf-8')
test=(root/'docs/handoffs/magnetic-subscription-cart.check.cjs').read_text().replace('magnetic','t234').replace('MAGNETIC','T234')
(root/'docs/handoffs/t234-subscription-cart.check.cjs').write_text(test)
(root/'assets/pdp-summaries/t234-summary.txt').write_text('T-234 4G Asset Tracker, T234-01-001\nCurrent catalog summary, December 5, 2026. Not a manufacturer datasheet.\n'+ '\n'.join(a+': '+b+'. '+c for a,b,c in rows)+'\nhttps://www.accugps.com/customer-care\n',encoding='utf-8')
print('Built T-234 production, concept, Velo bridge, summary and checkout checks.')
