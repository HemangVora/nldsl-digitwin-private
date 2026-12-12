# 05 Places and parks: corridors, parks, zones, clusters, customs locations, administrative codes

Session `places`. All checks made on 11 Dec 2026 from a machine whose clock printed "CST" (times below are
that machine's local time; a report stamped "12:15:08 PM" by the LGD site was generated at about 14:45 on this
clock, so Indian time is this clock minus 2 h 30 min). Every statement comes from a page opened in the gstack browser or a file
downloaded and parsed in this session. "Inference" marks anything that is my reading and not the page's words.

Downloads are under `~/nldsl-digitwin/data-sources/downloads/<slug>/`. Working notes (page text dumps) are
under `~/nldsl-digitwin/tools/scratch-places/`.

---

## Summary of the seven sources

| # | Source | Result from this network | What was actually obtained |
|---|---|---|---|
| 1 | NICDC | opened | 11 corridors named; 20 node pages with area, cost, sectors and distances; one schematic JPEG map (no geodata). Its land platform ICLP (https://iclp.nicdc.in/) shows 4,024 industrial parks with point coordinates without login. |
| 2 | Ministry of Textiles, PM MITRA | did not open (browser 403 "Access Denied") | Nothing from the ministry. 5 PM MITRA parks were found on NICDC's ICLP instead, one of them in Navsari, Gujarat. |
| 3 | Local Government Directory | opened in part | State/UT codes read (Gujarat = 24). Districts, sub-districts, villages, bulk download, search and pincode reports all sit behind a CAPTCHA. API is on another domain (NAPIX). |
| 4 | PM GatiShakti public portal | did not open (CloudFront 403, country block) | Nothing. |
| 5 | SEZ India | opened | 7 PDFs downloaded and parsed. 277 operational SEZs, 22 in Gujarat, 23 with a pharma, food, agro or biotech type. |
| 6 | DC-MSME cluster list | opened in part | The PDF was read through the browser; it is dated 23 May 2011 and has 172 clusters, 1 in Gujarat. A 2025 State-wise count table exists on the site, without cluster names. |
| 7 | ICEGATE location codes | did not open (connection reset / time-out, 3 tries) | Nothing. |

Counts: 50 web pages opened with content (26 on nicdc.in, 4 on iclp.nicdc.in, 11 on lgdirectory.gov.in, 6 on
sezindia.gov.in, 3 on dcmsme.gov.in); 9 files downloaded and read (7 SEZ PDFs, 1 DC-MSME PDF, 1 NICDC map image).
12 addresses failed (4 texmin, 2 LGD, 2 GatiShakti, 3 ICEGATE, 1 NICDC newsletter) and 3 NICDC pages loaded with
an empty body. Each failure is listed under its source.

---

## 1. NICDC (National Industrial Corridor Development Corporation)

- Portal link: https://nicdc.in/      Checked: 11 Dec 2026, 14:22 to 14:43, with two more look-ups at 15:22
- Result: opened (HTTP 200). The site is a JavaScript app; pages report "interactive" and show text after a few seconds.
- The portal calls this source "Industrial corridor and node maps". What the site really offers: one schematic
  JPEG map of the corridors, 20 project (node) pages with text and tables, and a separate land platform (ICLP)
  with 4,024 industrial parks as map points. No shapefile, KML, GeoJSON or spreadsheet download was seen on nicdc.in.

### Pages opened

| URL | What is on it |
|---|---|
| https://nicdc.in/ | Home. Menu of 20 projects, list of 11 corridors, link to ICLP, newsletters. Footer: "Last updated on : 05th Aug 2025". |
| https://nicdc.in/about/overview | Programme text, the line "32 Projects In 4 Phases Under 11 Corridors Forming Part Of National Infrastructure Pipeline", the list of 11 corridors, and one map image (`india_map-02.jpg`, 4961x5988 px). |
| https://nicdc.in/projects/national-industrial-corridor-development-programme | Title and breadcrumb only; no body text, no image, no file (read twice, 8 s apart). |
| https://nicdc.in/projects/4-projects-developed/... (4 pages) | Dholera, Shendra-Bidkin (AURIC), IIT Greater Noida, IIT Vikram Udyogpuri: description, focus sectors, utility rates, plot sizes, images, an embedded 360 tour from `api.nicdc.in/files/...`. |
| https://nicdc.in/projects/4-projects-nearing-completion/... (4 pages) | Tumakuru, Krishnapatnam, IMLH Nangal Chaudhary, MMLH and MMTH Dadri: description, area, cost, investment, employment, focus sectors or key components, transport network distances. |
| https://nicdc.in/projects/12-new-projects/... (12 pages) | Khurpia, Rajpura Patiala, Hisar, Agra, Prayagraj, Gaya, Dighi Port, Jodhpur Pali Marwar, Kopparthy, Orvakal, Zaheerabad, Palakkad: the same plus a land-use table (acres and %). |
| https://nicdc.in/investors | Tabs. "Land availability" table for the 4 developed cities; "Focus sectors" state by state; "Multimodal connectivity" is 4 images; "Policies and incentives" is a download button. |
| https://nicdc.in/resources/land-allotment | Title and breadcrumb only; no body. |
| https://nicdc.in/resources/pitch-book | Four "Preview" buttons: Pitch Book Dholera, Greater Noida, AURIC, Vikram Udyogpuri (not plain links; not opened). |
| https://nicdc.in/resources/annual-reports/reports-of-nicdc | "Preview" buttons for annual reports 2016-17 to 2024-25 (not plain links; not opened). |
| https://nicdc.in/resources/corporate-brochure | "Preview" buttons for 8 brochures. |
| https://nicdc.in/bhavya/ | Opens a page titled "DPR Portal" with no visible text (0 characters). |
| https://iclp.nicdc.in/ | Industrial Corridor Land Platform home: headline counts, "parks in focus", investor tools, news, an "ICLP AI Agent" chat box. |
| https://iclp.nicdc.in/explore-parks | Park search with filters and a list/map switch; "Showing 1477 of 4024 Parks". Works without login. |
| https://iclp.nicdc.in/terms-and-conditions | Terms of Service. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Corridor map (schematic) | https://nicdc.in/assets/images/About/Overview/india_map-02.jpg | JPEG image, 860,891 bytes, 4961x5988 px | All India; corridor lines and about 35 labelled nodes; no coordinates, no legend | not dated | none stated | free | downloaded to `downloads/nicdc/india_map-02.jpg` and viewed |
| List of 11 corridors | https://nicdc.in/about/overview | web page text | national | site footer says last updated 05th Aug 2025 | none stated | free | read in browser |
| 20 project (node) pages | https://nicdc.in/projects/... (URLs in the table below) | web page text and HTML tables | one page per node: state, sometimes district, area in acres, cost, investment, employment, sectors, distances to roads, rail, airports, ports, ICDs | not dated | none stated | free | all 20 opened; text saved in `tools/scratch-places/nicdc_projects.txt` and `nicdc_projects12.txt` |
| Industrial land availability, 4 developed cities | https://nicdc.in/investors ("Land availability" tab) | HTML table | 4 cities | not dated | none stated | free | tab clicked and read |
| ICLP park list and map points | https://iclp.nicdc.in/explore-parks ; the page loads JSON from `https://iclp.nicdc.in/api/explore/parks/district-markers?...&page=0&per_page=20` | web app; JSON features with point coordinates | all India, one record per industrial park (4,024 parks stated) | not dated; file names inside the sample carry dates in 2025 and Jan 2026 | none stated | list, map and the page's own JSON open without login; "Login / Signup" exists for bookmarks and other features (not tried) | page opened; the same JSON request the page makes was read once (first 20 records) and saved slim to `downloads/nicdc/iclp_district-markers_page0_sample_slim.json` |
| ICLP headline counts | https://iclp.nicdc.in/api/explore/parks/land-metrics | JSON | national totals | not dated | none stated | free | read once in browser |
| NICDC newsletter Jan to June 2026 | https://nicdc.in/menu-item/digital-newsletter-low-v3-jan-june%202026.pdf | PDF | not read | Jan to June 2026 by its title | none stated | free link, but see "Did not open" | download was cut off; nothing read from it |

### What is inside

**The 11 corridors** (copied from https://nicdc.in/about/overview): Delhi-Mumbai Industrial Corridor (DMIC);
Amritsar-Kolkata Industrial Corridor (AKIC); Chennai-Bengaluru Industrial Corridor (CBIC); Vizag-Chennai
Industrial Corridor (VCIC); Bengaluru-Mumbai Industrial Corridor (BMIC); Odisha Economic Corridor (OEC);
Hyderabad Nagpur Industrial Corridor (HNIC); Hyderabad Warangal Industrial Corridor (HWIC); Hyderabad Bengaluru
Industrial Corridor (HBIC); Extension of CBIC to Kochi via Coimbatore; Delhi Nagpur Industrial Corridor (DNIC).
The page says "32 Projects In 4 Phases Under 11 Corridors" but the site has pages for only 20 projects. A list
of all 32 was not seen anywhere on the site.

**What the home page says about each corridor** (one tab each on https://nicdc.in/; key facts copied, not the full text):
- DMIC: "on the backbone of Western Dedicated Freight Corridor (DFC) between Delhi and Mumbai covering an overall
  length of 1504 km and passing through the states of Uttar Pradesh, Delhi NCR, Haryana, Rajasthan, Gujarat and
  Maharashtra, with end terminals at Dadri in the Delhi NCR and Jawaharlal Nehru Port (JNPT) near Mumbai".
- AKIC: "along the alignment of the Eastern Dedicated Freight Corridor (EDFC) traversing a route length of 1839 km
  in six states"; aims to "stimulate investments particularly in manufacturing, agro-processing, services and
  export-oriented units".
- CBIC: "in the states of Tamil Nadu, Karnataka and Andhra Pradesh".
- VCIC: "identified as first phase of ECIC" (the East Coast corridor), "the nation's first coastal corridor"; ports
  described as "critical links in supply chain".
- HNIC: proposed by the Government of Telangana, "in the influence area of North-South Dedicated Freight Corridor".
- HWIC: "The 235 km Hyderabad Warangal Industrial Corridor (HWIC) extends along the NH 163"; "nodes (11 Nos.) are
  proposed".
- HBIC: "Mega Industrial Hub at Orvakal village at Kurnool district admeasures an area of approximately 4742 acres
  spread across 3 distinct land parcels located off NH 40" (the Orvakal project page says 2,621 acre).
- OEC: "part of the northernmost stretch of the East Coast Industrial Corridor (ECIC)"; concept plan "prepared by
  Asian Development Bank (ADB)".
- BMIC: "influence area spread across the states of Karnataka and Maharashtra".
- Extension of CBIC to Kochi via Coimbatore: "Dharmapuri Salem in Tamil Nadu admeasuring approx. 1,773 acres and
  Palakkad Industrial Area in Kerala admeasuring approx. 1,710 acres as the priority nodes".
- DNIC: National Highways "as a backbone and in close vicinity to the North-South DFC future Corridor".
No corridor tab gives a route file, a list of districts or a full node list.

**The map image** shows coloured corridor lines and these node labels (read from the image, so spelling is as
drawn): Rajpura Patiala; Hisar IMC; Khurpia-Prag IMC; Dadri Noida (MMLH & MMTH); IIT-GN; Manesar Bawal (IMLH-NC);
Bhiwadi Neemrana; Jodhpur Pali Marwar; Sanand; Dholera-DSIR; Pitampura Dhar Mhow (IIT-VUL); AURIC; Dighi
Industrial Area; Satara; Sangli; Solapur; Dharwad; Zaheerabad NIMZ; Hyderabad Pharma City; Orvakal; Hindupur;
Kadapa-Kopparthy; Krishnapatnam; Tumakuru; Chittoor; Ponneri; Salem; Palakkad; Machilipatnam; Vizag Industrial
Area; Gamhariya IMC; Barhi IMC; Raghunathpur IMC; plus one unlabelled marker in Uttar Pradesh. Markers carry the
digits 1 to 4. The image has no legend; that the digits are the four phases is my inference.
Gujarat nodes on the image: "Dholera-DSIR" (digit 1) and "Sanand" (digit 2). Sanand has no project page on nicdc.in.

**The 20 node pages** (numbers copied as shown; "crore" is the page's unit for cost and investment, with no currency sign on most pages):

| # | Node (menu group) | Page path under https://nicdc.in/projects/ | Corridor named on the page | Area as stated | Project cost | Investment | Employment | Focus sectors or components as listed |
|---|---|---|---|---|---|---|---|---|
| 1 | Dholera Special Investment Region, Gujarat (developed) | 4-projects-developed/dholera-special-investment-region-gujarat | DMIC ("largest node under DMIC") | "spanning 920 sq. km"; "22.54 sq. km Activation Area is almost completed" | not on page | not on page | not on page | Semiconductors; Aerospace & Defence; Solar Component Manufacturing; Green Hydrogen; Pharmaceuticals & Biotechnology; Heavy Engineering |
| 2 | Shendra-Bidkin Industrial Area (AURIC), Maharashtra (developed) | 4-projects-developed/shendra-bidkin-industrial-area-maharashtra | DMIC | not on page | not on page | "potential to attract ₹67,815 crore" | "over 55,000 jobs" | Automobiles & Auto Components; Pharmaceuticals & Biotechnology; Heavy Engineering & Fabrication; IT & IT Enabled Systems; Textile & Apparels; Food Processing |
| 3 | Integrated Industrial Township, Greater Noida, UP (developed) | 4-projects-developed/integrated-industrial-township-greater-noida | DMIC | 747 acres | not on page | not on page | not on page | White Goods; Electronics; Mobile Manufacturing; Biotech; R & D; General Engineering; Robotics |
| 4 | Integrated Industrial Township, Vikram Udyogpuri, MP (developed) | 4-projects-developed/integrated-industrial-township-vikram-udyogpuri | DMIC | "over 1,100 acres in Ujjain" | not on page | not on page | not on page | Pharmaceuticals & Biotechnology; Automobiles & Auto Components; Textiles & Apparels; Food Processing; Electronic System Design & Manufacturing |
| 5 | Tumakuru Industrial Area, Karnataka (nearing completion) | 4-projects-nearing-completion/tumakuru-industrial-area-karnataka | CBIC | 8,484 acres in three phases; Phase-A 1,722 acre | 1,702 crore | 7,000 crore | 88,500 jobs | Automobiles & Auto Components; Pharmaceuticals & Biotechnology; Heavy Engineering & Manufacturing; ESDM; Logistics and Transportation; Food and Beverages |
| 6 | Krishnapatnam Industrial Area, AP (nearing completion) | 4-projects-nearing-completion/krishnapatnam-industrial-area-andhra-pradesh | CBIC | 2,500 acre | 2,139 crore | 10,500 crore | 98,000 jobs | Automobiles & Auto Components; ESDM; Agro and Food Processing; Pharmaceuticals & Biotechnology; Textiles and Apparels |
| 7 | Integrated Multi Modal Logistics Hub (IMLH), Nangal Chaudhary, Haryana (nearing completion) | 4-projects-nearing-completion/integrated-multi-modal-logistics-hub-nangal-chaudhary | DMIC | 886 acre, Mahendragarh district | 1,029 crore | 47,480 crore | 10,000 jobs | Components: Railway Connectivity zone; Container Stacking; Warehouse; Transport Zone |
| 8 | Multi Modal Logistics Hub & Multi Modal Transport Hub, Dadri, Greater Noida, UP (nearing completion) | 4-projects-nearing-completion/multi-modal-logistics-and-transport-hub-dadri-greater-noida-up | none named | text says "825 acre"; overview box says MMLH Area 849 acre, MMTH Area 360 acre (the page disagrees with itself) | 4,034 crore | 1,15,092 crore | 1,00,000 jobs | Components: Railway Connectivity zone; Container Stacking; Warehouse; Transport Zone |
| 9 | IMC Khurpia, Uttarakhand (new) | 12-new-projects/imc-khurpia-uttarakhand | AKIC | 1,002 acre, Udham Singh Nagar | 1,265 crore | 6,180 crore | 75,057 jobs | Automobiles & Auto Components; Engineering & Fabrication |
| 10 | IMC Rajpura Patiala, Punjab (new) | 12-new-projects/imc-rajpura-patiala-punjab | none named | 1,099 acre | 1,367 crore | 7,500 crore | 64,204 jobs | ESDM; Food & Beverages; Textiles & Apparels; Rubber & Plastic; Fabricated metal products, Chemicals; Machinery & equipment; Pharmaceuticals |
| 11 | IMC Hisar, Haryana (new) | 12-new-projects/imc-hisar-haryana | Amritsar-Kolkata Industrial Corridor | 2,988 acre (its land-use table totals 1605) | 4,680 crore | 32,417 crore | 1,25,000 jobs | Aerospace & Defence (MRO); Engineering & fabrication; Food processing; Readymade Garments |
| 12 | IMC Agra, UP (new) | 12-new-projects/imc-agra-uttar-pradesh | AKIC | 1,058 acre | 1,812 crore | 3,447 crore | 69,516 jobs | Leather articles & apparel; Food processing & beverage; Engineering & fabrication; Medicine & medical consumables; ESDM |
| 13 | IMC Prayagraj, UP (new) | 12-new-projects/imc-prayagraj-uttar-pradesh | none named | 352 acre | 658 crore | 1,600 crore | 17,700 jobs | E-Mobility based automobile; Food proc. & beverage; Readymade Garments; Cycle Manufacturing; Leather articles; Packaging |
| 14 | IMC Gaya, Bihar (new) | 12-new-projects/imc-gaya-bihar | Amritsar-Kolkata Industrial Corridor | 1,670 acre, near Dobhi | 1,339 crore | 16,524 crore | 1,09,185 jobs | Agro & Food Processing; Building Materials; Handloom & Handicraft; Engineering & Fabrications; Leather articles; Medical equipment; Readymade Garments; Furniture |
| 15 | Dighi Port Industrial Area, Maharashtra (new) | 12-new-projects/dighi-port-ind-area-maharashtra | none named | 6,056 acre, Raigad District | 5,469 crore | 38,000 crore | 1,14,183 jobs | Engineering; Pharmaceuticals; Chemical; Textiles; Food & Beverages |
| 16 | Jodhpur Pali Marwar, Rajasthan (new) | 12-new-projects/jodhpur-pali-marwar-rajasthan | none named ("on WDFC") | 1,578 acre | 922 crore | 7,500 crore | 40,000 jobs | Textiles & Apparels; Agro & Food processing; Building Materials; Handicrafts; Engineering & Auto |
| 17 | Kopparthy, AP (new) | 12-new-projects/kopparthy-andhra-pradesh | VCIC | 2,596 acre, Kadapa District | 2,137 crore | 8,860 crore | 54,500 jobs | Renewables; Auto components; Metallic minerals; Non-Metallic minerals; Textiles; Chemicals; Engineering goods |
| 18 | Orvakal, AP (new) | 12-new-projects/orvakal-andhra-pradesh | Hyderabad-Bengaluru Industrial Corridor | 2,621 acre, Kurnool District | 2,786 crore | 12,000 crore | 45,071 jobs | Non-Metallic minerals; Auto components; Aerospace & Defence Hardware; Pharmaceuticals; Renewables; Electrical & Electronic Components; Gems & Jewellery; Textile & Apparel |
| 19 | Zaheerabad, Telangana (new) | 12-new-projects/zaheerabad-telangana | Hyderabad-Nagpur Industrial Corridor | 12,635 acres across 17 villages, Sangareddy District; Phase 1 3,245 acre | 2,361 crore | 10,000 crore | 1,74,000 jobs | Automobile; Transport equipment; Electrical equipment; Metals & non-metallic minerals; Food processing |
| 20 | Palakkad, Kerala (new) | 12-new-projects/palakkad-kerala | none named (page mentions Kochi, Coimbatore) | 1,710 acre in parcels Pudussery Central, Pudussery West, Kannambra | 3,806 crore | 8,729 crore | 51,000 jobs | Medicinal Chemicals & Botanical Products; Non-Metallic Mineral Products; Rubber & Plastic Products; HiTech Industry; Machinery & Equipment; Fabricated Metal Products |

Status is given only by the menu grouping ("4 Projects Developed", "4 Projects Nearing Completion", "12 new
projects") and by phrases in the text. No dated status field was seen.

Each of the 16 newer pages also carries a "Transport Network" table: nearest road, rail station, DFC station,
airport, port and sometimes ICD/MMLP, each with a distance in km. Example from the Zaheerabad page: "ICD
Santnagar (Rail based) 108 km; CFS Kukatpally (Road based) 104 km; CFS Patancheruvu (Road based) 81 km".
Example from the Gaya page: "MMLP Fatuha 130 km; ICD/IFS Patna 120 km".

**Dholera page (Gujarat), utility rates as shown:** Land (per sq. mt.) "$ 33.13 / ₹ 2750"; Power (per unit)
"$ 0.07 / ₹ 5.80"; Water (treated) (per KL) "$ 0.86 / ₹ 71"; Water (recycled) (per KL) "$ 0.30 / ₹ 25";
"Available Plots Size 1 Acre to 330 Acre"; "Land Rate: – 1.61 Cr/Acre".

**Investors page, "Industrial Land Availability" table** (columns: Category, Dholera, AURIC, Greater Noida,
Vikram Udyogpuri, Total): Land Allotted (in acre) 498 / 2973 / 258 / 519 / 4248; Plots Allotted 12 / 309 / 25 /
67 / 413; Land Rates Per Sq.m. (INR) 2750 / 3200 / 23900 / 2094 / -; Investment Potential (Crore) 97378 / 67815 /
9126 / 6482 / 180801; Employment Potential 6339 / 55389 / 22075 / 18438 / 102241; Land Available for Industrial
Use (in acre) 1091 / 163 / 73 / 2 / 1329; Land Available for Other Use (in acre) 1030 / 963 / 111 / 37 / 2140.
(The Greater Noida land rate here, 23900, differs from "₹ 22,500" on its own project page.)

**ICLP, the land platform** lives at https://iclp.nicdc.in/ (linked from the NICDC home page as "Industrial
Corridor Land Platform (ICLP)" and "Explore Now"). Without login it shows:
- Headline counts on the home page: "4,024 Total Industrial Parks"; "12.08L Total Industrial Land (Acres)";
  "2.01L Industrial Land Available (Acres)"; "6.20L Total Industrial Plots"; "59,145 Industrial Plots Available".
  The JSON behind it (`/api/explore/parks/land-metrics`) gave: totalParks 4024, plotsVacant 59145, landAvailableValue
  200689.66, occupiedLandArea 2139657.71, partiallyOccupiedParks 1477.
- A park search (https://iclp.nicdc.in/explore-parks) with filters: State, Park, sector, distance to National
  Highway, State Highway, Airport, Railway Sidings, Dedicated Freight Corridor, Seaport; coastline; power voltage
  level; water required; effluent treatment (WTP, CETP, STP); seismic zone. A list view and a map view.
- Per park, the page's own JSON carries these fields (first record shown): point coordinates
  [76.4114693200511, 28.056007027736243]; name "Ghiloth Industrial Area"; parkType "Industrial Area"; code "15401";
  state "Rajasthan"; district "Kotputli-Behror"; totalAreaAcre 1929.64; landAvailable 322.4; sector ["Other
  Manufacturing"]; totalIndustrialPlots 1333; plotsVacant 210; Seaportdistance 0; occupancyPercent 83.29;
  attachments (photos); nearbyTenants (a count, here 9516, plus named factories with sector code and
  noOfEmployees); parkUrl "ghiloth-industrial-area".
- Gujarat records in the 20-record sample: "Adani Ports and Special Economic Zone Ltd." (Kachchh, code 6055,
  [69.699, 22.810], parkType "Industrial Estate"); "Sanand" (Ahmedabad, code 64, totalAreaAcre 5575.18,
  landAvailable 2292.91, 2958 plots, 2043 vacant); "Sterling SEZ" (Bharuch, code 7424, parkType "Special Economic Zones").
- The sample also holds "Food Park Sukma" (Chhattisgarh; sectors include "Food Products Manufacturing",
  "Fishing & Aquaculture") and "PM Mitra Park, Dhar" (Madhya Pradesh, [75.0260156, 23.0368375], totalAreaAcre 2177.84).
- Sector list used by the platform (`/api/lookup-data/nic-sectors/list`, 20 entries with NIC 2-digit codes)
  includes "Food & Beverage" (codes 11, 10) and "Pharma & Medicinal Products" (code 21).
- Data quality warning from the sample itself: some values look wrong, for example "Industrial Area G-Jamgoan"
  totalAreaAcre 44221 with 40 plots, and "Adani Ports and SEZ" landAvailable 19768.4 against totalAreaAcre 200.72.
- A park detail page (opened: https://iclp.nicdc.in/explore/gujarat/navsari/pm-mitra-park-vansi-navsari-gujarat)
  shows "Last updated: 18 Nov 2026", total park area, industrial land available, plot counts, a park profile, power
  (substation, highest and lowest voltage), water source, logistics (truck parking slots), connectivity (nearest
  airport, railway station, national highway, seaport, railway siding, each with km), social infrastructure,
  effluent treatment, nearby industries and nearby parks with distances. "Pricing Details" and "Contact Details"
  say "Login required". URL pattern: `https://iclp.nicdc.in/explore/<state>/<district>/<park-url>`.
  Some distances on that page are plainly not usable: "NEAREST AIRPORT Surat International Airport – STV 0 km",
  "NEAREST SEAPORT Hazira 0 km".
- The "Park" look-up box searches by the start of the park name (the page calls
  `/api/explore/parks/search-by-name?...&parkUrl-str-startswith=<text>`).
- Terms of Service, section 7 "Intellectual Property": "All content available on the portal, including text,
  maps, images, data, graphics, documents, logos, and interface elements, belongs to the concerned authority or
  authorised source, unless otherwise stated. It may not be copied, reproduced, modified, or used for commercial
  purposes without prior permission."
- No documented public API or bulk download was seen. The JSON addresses above are what the web page itself
  calls; they are not offered as an API.

### Cold-chain content

Searched: the saved text of all 20 project pages for cold storage, cold chain, reefer, perishable, food, agro,
pharma, dairy, AMUL, vaccine, temperature, medical, biotech.
- "cold storage" appears once: IMLH Nangal Chaudhary, "the hub offers warehousing, freight consolidation,
  customs clearance, cold storage, and multimodal transfer facilities". No capacity or number is given.
- Food or agro processing is a listed focus sector at: AURIC, Vikram Udyogpuri, Tumakuru ("Food and Beverages"),
  Krishnapatnam ("Agro and Food Processing"), Rajpura Patiala, Hisar, Agra, Prayagraj, Gaya, Dighi, Jodhpur Pali
  Marwar, Zaheerabad.
- Pharma is a listed focus sector at: Dholera, AURIC, Vikram Udyogpuri, Tumakuru, Krishnapatnam, Rajpura Patiala,
  Dighi, Orvakal; "Medicine & medical consumables" at Agra; "Medical equipment" at Gaya; "Medicinal Chemicals &
  Botanical Products" at Palakkad.
- Vikram Udyogpuri page: "AMUL is the anchor investor"; "360 acres have been allotted for a Medical Device Park".
- The corridor map image labels a node "Hyderabad Pharma City".
- No food park or pharma park list, no reefer, perishables, vaccine or temperature content was seen on nicdc.in.
- ICLP has parks typed by sector (a "Food Park Sukma" was in the first 20 records) and a "Food & Beverage" and
  "Pharma & Medicinal Products" sector filter; I did not run those filters.
- ICLP park-name look-up (matches the start of the name only, at most 20 results per query; run once each at 15:23):
  - "food": 13 parks: FOOD PARK SECTOR 1 and FOOD PARK SECTOR 2 (Dhamtari, Chhattisgarh); FOOD PROC PARK
    -BANDATHIMMAPUR (Siddipet, Telangana); Food Cluster Barodi (Shivpuri, Madhya Pradesh); Food Park (Howrah, West
    Bengal); Food Park Babai and Food Park Pipariya (Narmadapuram, Madhya Pradesh); Food Park Borgaon (Pandhurna,
    Madhya Pradesh); Food Park Malanpur (Bhind, Madhya Pradesh); Food Park Maneri (Mandla, Madhya Pradesh); Food
    Park Sukma (Sukma, Chhattisgarh); Food Processing Park (Kamrup, Assam); Food park Nilakuthi (Imphal East, Manipur).
  - "mega-food": 4 parks: Mega Food Park (Ludhiana, Punjab); Mega Food Park - Settigunta (Annamayya, Andhra
    Pradesh); Mega Food Park, Damodarpur (Muzaffarpur, Bihar); Mega Food Park-Mallavalli (Krishna, Andhra Pradesh).
  - "agro": 9 parks: AGRO PROC PARK BANDAMAILARAM (Siddipet, Telangana); Agro & Food Processing Special Export
    Zone(AFSEZ) (Chumoukedima, Nagaland); Agro Food Park Boranada Industrial Area (Jodhpur, Rajasthan); Agro Food
    Park MIA (Alwar, Rajasthan); Agro Food Park Sriganganagar (Ganganagar, Rajasthan); Agro Food Park-I and Agro
    Food Park-II, Ranpur Industrial Area (Kota, Rajasthan); Agro Park Phase-I and Phase-II (Bara Banki, Uttar Pradesh).
  - "pharma": 1 park: PHARMACEUTICAL PARK NAVA RAIPUR (Raipur, Chhattisgarh). "medical": 1 park: Medical Device
    Park Industrial Area (Jodhpur, Rajasthan). "sea": 1 park: Sea Food Park, Deras (Khordha, Odisha).
  - "cold", "marine", "bulk-drug", "fish": 0 parks each.
  None of these is in Gujarat. Parks with such words later in their name are not found by this look-up, so these
  are examples, not totals. ICLP records carry no cold storage capacity field in what I saw.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://nicdc.in/projects/national-industrial-corridor-development-programme | HTTP 200 but page body empty (title and breadcrumb only) | 2 reads |
| https://nicdc.in/resources/land-allotment | HTTP 200 but page body empty | 1 |
| https://nicdc.in/bhavya/ | HTTP 200, title "DPR Portal", 0 characters of text | 1 |
| https://nicdc.in/menu-item/digital-newsletter-low-v3-jan-june%202026.pdf | Browser download: "Command timed out after 30s". Plain download: HTTP 200 application/pdf but stopped at the 240-second limit with 3,094,460 bytes; `pdfinfo` said "Top-level pages object is wrong type (null)", so the file was incomplete. Deleted. | 1 |

### Not checked

- The PDFs behind "Preview" buttons (pitch books, annual reports 2016-17 to 2024-25, brochures, "Download Policies & Incentives").
- The 360 tours embedded from `api.nicdc.in/files/...`.
- ICLP: individual park detail pages, the map view, state and sector filters, the tools (cost calculator, "Know
  Your Approvals", state industrial policies), the AI chat box, and anything behind "Login / Signup".
- News, tenders, careers, galleries.

### Leads on other domains

- https://platform.alluvial.app/home (target of the "NICDP Dashboard" button on nicdc.in; not opened)
- https://dholera.gujarat.gov.in/
- https://www.auric.city/
- https://www.iitgnl.com/
- https://vikramudyogpuriujjain.com/lander
- https://nldsl.in/ and https://goulip.in/home (listed on the NICDC home page as "Logistics Data Bank" and "Unified logistics Interface Platform")

---

## 2. Ministry of Textiles: PM MITRA park sites

- Portal link: https://www.texmin.gov.in/documents/textile-data?page=1      Checked: 11 Dec 2026, 14:39 to 14:45 and again at 15:21
- Result: did not open. The browser got HTTP 403, page title "Access Denied", text: "You don't have permission to
  access "http://www.texmin.gov.in/documents/textile-data?" on this server. Reference #18.9f0e4dc1.1796971163.1e34662f
  https://errors.edgesuite.net/..." The seven park locations were NOT read from the Ministry of Textiles site.

### Pages opened

| URL | What is on it |
|---|---|
| https://www.texmin.gov.in/documents/textile-data?page=1 | Browser: 403 "Access Denied" (3 tries: 14:39, 14:40, 15:21). |
| https://www.texmin.gov.in/ | Browser: 403 "Access Denied". |
| https://texmin.gov.in/ | Redirects to https://www.texmin.gov.in/, 403 "Access Denied". |
| https://texmin.nic.in/ | Browser error page (`chrome-error://chromewebdata/`), no content. |
| https://www.texmin.gov.in/documents/textile-data?page=1 fetched with `tools/fetch.sh` | Browser download "HTTP 403 Forbidden"; the plain-download fallback got HTTP 200, a 9,050-byte HTML file. It is an empty Next.js app shell: no visible text, `__NEXT_DATA__` is `{"props":{"pageProps":{}},"page":"/documents/[slug]",...}`. The content is loaded afterwards by script (the shell refers to `/cms/wp-json/...`). I did not probe that interface, because the browser is refused. Saved as `downloads/pm-mitra/textile-data_page1.html`. |
| https://iclp.nicdc.in/explore-parks (NICDC's land platform, part of source 1) | Park name look-up for names starting "pm": 5 PM MITRA parks listed (below). |
| https://iclp.nicdc.in/explore/gujarat/navsari/pm-mitra-park-vansi-navsari-gujarat | Detail page for the Gujarat PM MITRA park. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| "Textile data" documents page (expected to hold the PM MITRA list) | https://www.texmin.gov.in/documents/textile-data?page=1 | JavaScript app | not seen | not seen | not seen | refused to this browser (403) | 3 browser tries; shell HTML inspected |
| PM MITRA parks as listed on NICDC's ICLP (a different official source, not the Ministry of Textiles) | https://iclp.nicdc.in/explore-parks (Park look-up) | web app / JSON | one record per park: name, district, state, sometimes sub-district; detail page has area and coordinates | detail page says "Last updated: 18 Nov 2026" | none stated | free without login | look-up run once in the browser; one detail page opened |

### What is inside

Nothing from texmin.gov.in.

From ICLP (names copied exactly as given), parks whose name starts with "pm":

| Park name on ICLP | District | State | Sub-district |
|---|---|---|---|
| PM MITRA Park - Vansi, Navsari - Gujarat | Navsari | Gujarat | not given |
| PM MITRA Park Lucknow | Lucknow | Uttar Pradesh | Malihabad and Sandila |
| PM Mitra Park, Dhar | Dhar | Madhya Pradesh | Badnawar |
| PM Mitra Textile Park | Amravati | Maharashtra | Amravati |
| PM-MITRA Park Karnataka Ltd | Kalaburagi | Karnataka | kalaburagi |

Only 5 came back, not 7. The look-up matches the start of the name, so parks named differently would be missed.
The two missing sites were not identified from any page I opened.

Detail seen for two of them:
- PM MITRA Park - Vansi, Navsari - Gujarat (ICLP detail page): "TOTAL PARK AREA 1,141.63 Acres"; "INDUSTRIAL LAND
  AVAILABLE 580.7 Acres"; "TOTAL INDUSTRIAL PLOTS 320"; "INDUSTRIAL PLOTS AVAILABLE -"; Land Category "Green Area";
  Mode of Land Allotment "Lease"; Raw Water Source "Kakrapeir Weir"; railway station "MAROLI 23.75 km"; "NATIONAL
  HIGHWAY NH 64 49.34 km". The page's own data request used lat 20.9670482, lng 72.7519148 for this park.
- PM Mitra Park, Dhar (ICLP list sample): coordinates [75.0260156, 23.0368375] (longitude, latitude);
  totalAreaAcre 2177.84; landAvailable 2157.62; totalIndustrialPlots 66; plotsVacant 35; occupancyPercent 0.93.

### Cold-chain content

Nothing could be searched on texmin.gov.in. Not applicable to the ICLP park records beyond what is noted in source 1.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.texmin.gov.in/documents/textile-data?page=1 | HTTP 403 "Access Denied ... You don't have permission to access ... on this server" (edgesuite.net reference) | 3 in browser (14:39, 14:40 and 15:21), plus the browser step of fetch.sh ("HTTP 403 Forbidden") |
| https://www.texmin.gov.in/ | HTTP 403 "Access Denied" | 1 |
| https://texmin.gov.in/ | redirected to www, HTTP 403 "Access Denied" | 1 |
| https://texmin.nic.in/ | browser error page, no HTTP status shown | 1 |

### Not checked

- The scripted content interface of texmin.gov.in (`/cms/wp-json/...`). The plain request is answered with 200,
  so the data may be readable that way, but the browser is refused and I did not go further.
- ICLP detail pages for the Lucknow, Dhar, Amravati and Kalaburagi parks.
- Which ICLP records, if any, are the two remaining PM MITRA sites.

### Leads on other domains

A web search (used only to look for the right official address; search results are not evidence) returned these
official pages that are said to list the seven sites. None was opened.
- https://pib.gov.in/PressReleasePage.aspx?PRID=2043807
- https://pib.gov.in/PressReleasePage.aspx?PRID=2197521
- https://www.india.gov.in/spotlight/pm-mega-integrated-textile-region-and-apparel-pm-mitra

---

## 3. Local Government Directory (LGD), Ministry of Panchayati Raj

- Portal link: https://lgdirectory.gov.in/      Checked: 11 Dec 2026, 14:43 to 14:57
- Result: opened in part. The home page and the State/UT code list are readable. Every other list, report,
  search and download that I opened asks for a CAPTCHA before it shows data, so district, sub-district and village
  codes were not read. The site is very slow from here: each page took 40 to 120 seconds, and the browser's own
  15-second limit printed "Operation timed out: goto: Timeout 15000ms exceeded" on every page before it finished loading.

### Pages opened

Every internal link carries a session token (`?OWASP_CSRFTOKEN=...`), shown here as `<token>`. A link copied
from one session will not work in another; start from the home page.

| URL | What is on it |
|---|---|
| https://lgdirectory.gov.in/ | Home. Headline counts, "Data last updated on 11 Dec 2026, 12:00 PM", lists of code pages and reports (about 60 report links), a "Download Directory" link, a search link, a link "NAPIX API Provider", a login link. |
| https://lgdirectory.gov.in/globalviewstateforcitizen.do?OWASP_CSRFTOKEN=<token> | "Local Government Directory (LGD) Codes of States/Union Territories (UTs)". Full table of 36 rows, no CAPTCHA. Buttons "Spreadsheet" and "Print" (not pressed). "Report Generated on 11/12/2026 12:15:08 PM". Took about 100 s to finish loading. |
| https://lgdirectory.gov.in/globalviewStateDetail.do?globalstateId=24&OWASP_CSRFTOKEN=<token> (the "View Details" pop-up for Gujarat) | State Code 24; State Version 1; Minor Version 1; State Name (In English) Gujarat; Census 2001 Code 24; Census2011 Code 24; Effective Date 01/01/2005; "No Government Order Details found". No district list. |
| https://lgdirectory.gov.in/globalviewdistrictforcitizen.do?OWASP_CSRFTOKEN=<token> | "Local Government Directory (LGD) Codes of Districts": a "Select State" list (All States plus 36 names) and "Enter CAPTCHA *" then "Get Data". Stopped at the CAPTCHA. |
| https://lgdirectory.gov.in/downloadDirectory.do?OWASP_CSRFTOKEN=<token> | "Download Directory". Stopped at the CAPTCHA. Details below. |
| https://lgdirectory.gov.in/globalsearchentity.do?OWASP_CSRFTOKEN=<token> | "Search by Entity Name / Search by Entity Code" with tick boxes State, District, Sub-District, Village, Rural, Urban, Development Block, Organisation, Org. Unit; then a CAPTCHA. Stopped. |
| https://lgdirectory.gov.in/rptPostalDept.do?OWASP_CSRFTOKEN=<token> | "Report on Number of Villages & ULBs Mapped with Pincode": pick Postal Circle (a list including "Gujarat"), Postal Region, Postal Division; then a CAPTCHA. Stopped. |
| https://lgdirectory.gov.in/consolidatePostalReport.do?OWASP_CSRFTOKEN=<token> | "Report On Pincode Villages/ULBs mapping": only a CAPTCHA box and "Get Data". Stopped. |
| https://lgdirectory.gov.in/registredUserIpReport.do?OWASP_CSRFTOKEN=<token> | "Report on Consumers of Web Services": CAPTCHA. Stopped. |
| https://lgdirectory.gov.in/napixWebservicesConsume.do?OWASP_CSRFTOKEN=<token> | "List of Napix Webservices Consumers", no CAPTCHA: 1 NREGASoft; 2 National Portal of India; 3 Online Recruitment Portal; 4 SQG Portal; 5 Chennai Metropolitan Development Authority Portal. |
| https://lgdirectory.gov.in/copyRightPolicy.do?OWASP_CSRFTOKEN=<token> | Copyright Policy (quoted below). |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| LGD codes of States/UTs | home page link "LGD Codes of State/UTs" (`globalviewstateforcitizen.do`) | HTML table; "Spreadsheet" and "Print" buttons on the page | 36 States/UTs | "Report Generated on 11/12/2026" | home page: "Data last updated on 11 Dec 2026, 12:00 PM" (same day; reads as continuously maintained, which is my inference) | free, no CAPTCHA | whole table read in browser |
| LGD codes of Districts | `globalviewdistrictforcitizen.do` | not seen | by State or All States | not seen | not seen | CAPTCHA | form seen; not submitted |
| LGD codes of Sub-Districts, Villages, Development Blocks, Wards, Local Bodies, Cantonment Boards | home page links `globalviewsubdistrictforcitizen.do`, `globalviewvillageforcitizen.do`, `globalviewBlockforcitizen.do`, `viewWard.do`, `globalViewLocalBodyForCitizen.do`, `viewCantonmentBoard.do` | not seen | not seen | not seen | not seen | not opened (the District page of the same family needs a CAPTCHA) | links seen on home page only |
| Download Directory | `downloadDirectory.do` | page offers "Pdf Report", "Html Report", "Xls Report", "ODT" | 56 choices from "All States of India" down to "All Villages of a Sub-District", plus local bodies, wards, blocks, constituencies and mappings | not seen | a "Download Only Modifications" mode exists (changes by date) | CAPTCHA ("Enter text as shown in this image*", with an audio option) | form and its drop-down lists read; not submitted |
| Pincode to village / ULB mapping reports | `rptPostalDept.do`, `consolidatePostalReport.do` | not seen | by Postal Circle, Region, Division | not seen | not seen | CAPTCHA | forms seen; not submitted |
| Web services (API) | link text "NAPIX API Provider" pointing to https://dev.napix.gov.in/nic/lgd/ ; home page text: "Citizen Corner: To Consume Web Services, Report LGD Issues and get LGD Notifications" | not seen | not seen | not seen | not seen | on another domain; not opened | link and wording seen on home page |

### What is inside

**Home page counts** (copied): 36 States/UTs (28 States, 8 Union Territories); 790 Districts; 7113 Sub-Districts;
7406 Development Blocks; 677887 Villages (658014 Inhabited Villages, 18685 Un-inhabited Villages, 1188 Forest
Villages); No. of Villages (Rural) 643044; No. of Villages (Urban) 24407; 266345 Rural Local Bodies (698 District
Panchayats, 6868 Block Panchayats, 258779 Village/Gram Panchayats); 14163 Traditional Localbodies; 5050 Urban
Localbodies (276 Municipal Corporation, 2005 Municipality, 2416 Town Panchayats).

**State/UT table columns:** S No | State LGD Code | State Name (In English) | State Name (In Local language) |
State or UT | Census 2001 Code | Census2011 Code | View Details | View History | View Government Order | View Map.

Sample rows (S No, LGD code, name, type, Census 2001, Census 2011):
- 10 | 24 | Gujarat | State | 24 | 24
- 20 | 27 | Maharashtra | State | 27 | 27
- 28 | 8 | Rajasthan | State | 08 | 08
- 17 | 37 | Ladakh | UT | 00 | (blank)
- 31 | 36 | Telangana | State | 00 | (blank)
- 32 | 38 | The Dadra And Nagar Haveli And Daman And Diu | UT | (blank) | (blank)

**Sample asked for:** Gujarat state LGD code = 24 (Census 2001 code 24, Census 2011 code 24). The codes of
Aravalli and Gandhinagar districts were NOT read: the district list sits behind a CAPTCHA.

**Download Directory, as offered on the form** (nothing downloaded):
- Three modes: "Download Directory (one entity at a time)", "Download All Entities of State", "Download Only Modifications".
- Formats: Pdf Report, Html Report, Xls Report, ODT.
- The entity list has 56 choices. Those most useful for a location spine: All States of India; All Districts of
  India; All Districts of a State; All Sub-Districts of India; All Sub-Districts of a State; All Sub-Districts of
  a District; All Villages of India; All Villages of a State; All Villages of a District; All Villages of a
  Sub-District; All Development Blocks of India; All Development Blocks of State; All India District,
  Subdistrict, Village and GPs/TLB Mapping; All India Subdistrict-Rural Village-Development Block Mapping; Village
  To Gram Panchayat Mapping; All Urban Local Bodies of India; Localities Of Urban Localbodies; Parliament and
  Assembly constituency mappings.

**Copyright Policy (quoted):** "Material featured on this site may be reproduced free of charge in any format or
media without requiring specific permission. This is subject to the material being reproduced accurately and not
being used in a derogatory manner or in a misleading context. Where the material is being published or issued to
others, the source must be prominently acknowledged."

### Cold-chain content

None expected and none seen. LGD is a code directory; the home page and the pages opened contain no cold
storage, perishables or pharma terms.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://lgdirectory.gov.in/reportonStatewiseEntityDetails.do?OWASP_CSRFTOKEN=<token> ("Report on State wise Administrative Units & Panchayati Raj Institution") | stayed at "loading" with only the page header (169 characters) for more than 5 minutes | 1 load, read 3 times |
| https://lgdirectory.gov.in/getGISStatewiseEntitiesCount.do?OWASP_CSRFTOKEN=<token> (target of the "Dashboard" link) | loaded "complete" with an empty body (0 characters) when opened on its own | 1 |

### Not checked

- The sub-district, village, block, ward, local body and cantonment code pages (assumed to have the same CAPTCHA
  as the district page; this is an inference, they were not opened).
- About 55 other report links on the home page.
- The "Spreadsheet" button on the State table.
- Anything behind "Login".
- The NAPIX page on dev.napix.gov.in (other domain).

### Leads on other domains

- https://dev.napix.gov.in/nic/lgd/ (the "NAPIX API Provider" link on the LGD home page)

---

## 4. PM GatiShakti public portal (National Master Plan layers)

- Portal link: https://ugi.pmgatishakti.gov.in/      Checked: 11 Dec 2026, 14:57 and 15:05
- Result: did not open. HTTP 403 from Amazon CloudFront on both tries. Nothing about the layers (roads, rail,
  MMLPs, warehouses) could be seen, so nothing about this source is verified. I did not try to get around the block.

### Pages opened

| URL | What is on it |
|---|---|
| https://ugi.pmgatishakti.gov.in/ | Page title "ERROR: The request could not be satisfied". Full text: "403 ERROR The request could not be satisfied. The Amazon CloudFront distribution is configured to block access from your country. We can't connect to the server for this app or website at this time. There might be too much traffic or a configuration error. Try again later, or contact the app or website owner. If you provide content to customers through CloudFront, you can find steps to troubleshoot and help prevent this error by reviewing the CloudFront documentation. Generated by cloudfront (CloudFront) Request ID: nf9pDR3Zu4ktBl3lcGaS-LnoOxRqmc79Py_ins525MdM-VxPD6Az4w==" |

### Datasets

None seen.

### What is inside

Not seen.

### Cold-chain content

Not seen; the site could not be searched.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://ugi.pmgatishakti.gov.in/ | HTTP 403, "The Amazon CloudFront distribution is configured to block access from your country." | 2 (14:57:56 and 15:05:56) |
| https://www.pmgatishakti.gov.in/ (parent domain, tried once to see whether the whole domain is closed) | browser printed "Operation timed out: goto: Timeout 15000ms exceeded" and ended on its error page (`chrome-error://chromewebdata/`); no HTTP status | 1 |

### Not checked

Everything. The portal has to be opened from a network that exits in India. Whether any layer can be downloaded,
whether a login is needed, and which layers are "non-sensitive" all remain unknown.

### Leads on other domains

None seen (no page loaded).

---

## 5. SEZ India (Department of Commerce)

- Portal link: https://sezindia.gov.in/operational-sez      Checked: 11 Dec 2026, 14:58 to 15:10
- Result: opened (HTTP 200). All lists are PDF files made from Excel (the PDF "Producer" field says
  "Microsoft® Excel® 2021"), with selectable text. No spreadsheet, CSV or API was seen.

### Pages opened

| URL | What is on it |
|---|---|
| https://sezindia.gov.in/operational-sez | "List on Operational SEZs": table of 6 PDFs, newest "List of Operational SEZs as on 31.07.2026" dated 03-08-2026, oldest dated 31-12-2022. |
| https://sezindia.gov.in/notified-list-sez | "List on Notified SEZs": 6 PDFs, newest "List of Notified SEZs as on 31.07.2026" dated 03-08-2026, oldest dated 31-12-2022. |
| https://sezindia.gov.in/approved-sez | "Approved SEZ": page 1 lists 10 PDFs (formal approvals, in-principle approvals, State-wise distribution, Sector-wise distribution), newest set "as on 31.07.2026"; a "Next page" exists (not opened). Also contact blocks for the 7 zonal Development Commissioners. |
| https://sezindia.gov.in/factsheet-sez | "Fact Sheet SEZ": 7 PDFs, newest "Fact Sheet on Special Economic Zones as on 31.03.2026" dated 03-08-2026. |
| https://sezindia.gov.in/export-performances | HTML table of exports from operational SEZs, 2005-2006 to 2024-2025 (Rs. Crores, Billion USD, growth %). |
| https://sezindia.gov.in/terms-and-conditions.php | Terms and Conditions text. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| List of Operational SEZs as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/operational_SEZ/Operational%20SEZs%20in%20India%20277.pdf | PDF, 24 pages, 320,130 bytes | one row per SEZ; location is free text (village, taluka or mandal, district, state); no coordinates, no codes | page says "as on 31.07.2026"; the title inside the PDF says "(upto 31.03.2026)" | none stated; the page shows 6 editions between 31-12-2022 and 03-08-2026 | free | downloaded, parsed with `pdftotext`, all 277 rows read into `tools/scratch-places/sez_operational_277_parsed.csv` |
| List of Notified SEZs as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/notifed/Notified%20SEZs%207%2B10%2B353.pdf | PDF, 37 pages, 500,365 bytes | one row per notified SEZ, with State code, area in hectares and date of notification | "(As on 31.07.2026)" | as above | free | downloaded; headers, first rows, last serial and Gujarat rows read |
| Formal approvals granted in the Board of Approvals ... as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/approved_sez/Formal%20Approvals%20419_0.pdf | PDF, 41 pages, 519,513 bytes | one row per formally approved SEZ, with State code, type and area in hectares | "(As on 31.07.2026)" | as above | free | downloaded; headers and first rows read; last serial 419 |
| In-principle approvals ... as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/approved_sez/In-principle%20approvals%2037.pdf | PDF, 3 pages | one row per in-principle approval | "(As on 31.07.2026)" | as above | free | downloaded; headers and first rows read |
| State-wise distribution of SEZs as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/approved_sez/State%20wise%20distribution%20of%20SEZs%20upto%2031.07.2026.pdf | PDF, 1 page | 26 States/UTs, counts | "(As on 31.07.2026)" | as above | free | downloaded and read in full |
| Sector-wise distribution of SEZs as on 31.07.2026 | https://sezindia.gov.in/sites/default/files/approved_sez/Sector%20wise%20distribution%20of%20SEZs%20upto%2031.07.2026.pdf | PDF, 1 page | 26 sector groups, counts | "(As on 31.07.2026)" | as above | free | downloaded and read in full |
| Fact Sheet on SEZs as on 31.03.2026 | https://sezindia.gov.in/sites/default/files/factsheet/FACT%20SHEET%20ON%20SEZs%20as%20on%2031.03.2026.pdf | PDF, 1 page | national totals | as on 31.03.2026 | as above | free | downloaded and read in full |
| Export performance table | https://sezindia.gov.in/export-performances | HTML table | national, yearly | 2005-2006 to 2024-2025 | none stated | free | read in browser |

All seven PDFs are in `downloads/sez/`.

### What is inside

**Operational list (file `Operational_SEZs_in_India_277_as_on_31.07.2026.pdf`).**
Columns: Sl. No. | State wise Sl. No. | Name of the Developer | Location | Type of SEZ | Remarks.
Rows are grouped under State headings. Total count: 277 rows (serials 1 to 277 with no gaps); every row has
Remarks "Operational". This agrees with "277" in the State-wise distribution PDF and the Fact Sheet.

Rows by State/UT (my count from the parsed file): Tamil Nadu 49; Karnataka 38; Telangana 38; Maharashtra 36;
Andhra Pradesh 25; Gujarat 22; Kerala 19; Uttar Pradesh 14; Haryana 8; West Bengal 7; Madhya Pradesh 6; Odisha 5;
Punjab 3; Rajasthan 3; Chandigarh 2; Chhattisgarh 1; Jharkhand 1. These match the "Total Operational SEZs"
column of the State-wise distribution PDF.

"Type of SEZ" is free text with many spellings (81 distinct strings). The largest: "IT/ITES" 139 rows.

Sample rows (page 1): "1 | 1 | Visakhapatnam SEZ | Vishakhapatnam, Andhra Pradesh | Multi product | Operational";
"2 | 2 | Divi's Laboratories Limited | Chippada Village, Visakhapatnam, Andhra Pradesh | Pharmaceuticals | Operational".

**Gujarat entries, all 22** (Sl. No., State-wise No., developer, location, type; pages 3 to 5 of the PDF):

| Sl | St. Sl | Name of the Developer | Location | Type of SEZ |
|---|---|---|---|---|
| 29 | 1 | Kandla Special Economic Zone | Kandla, Gujarat | Multi product |
| 30 | 2 | Surat Special Economic Zone | Surat, Gujarat | Multi product |
| 31 | 3 | Surat Apparel Park | Surat, Gujarat | Apparel |
| 32 | 4 | Reliance Industries Limited (formerly Reliance Jamnagar Infrastructure Limited) | Jamnagar, Gujarat | Multi Product |
| 33 | 5 | Zydus Infrastructure Private Limited | Village - Matoda, Sari and Chachanvadi Vasna on NH 8-A, Taluk - Sanand, District Ahmedabad, Gujarat | Pharmaceuticals |
| 34 | 6 | Gujarat Industrial Development Corporation | Gandhinagar Electronic Estate, Gujarat | IT/ITES |
| 35 | 7 | Dahej SEZ Limited | Taluke Vagra, District Bharuch, Gujarat | Multi Product |
| 36 | 8 | Gujarat Industrial Development Corporation | Ahmedabad, Gujarat | Textiles and Articles of Textiles |
| 37 | 9 | Ganesh Housing Corporation Limited (formerly Ganesh Infrastructure Private Limited) | Village Tragad and Chharodi, Taluka Dascroi, District Ahmedabad, Gujarat | IT/ITES |
| 38 | 10 | AspenPark Infra Vadodara Private Limited (AIVPL) [Formerly Aspen Infrastructures Limited ...] | Taluka Waghodia, District Vadodara, Gujarat | Hi-tech engineerigng products and related services |
| 39 | 11 | E. Complex Pvt. Ltd. | Village Rampara-II, Taluka: Rajula and Village Lunsapur, Taluka: Jafarabad, District: Amerli, Gujarat | Engineering goods |
| 40 | 12 | Sterling SEZ and Infrastructure Limited | Jambusar, District Bharuch, Gujarat | Multi Product |
| 41 | 13 | Jubilant Infrastructure Limited | Villages Vilayat and Vorasamni, Taluka Vagra, District Bharuch, Gujarat | Chemicals |
| 42 | 14 | Aqualine Properties Private Limited | Village Koba, District Gandhinagar, Gujarat | IT/ITES |
| 43 | 15 | Tata Consultancy Services Limited | Gandhinagar, Gujarat | IT/ITES |
| 44 | 16 | Larsen & Toubro Ltd. | Village Ankhol and Bapod, Taluka Vadodara, Dist- Vadodara, Gujarat | IT/ITES |
| 45 | 17 | Euro Multivision Ltd. | District Kutch, Gujarat | Non-conventional Energy including solar energy equipments/ cell |
| 46 | 18 | Calica Construction and Impex Private Limied | Village Ognaj, Taluka Dascroi, District Ahmedabad, Gujarat | IT/ITES |
| 47 | 19 | Adani Port and Special Economic Zone / (Adani Power Private Limited) / (Mundra Port and Special Economic Zone) / (Adani Ports and SEZ) / (Adani Ports and Special Economic Zone Ltd. (APSEZL -II) ... | Village Mundra, Taluka Mundra, District Kutch, Gujarat (and further villages in Taluka Mundra) | Multi Product |
| 48 | 20 | Gujarat International Finance Tec-City Company Limited (formerly Gift SEZ Limited) | Village Phirozpur and Ratanpur, District Gandhinagar, Gujarat | Multi Services |
| 49 | 21 | HBS Auto and Anc SEZ Pvt. Ltd. (Formerly HBS Pharma SEZ Pvt. Ltd. (Formerly J.B. SEZ Pvt. Ltd.) | Village Panoli, Taluka- Ankleshwar, District- Bharuch, Gujrat | Automobile, Automobile ancillary & Engineering |
| 50 | 22 | Micron Semiconductor Technology India Private Limited | Sanand, District Ahmedabad, Gujarat | Manufacturing of Semiconductors |

No operational SEZ is listed in Aravalli district. Four are in or at Gandhinagar (rows 34, 42, 43, 48).

**Operational SEZs whose stated type is pharma, food processing, agro or biotech: 23 rows** (selected by the
words pharma, food, agro, bio in the "Type of SEZ" column):

| Sl | State | Name of the Developer | Location | Type of SEZ |
|---|---|---|---|---|
| 2 | Andhra Pradesh | Divi's Laboratories Limited | Chippada Village, Visakhapatnam | Pharmaceuticals |
| 5 | Andhra Pradesh | Hetero Infrastructure Pvt. Ltd. | Nakkapalli Mandal, Visakhapatnam District | Pharmaceuticals |
| 10 | Andhra Pradesh | Visakha Pharmacity Limited (formerly Ramky Pharma City (India) Pvt. Ltd.) | E-Bonangi Villages, Parawada Mandal, Visakhapatnam District | Pharmaceuticals |
| 13 | Andhra Pradesh | Parry Infrastructure Company Private Limited | Vakalapudi Village, Kakinada Rural Mandal, Kakinada | Food Processing |
| 18 | Andhra Pradesh | Dr. Reddy's Laboratories Limited | Village Devunipalavalasa, Mandal Ranasthalam, District Srikakulam | Pharmaceutical |
| 20 | Andhra Pradesh | CCL Products (India) Limited | Kuvakolli Village, Vardaiah Palem Mandal, Chittoor District | Agro based Food Processing |
| 22 | Andhra Pradesh | Deccan Fine Chemicals (India) Pvt. Ltd. | Kesavaram and Rajavaram Villages, Payakaraopeta Mandal, Visakhapatnam District | Chemical and Pharmaceutical |
| 24 | Andhra Pradesh | Indus Gene Expressions Limited | Village Kodur and Settepalli, Mandal Chilamathur, District Anantapur | Biotechnology |
| 33 | Gujarat | Zydus Infrastructure Private Limited | Village Matoda, Sari and Chachanvadi Vasna on NH 8-A, Taluk Sanand, District Ahmedabad | Pharmaceuticals |
| 67 | Kerala | Kerala Industrial Infrastructure Development Corporation (KINFRA) | Chelembra Village, Thirurangadi Taluk, Malappuram District | Agro Based Food Processing |
| 81 | Karnataka | Biocon Limited. | Anekal Taluk, Banglore | Bio-technology |
| 96 | Karnataka | Karnataka Industrial Area Development Board (KIADB) | District Hassan | Pharmaceuticals |
| 118 | Maharashtra | Serum Bio-pharma Park | Village Hadapsar/Manjri, District Pune | Pharmaceuticals & Biotechnology |
| 122 | Maharashtra | Maharashtra Industrial Development Corporation | Village Krushnoor, Taluka Naigaon, District Nanded | Pharmaceuticals |
| 126 | Maharashtra | Wokhardt Infrastructure Development Limited | Shendre Five Star Industrial Ares, Aurangabad District | Pharmaceuticals |
| 147 | Maharashtra | SEZ Bio-Tech Services Pvt. Ltd. | Village Manajri Budruk, Taluka haveli, District Pune | Biotechnology |
| 165 | Punjab | Sun Pharmaceutical Industries Ltd. (formerly Ranbaxy Laboratories Ltd.) | Plot No. A-41, Focal Point, Mohali | Pharmaceuticals |
| 202 | Tamil Nadu | CCCL Pearl City Food Port SEZ Ltd. (Formally CCCL Infrastructure Limited) | Vadakkukaracheri and Thimmarajapura Villages, Tuticorin District | Food Processing |
| 205 | Tamil Nadu | Frontier Lifeline Pvt. Ltd. | Edur Village, Gummudipundi Taluk, Thiruvallur District | Biotechnology |
| 235 | Telangana | Telangana State Industrial Infrastructural Corporation Ltd. (TSIIC) | Pollepally village, Jedcharla Mandal, Mahaboobnagar District | Pharmaceuticals Formulation |
| 242 | Telangana | GCBC Vaccines Pvt. Ltd. (formerly Sanofi Healthcare India Pvt. Ltd. / Shantha Biotechnics Pvt. Ltd.) | Village Muppireddipally, Mandal Toopran, District Medak | Biotech and related activities |
| 248 | Telangana | Divi's Laboratories Limited | Lingojigudem Village, Choutuppal Mandal, Yadadri Bhuvanagiri District | Pharmaceutical |
| 251 | Telangana | Vaxenic India Private Limited | Kolthur village, Shameerpet Mandal, Ranga Reddy District | Biotechnology & Bio- Pharmaceuticals |

Multi-product, port-based and FTWZ zones may also hold food or pharma units; the list does not say.

**Notified list (file `Notified_SEZs_7+10+353_as_on_31.07.2026.pdf`).** Three parts:
1. "Special Economic Zones established by Central Government", serials 1 to 7. Columns: Sl. No. | Name of the SEZ
   | Location | Type | State code | Total Area (Hectares) | Date of Notification. First row: "1 | Kandla Special
   Economic Zone | Kandla, Gujarat | Multi product | GJ | 400 | 1.11.2000".
2. "State Govt./Private Special Economic Zones established prior to SEZ Act.", serials 8 to 17. Example: "8 |
   Surat Special Economic Zone | Surat, Gujarat | Multi product | GJ | 49.99 | 01.11.2000".
3. "List of Notified SEZs set up under SEZs Act, 2005". Columns: Sl. No. | State wise Sl. No. | Name of the
   Developer | Location | Type of SEZ | State code | Area (hectares) | Date of Notification. The last serial I
   found is 355. The file name says "353"; the State-wise distribution PDF says 355 notified under the Act.
   Example: "40 | 2 | Adani Port and Special ... | Village Mundra, Taluka ... | Multi Product | GJ | 6456.3349
   (merge ... | 23nd June, 2006, ...".
What it adds over the operational list: a two-letter State code, the area in hectares (with additions and
de-notifications written into the cell) and notification dates. 28 lines carry State code "GJ" (1 central, 2
earlier State/private, 25 under the Act), which matches Gujarat's 28 in the State-wise PDF. Gujarat notified rows
that are not in the operational list include (as printed) "CPL Infrastructure Pvt. Ltd., Ahmedabad,
Pharmaceutical, 122.3061" and "Dishman Infrastructure ..., Pharmaceutical, 106.8383".

**Formal approvals (file `Formal_Approvals_419_as_on_31.07.2026.pdf`).** Columns: Sl. No. | State-wise Sl. No. |
Name of the developer | Location | State | Type of SEZ | Area Hectares. Serials run to 419.

**In-principle approvals (file `In-principle_approvals_37_as_on_31.07.2026.pdf`).** Columns: S. No. | State wise
No. | Name of the developer | Location | State | Type of SEZ | Area in hectares.

**State-wise distribution (As on 31.07.2026), Gujarat row:** Central Government SEZs set up prior to the Act 1;
State Government/Private Sector SEZs set up prior to the Act 2; Formal Approvals granted under the Act 29; Total
SEZs 32; In-principle approvals 7; Notified SEZs under the Act 25; Total Notified SEZs 28; Total Operational SEZs 22.
Grand total row: 7 | 10 | 419 | 436 | 37 | 355 | 372 | 277.

**Sector-wise distribution (As on 31.07.2026), rows relevant to cold chain** (columns as in the State-wise table;
the last number is Total Operational SEZs): Agro Processing 0 | 0 | 4 | 4 | 2 | 4 | 4 | 2; Biotechnology 0 | 0 |
20 | 20 | 1 | 13 | 13 | 6; Food Processing 0 | 0 | 3 | 3 | 0 | 2 | 2 | 2; Pharmaceuticals/chemicals 0 | 0 | 17 | 17
| 2 | 17 | 17 | 14; FTWZ (including Multi Sector SEZ) 0 | 0 | 12 | 12 | 6 | 9 | 9 | 5; Port-Based Multi-Product 0 |
0 | 4 | 4 | 1 | 3 | 3 | 3. Grand total row: 7 | 10 | 419 | 436 | 34 | 355 | 372 | 277. (The in-principle total is
34 here and 37 in the State-wise table; the two PDFs disagree.)

**Fact Sheet as on 31.03.2026:** Number of Formal approvals 418; Number of notified SEZs 368 (including 7 Central
Govt. + 10 State Govt./Private Sector SEZs set up prior to the Act); In-Principle Approvals 34; Operational SEZs
277; Units approved in SEZs 7,013; Total Notified SEZs Area 37400.06 Ha; Total Investment (as on 31st March,
2026) Rs. 7,59,869.74 cr.; Total Employment 32,61,147 person; "Exports in 2025-26 Rs. 16,36,192 Crore [185.28
Billion USD]". The fact sheet names a "Dedicated website: www.sezindia.nic.in".

**Terms and Conditions page** (https://sezindia.gov.in/terms-and-conditions.php, opened 15:24): no licence or
reuse permission is stated. It says "Though all efforts have been made to ensure the accuracy and currency of the
content on this website, the same should not be construed as a statement of law used for any legal purposes" and
disclaims liability for use of the data. The site footer says "Copyright @ 2024 Special Economic Zones in India.
All Rights Reserved".

### Cold-chain content

Searched the "Type of SEZ" column of the operational list for pharma, drug, food, agro, bio, marine, seafood,
medic, fish. Found the 23 rows above (pharma only 12, including one "Chemical and Pharmaceutical"; pharma with
biotech 2; biotech only 5; food processing 2; agro based food processing 2). No row has a
type naming cold storage, marine products, seafood, dairy or meat. No information on cold storage, reefer or
temperature-controlled facilities inside zones was seen in any of the files. The lists do not name the units
inside a zone or what they ship.

### Did not open

None. (One PDF, the formal approvals list, timed out in the browser download after 30 s and came through the
plain-download fallback with HTTP 200.)

### Not checked

- The 5 older operational lists, 5 older notified lists and older approval files (only the newest of each was downloaded).
- Page 2 of the "Approved SEZ" table.
- Website Policy and Disclaimer pages.
- Board of Approval agendas and minutes, Acts, Rules, the seven zone pages, state policy pages.
- Whether every notified row parses cleanly: only headers, serial ranges and Gujarat rows were checked.

### Leads on other domains

- www.sezindia.nic.in (named in the Fact Sheet as the "Dedicated website")
- www.kasez.gov.in (Kandla SEZ, named on the Approved SEZ page), www.seepz.gov.in, www.csez.com, www.mepz.gov.in

---

## 6. DC-MSME: MSE-CDP cluster list

- Portal link: https://www.dcmsme.gov.in/MSE-CDP-ongoing.pdf      Checked: 11 Dec 2026, 15:07 to 15:13
- Result: opened in part, and the file is old. The server's certificate chain is not accepted by plain tools, so
  `tools/fetch.sh` failed both ways. The site's home page did open in the browser (HTTP 200), and the PDF was then
  read by the browser itself from that page (HTTP 200, application/pdf, 122,821 bytes) and saved. Certificate
  checking was never turned off. **The PDF was made on 23 May 2011** (server header "Last-Modified: Mon, 23 May 2011
  08:43:26 GMT"; PDF creation date 23 May 2011; the newest year inside is 2010-11). It is not a current list.

### Pages opened

| URL | What is on it |
|---|---|
| https://www.dcmsme.gov.in/MSE-CDP-ongoing.pdf | The 8-page PDF "LIST OF CLUSTERS TAKEN FOR DEVELOPMENT UNDER MSE-CDP / I. Clusters in which interventions are in progress". |
| https://www.dcmsme.gov.in/ | Home page (shown in Hindi). Links to the cluster programme pages, to "MSE-CDP cluster" (http://cluster.dcmsme.gov.in/), to data and statistics pages and to https://www.msmedatabank.in/ and https://data.gov.in/. |
| https://www.dcmsme.gov.in/CLCS_TUS_Scheme/Cluster-Development-Programme/progress-glance.aspx | "Physical Status of Projects MSE CDP (as on 28.01.2025)": a State/UT table of counts (no cluster names). Also 3 named completed CFCs with video links. |
| https://cluster.dcmsme.gov.in/Admin/Default.aspx (reached from http://cluster.dcmsme.gov.in/) | "CLUSTER DEVELOPMENT PROGRAMME" portal: online application steps, a "SignIn", directories of officers, and three tiles ("Achievements at a glance", "Operational CFC", "Operational ID") that all link to https://dashboard.msme.gov.in/cdp.aspx. No cluster list on the page itself. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| List of clusters taken for development under MSE-CDP, part I (interventions in progress) | https://www.dcmsme.gov.in/MSE-CDP-ongoing.pdf | PDF, 8 pages, 122,821 bytes, made from Excel 2007 | one row per cluster; State, then town or district as free text; no codes, no coordinates | years 1999-00 to 2010-11; file dated 23 May 2011 | none stated | free, but plain downloads fail on the certificate | fetched inside the browser page, saved to `downloads/dcmsme/MSE-CDP-ongoing.pdf`, parsed with `pdftotext`; all 172 rows listed |
| Physical Status of Projects MSE CDP | https://www.dcmsme.gov.in/CLCS_TUS_Scheme/Cluster-Development-Programme/progress-glance.aspx | HTML table | 36 States/UTs, counts only | "as on 28.01.2025" | none stated | free | read in browser |

### What is inside

**The PDF.** Title: "LIST OF CLUSTERS TAKEN FOR DEVELOPMENT UNDER MSE-CDP", sub-title "I. Clusters in which
interventions are in progress". Only part "I" is in the file; no part II was seen.
Columns: Sl.No. | State | Name of the cluster | Year (D/S/H) | Location / District | Implementing Agency (IA) |
Nature of Intervention Diagnostic tudy (DS)/ S (Soft)/ H(Hard) [spelling as printed].
Count: serials 1 to 172. The State cell carries its own count in brackets, for example "Andhra Pradesh (3)",
"Assam (8)", "Gujarat (1)", "Kerala (9)", "Rajasthan (17)".

Sample rows:
- "1 | Andhra Pradesh (3) | Imitation Jewellery Industry Cluster, Machilipatnam | 2003-04 & 2006-07 (H) | Krishna | APTICO, Hyderabad | Soft Completed & CFC (H) on going"
- "13 | Bihar (1) | Leather Products Cluster | 2010-11 | Chappra | MSME-DI, Muzaffarpur | DS"
- "40 | (State cell blank; the row sits in the block headed "Kerala (9)") | Tuna Fish Processing cluster | 2007-08 | Lakshadeep | MSME-DI, Thrissur | DS"

**Gujarat entries: 1.** "16 | Gujarat (1) | CFC for Gem and Jewellery cluster | 2010-11 | Ahmedabad | Government of
Gujarat | CFC (H) on going". Nothing in Aravalli or Gandhinagar.

**Clusters whose product is food or drink** (serial: name, location as printed; picked by reading all 172 names):
3: Edible oil Industry, Adoni town/ Kurnool. 4: Darrang Food Processing cluster, Darrang. 15: Cashew Nut Cluster,
Goa. 30: Food Processing Cluster, Gulbarga. 35: Rice Mill Cluster, Kalady, Ernakulam. 36: CFC for Food Processing,
Kottayam. 40: Tuna Fish Processing cluster, Lakshadeep. 44: Raisin Making Cluster, Sangli. 47: Winery Cluster,
Dindori, Baglam, Nashik. 51: Rice Mill Cluster, Mul, Chandrapur. 59: Confectionery Cluster, Gwalior. 61: Poha
Cluster, Ujjain. 64: Rice Mill Cluster at Bargarh, Sambalpur. 65: Cashew Processing, Gajapati. 68: Cashew Cluster,
Ganjam. 96: CFC for Starch and Sago Cluster at Salem and Namakkal. 102: Mango Pulp Cluster, Krishnagiri. 104: Rice
Mill Cluster, Cheyyar/ Tiruvannamalai. 112: Cashew Cluster, Nagercoil. 115: Rice Mills Cluster, Alangulam,
Tirunelveli. 127: Rice and Rice Bran Cluster, Bareilly. 139: Bakery & Namken Industry Cluster, Kanpur. 147: Cashew
Processing Cluster, Purba Midnapur. 148: Rice Milling Cluster, Burdwan. 154: Honey Processing Cluster, Old Malda/
Malda. 164: Mustard Oil Cluster, Uttar Dinajpur. Borderline: 89: Guargum cluster, Jodhpur; 132: Testing & Quality
Certification for Mint cluster, Badaun.

**Pharma and medical:** 67: CFC for Pharmaceutical Cluster, Cuttack. 113: Pharma Cluster, Chennai. 144: Surgical
Instruments Industry Cluster, Baruipur, 24-Parganas. 171: "Gauga & Bandage Cluster", Basirhat.

**Progress page (as on 28.01.2025).** Columns: S. No | STATE/UT | CFC: Approved CFCs, Projects Ongoing, Completed |
ID: Approved ID, Projects Ongoing, Completed | Grand Total (CFC+ID). Gujarat row: "7 Gujarat 14 12 2 2 0 2 16".
Total row: "233 127 106 360 113 247 593". (CFC = Common Facility Centre and ID = Infrastructure Development, as
spelled out on the cluster portal.) Named completed CFCs on the page: "CFC-Footwear Cluster, Bahadurgarh"
(Haryana); "CFC in Pharmaceutical Cluster, Karnal" (Haryana); "CFC in Turmeric Cluster, Sangli" (Maharashtra).
This shows the programme is far larger today (593 projects) than the 172-row file from 2011; a current
cluster-by-cluster list was not found on the pages I opened.

### Cold-chain content

Searched the PDF text for dairy, milk, cold, ice cream, seafood, meat, poultry, fruit, vegetable, marine, fish.
Only "Tuna Fish Processing cluster" (Lakshadeep) matched. No cold storage cluster and no dairy cluster is in the
file. Food and pharma clusters are listed above. The progress page has no product detail except the three named CFCs.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.dcmsme.gov.in/MSE-CDP-ongoing.pdf via `tools/fetch.sh` | browser download step: "unable to verify the first certificate"; plain download: "curl: (60) SSL certificate problem: unable to get local issuer certificate", HTTP 000 | 2 (15:07:32 and 15:07:49), then read successfully inside the browser page |
| http://www.dcmsme.gov.in/MSE-CDP-ongoing.pdf (no TLS) | "curl: (28) Connection timed out after 40004 milliseconds" | 1 |

### Not checked

- https://dashboard.msme.gov.in/cdp.aspx, where the cluster portal sends visitors for "Operational CFC" and
  "Operational ID" (other domain).
- The other cluster programme pages on dcmsme.gov.in (Sanction Order, Minutes, Circular Order, Scheme/Guidelines)
  and the data and statistics pages.
- Anything behind "SignIn" on cluster.dcmsme.gov.in.

### Leads on other domains

- https://dashboard.msme.gov.in/cdp.aspx
- https://www.msmedatabank.in/
- https://data.gov.in/

---

## 7. ICEGATE / CBIC: location codes for ICDs, CFSs, ports and air cargo complexes

- Portal link: https://www.icegate.gov.in/sites/default/files/2022-12/ICEGATE%202.0%20live%20locations%20B1234.pdf
  Checked: 11 Dec 2026, 15:13 to 15:20
- Result: did not open. Three tries over seven minutes; no byte of the file was received. The columns, the
  number of locations of each type and the Gujarat codes are therefore NOT known from this session.

### Pages opened

None. Every request to icegate.gov.in failed before any page or file arrived.

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| "ICEGATE 2.0 live locations B1234" | https://www.icegate.gov.in/sites/default/files/2022-12/ICEGATE%202.0%20live%20locations%20B1234.pdf | PDF by its file name | not seen | the folder in the address is "2022-12" (that this is the upload month is an inference) | not seen | not reachable from this network | not verified |

### What is inside

Not seen.

### Cold-chain content

Not seen; nothing could be searched.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.icegate.gov.in/sites/default/files/2022-12/ICEGATE%202.0%20live%20locations%20B1234.pdf | Try 1 (15:13, `tools/fetch.sh`): browser download returned nothing, plain download "HTTP: 000", "FAILED: no file saved" after about 3 minutes. Try 2 (15:16, plain request): "curl: (35) Recv failure: Connection reset by peer" after 64 s (the connection itself was made in 3 s). Try 3 (15:18, browser): "Operation timed out: goto: Timeout 15000ms exceeded". | 3 |
| https://www.icegate.gov.in/ | browser: "Operation timed out: goto: Timeout 15000ms exceeded", ended on the browser error page (`chrome-error://chromewebdata/`) after waiting 60 s | 1 |
| https://icegate.gov.in/ | browser: same time-out and error page; plain request: "curl: (28) Connection timed out after 45002 milliseconds" | 1 each |

What I think it means (inference): the server accepts the connection and then drops or stalls it, which is the
pattern of a site that filters visitors from outside India. This was not confirmed by any message from the site.

### Not checked

Everything on icegate.gov.in.

### Leads on other domains

A web search (used only to look for another official address; search results are not evidence) returned these
official-domain files that are said to list ICD or CFS codes. None was opened.
- https://jnport.gov.in/uploads/content_manager/ICD_Common_codes_updated_03_12_2024.pdf
- https://content.dgft.gov.in/Website/37_1.pdf

---
