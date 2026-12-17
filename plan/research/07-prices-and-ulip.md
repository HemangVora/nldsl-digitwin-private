# Price source and ULIP recheck, 17 Dec 2026

## Potato price: replacement for AGMARKNET
- https://fcainfoweb.nic.in/ (Price Monitoring System, Department of Consumer Affairs) opened without login. Page date 16/12/2026.
- All-India averages shown: potato retail 22.72, wholesale 1708.48 (read as Rs/kg and Rs/quintal: the page text we read
  did not show the unit; confirm before quoting). Also onion 3976.17, tomato 2781.20 and milk wholesale.
- "reported daily", 22 essential commodities, 555 market centres. Weekend/holiday figures are provisional.
- Centre-wise report is behind a captcha (https://fcainfoweb.nic.in/reports/report_menu_web.aspx): a person must fetch it.
- Limit: national average, not Modasa; covers food only, not vaccines.
- AGMARKNET website: 403 here; does not open from India either (Hemang). Its API host answers 400 without parameters: not usable yet.
- https://enam.gov.in/dashboard/agmarknet opens with filters and an Excel export; no rows were loaded in our read.

## ULIP (goulip.in)
- 17 Dec: home page timed out at 15 s and gave no text. Our 11 Dec catalogue (48 documents, 128 API sections) stands.
- Relevant APIs: AGMARKET/01 (min, max, modal price), FASTAG/01 (toll crossings with plaza, position and time, last 72 h),
  CWC WAREHOUSE/01 (capacity and vacant space). No usable condition field anywhere.
- All calls need an approved account (NDA, use case, whitelisted India-hosted IP). No API has been called.

## Portal data sources page
- https://digitwingrandchallenge.nldsl.in/portal/data-sources now redirects to the Team Lead sign-in. Compared with our
  23-source list of 11 Dec: not rechecked; needs a signed-in session.

## Update 17 Dec, from Hemang: Uvera has access to ULIP
Not yet known: which APIs are approved, the approved use case, and which server IP is whitelisted.
`tools/ulip_test.py` makes one AGMARKET/01 call. A source counts as "connected" only after a saved reply exists.

## ULIP account checked while signed in, 17 Dec (read only)
- Access Granted tab: "No data access granted to user yet." Account hemang@uvera.tech. Company details are filled in; Public IP is empty.
- So: Uvera is REGISTERED on ULIP. It has no approved API under this account. The form must not say it has ULIP data access.
- Request form needs: public IP, APIs, use case name, target users, expected outcome, description (150 words), duration, accepted
  terms; PDFs marked required: company profile, use-case deck. Shown without a star: power of attorney, security certificate.
- Documents offered after login: ULIP Datasets, Use case Format, Draft NDA, SOP, Draft POA, Meta Data.
- Nothing was filled in or submitted.
## Other routes
- data.gov.in now opens (HTTP 200; blocked on 11-12 Dec). Its API answers "Authorization field missing": it needs a free key.
  Resource 35985678-0d79-46b4-9ed6-6f13308a1d24 is the AGMARKNET variety-wise dataset. Script: tools/datagov_prices.py (not run).
- e-NAM AGMARKNET dashboard: its data call returned HTTP 500 and the filters are empty. The page also loads scripts from an
  unrelated university domain (oalib-perpustakaan.upi.edu), which is odd for a government site. Do not sign in there.

## Gujarat potato prices: WORKING (data.gov.in API, run by Hemang 17 Dec)
- Dataset "Variety-wise Daily Market Prices Data of Commodity" (AGMARKNET data, Directorate of Marketing and Inspection),
  resource 35985678-0d79-46b4-9ed6-6f13308a1d24. Dataset updated 2026-12-16T23:36:23Z. 108,218 Gujarat potato rows; newest 1,000
  saved (25 Oct to 16 Dec 2026, 53 dates) in data-sources/downloads/datagov/. This replaces "no current price file" in 01.
- 16 Dec, usual (modal) price: Himatnagar 1300, Deesa 700, Mehsana 850, Vijapur 500, Kapadvanj 850. No Aravalli or Modasa market in
  these rows. Himatnagar (Sabarkantha) is the neighbouring district's market.
- Unit is not in the file. AGMARKNET prices are normally Rs per quintal: confirm on the dataset page before quoting.
- Himatnagar shows 1000/1300/1500 almost every day, so it may be a repeated entry. Show a range across markets, not one price.
