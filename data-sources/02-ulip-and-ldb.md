# 02 - ULIP and Logistics Data Bank (LDB)

Agent session: `ulip-ldb`. Work done on 11 Dec 2026 between 06:22 and 08:58 UTC (the machine clock prints "CST", which is UTC+8: 14:22 onward).
Every statement comes from a page opened or a file downloaded in this session, unless it is labelled "inference", "observation" or "not seen". Times below are UTC.

## ULIP - Unified Logistics Interface Platform
- Portal link: https://goulip.in/      Checked: 11 Dec 2026, 06:22 to 08:25 UTC
- Result: **opened in part.** The home page opened on the third try after about 12 minutes; all 49 public documents downloaded without signing in. The site answers HTTP 200 but transfers at roughly 7 to 25 KB per second from this machine, so each full page load took 7 to 12 minutes. DATA REQUEST, the API request flow, the rate card and the formal agreement sit behind a login (email, password, captcha) and were not entered.

### Load log
| Try | Time UTC | URL | What happened |
|---|---|---|---|
| 1 | 06:22 | https://goulip.in/ | Browser printed "Operation timed out: goto: Timeout 15000ms exceeded." Title "Ulip Portal", body text 0 characters after 30 s. |
| 2 | 06:24 | https://goulip.in/ | Same timeout message. After about 40 s the page was "complete" but showed only the cookie banner (180 characters); the app area held an empty `<router-outlet>`. |
| 3 | 06:26 | https://goulip.in/home | "Navigated to https://goulip.in/home (200)". Only the cookie banner until 06:34, when the app rendered (5,941 characters). The browser's timing showed `chunk-SUJZMKP3.js` took 449,790 ms for 3,838,606 compressed bytes. A separate plain request for that file got HTTP 200 but only 648,908 of 4,448,602 bytes in 90 s. |
| 4 | 08:14 | https://goulip.in/news&events | Browser printed "Operation timed out: goto: Timeout 15000ms exceeded." Only the cookie banner (180 characters) at 08:18 and 08:21; rendered by 08:24 (2,388 characters), about 10 minutes after the request. Browser timing: `chunk-SUJZMKP3.js` 430,255 ms, `chunk-FL7H3GYJ.js` 157,388 ms. |

Cookie banner, copied exactly: "Cookie Policy We use cookies to personalize and enhance your experience on our site. By clicking Accept, you agree to our use of cookies for the purpose listed in our Privacy policy. Deny Accept". I clicked neither button.

### Pages opened
| URL | What is on it |
|---|---|
| https://goulip.in/home | Single-page app. Banner about commercial use; About ULIP (tabs Ulip, Ministries, Architecture, Ecosystem); Benefits To Stakeholders; counters; APIs section (tabs "APIs Download", "Customize API Download", "SOP Process Flow"); Use Cases and Apps; footer. |
| https://goulip.in/home, menu DATA REQUEST | Opens a "Sign In" dialog (Email Id*, Password*, Captcha*, LOGIN; links "New User? Register your account" and "Reset password"). Nothing else is shown without login. |
| https://goulip.in/home, "Register your account" | Opens the "REGISTER, Step 1/2: General Company Details" dialog (fields listed below). Not filled in. |
| https://goulip.in/news&events | Rendered after about 10 minutes. Three tabs: "Press Release", "New Integrations", "Gallery". Only "New Integrations" has rows (two). |
| https://goulip.in/assets/i18n/en.json | The site's own English text file, loaded by the page (47,936 bytes, 640 text entries). Read from the browser cache and saved as `downloads/ulip/site-js/en.json`. It holds the wording of the terms and the labels of screens that sit behind login. |
| `POST https://goulip.in/portalapi/portal/ulip/v1.0.0/api/docDownload` | What every download icon calls. 49 documents fetched this way (table below). |

### Datasets
ULIP publishes no data files. What is public is documentation; the data itself is reached only through approved API credentials.

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| API integration documents, 48 files | Download icons on https://goulip.in/home (APIs tab and Customize tab); each calls `POST https://goulip.in/portalapi/portal/ulip/v1.0.0/api/docDownload` | PDF, up to 324 pages each | Not data: request and response specifications with example values | Cover dates 04/08/2021 to 29/10/2026 | Not stated | Free, no sign-in | Each icon clicked, each PDF saved and converted with `pdftotext -layout` |
| SOP "ULIP Data Access" | "Click here" on the SOP Process Flow tab | PDF, 7 pages | Not data | PDF created 14 Nov 2022 | Not stated | Free, no sign-in | Downloaded and read |
| Live ULIP APIs (128 API sections counted in the documents; site counter says 141) | `https://www.ulip.dpiit.gov.in/ulip/v1.0.0/<SYSTEM>/<NN>` (production) and `https://www.ulipstaging.dpiit.gov.in/ulip/v1.0.0/<SYSTEM>/<NN>` (staging), as printed in the documents | JSON over HTTPS POST, bearer token | One record per look-up key (vehicle, container, e-way bill, AWB, FNR, toll plaza, state and so on); see per-API notes | Live look-ups | Not stated | Login, approval, signed terms, IP whitelisting | Read in the documents only. Neither address was opened or called. |

### What is inside

#### Home page, copied (read 06:34 to 06:36 UTC)
Menu: ABOUT, APIs, USE CASES & APPS, DATA REQUEST, NEWS & UPDATE, SCREEN READER, SIGN IN | REGISTER. ABOUT, APIs and USE CASES & APPS scroll to sections of the home page. Languages offered: English, Hindi, Bengali, Marathi, Gujarati, Tamil, Telugu, Kannada.

Scrolling banner, copied exactly:
> ATTENTION: Selling, sublicensing, or commercially exploiting the ULIP APIs or any data received through ULIP is strictly prohibited and constitutes a violation of the Terms and Conditions. Ensure appropriate user consent is obtained before displaying or sharing any ULIP data or tracking information on public portals, websites, or applications
>
> ULIP Neither Receives nor Shares Unmasked Personally Identifiable Information (PII)

Hero buttons: "REQUEST FOR DATA", "GO TO DATA REQUEST PLATFORM", "REGISTER NOW".

Counters, copied exactly: "14 Ministries", "50 Systems", "2,000+ Data fields", "141 APIs".
Observation: the table under those counters has 17 numbered rows and 36 system lines, not 14 and 50. The page does not explain the difference. The SOP PDF (dated 2022) gives older figures: "30 systems of seven ministries ... more than 100+ APIs ... more than 1600 data fields".

Objectives listed (five): nationwide single window logistics platform for end-to-end visibility; logistics gateway integrating information available with various Govt. agencies; visibility for optimal usage of various modes of transportation; data for simplification of compliance, document filing, certifications and approvals; a platform for data exchange among government and private entities.

"Benefits To Stakeholders" (tabs Transporters, Manufacturer, Service Providers, Govt. Department). Phrases relevant to a freight tool, copied: "idle truck detection via ULIP's FASTag API"; "FASTag-based tracking eliminates extra hardware costs, enables accurate ETA"; "Real-time visibility of fuel and EV stations"; "Integrated view of rail, road, and air freight"; "Access to emissions data based on vehicle type, distance, age profile, and Bharat Stage compliance"; "E-way Bill and ICEGATE API integration streamlines documentation"; "Live container movement data enables proactive planning and helps reduce demurrage costs".

Architecture picture (`downloads/ulip/site-images/architecture.png`, read by eye): "GOVT. SYSTEMS" (Railways: FOIS; MoPSW: PCS 1.x, TOS, IWAI; MoCA: ACMES, AAICLAS, ACCS; MeitY: Digilocker; Customs: ICEGATE; MoRTH: VAHAN, SAARTHI, FASTAG; DGFT: IEC; NICDC) exchange request and response with "ULIP VIRTUAL GATEWAY - STORAGE OF TRANSACTIONAL DATA" (Stakeholder Onboarding, Data Classification, Rights Management, Identity Management, Trust Management), which serves "DATA USERS" (Govt. agencies, Ports, Warehousing, Manufacturing, Start-ups, CHAs, Enterprises, 3PL/4PL, Transporter) and "APPLICATION" (Authentication, Process Optimization, Automation, Doc. Digitization, Track/Trace, Discovery Services).

Footer: "Contact us : 1800 309 8908", "Email : Helpdesk[at]goulip[dot]in", "Registered Office: 17th Floor, Hindustan Times House, 18-20, Kasturba Gandhi Marg, New Delhi-110001", visitor count "3,17,446", "All rights reserved © 2026 | Developed by NICDC Logistics Data Services Limited ( NLDSL)". The footer says NLDSL "was established on December 30, 2015" as "a joint venture between the Government of India represented by National Industrial Corridor Development and Implementation Trust (NICDIT) and Japanese IT major NEC Corporation".

#### 1. The complete table, exactly as shown
Shown twice on the home page: under About ULIP > Ministries with a "Remarks" column, and under APIs > "APIs Download" with a "Download" column. Column headings exactly: "Sl. No." | "Name of the Ministry / Department / Institution / Others" | "Systems integrated with ULIP platform" | "Remarks". Line above the download version: "Click on download icon for fetching the API document." Line below it: "To request for APIs, Kindly SIGN IN or REGISTER".

| Sl. No. | Ministry / Department / Institution / Others | System integrated with ULIP platform | Remarks (exact) |
|---|---|---|---|
| 1 | Ministry of Ports, Shipping and Waterways | PORT Community System (PCS) | --- |
| 1 | | Terminal Operating System (TOS) | 14 Ports |
| 1 | | Inland Waterways Authority of India (IWAI) | CAR-D & PANI |
| 2 | Ministry of Civil Aviation | Air Cargo Message Exchange System (ACMES) | Delhi Cargo Terminal |
| 2 | | Air Cargo Community System (ACCS) | Mumbai & Bangalore Cargo Terminals |
| 2 | | AAI Cargo Logistics and Allied Services (AAICLAS) | Cargo Terminal Handled by AAICLAS |
| 3 | Ministry of Road Transport and Highways | VAHAN | Vehicle Information Database |
| 3 | | SARATHI | Driver Information Database |
| 3 | | IHMCL FASTAG | Electronic Toll Collection |
| 3 | | E-Challan | Challan information of the Vehicle |
| 3 | | TELANGANA VAHAN | TELANGANA Vehicle Data |
| 3 | | TELANGANA SARATHI | TELANGANA SARATHI Data |
| 3 | | IHMCL Toll Plaza Charges | Toll Plaza Charges |
| 4 | Ministry of Commerce and Industry | Directorate General of Foreign Trade (DGFT) | Importer & Exporter Validation |
| 4 | | PM GATISHAKTI | NH, FCI godown, Industrial corridor, Toll plaza, etc. |
| 4 | | Petroleum and Explosives Safety Organization(PESO) | CNG Cylinder Hydro Testing |
| 5 | Ministry of Railway | Freight Operations Information System (FOIS) & Indian Railway Parcel Tracking | Rail Cargo |
| 6 | Ministry of Finance | ICEGATE | Customs Documentation Status |
| 6 | | E-Waybill | Cargo Related Information |
| 7 | Ministry of Electronics & Information Technology (MeitY) | Digilocker | GSTN, PAN & Aadhaar authentication services |
| 8 | National Industrial Corridor Development Corporation (NICDC) | Logistics Data Bank (LDB) | 100% Exim Container Coverage (27 Terminals.) |
| 9 | Ministry of Consumer Affairs, Food and Public Distribution | Food Corporation of India (FCI) | VLTS tracking information |
| 9 | | CWC(Warehouse) | Warehouse Locations in different states |
| 10 | The Ministry of Power | EV Yatra | EV Charging Stations |
| 11 | Ministry of Corporate Affairs | CIN & DIN | CIN & DIN information |
| 12 | The Ministry of Petroleum and Natural Gas (MOP&NG) | PM Gati Shakti (MOP&NG) | Visibility of Fuel Stations |
| 12 | | Hindustan Petroleum Corporation Limited | Explore HPCL Outlets & Loyalty Program benefits |
| 12 | | IndianOil Corporation Ltd | Explore IOCL Outlets & Loyalty Program benefits |
| 12 | | Bharat Petroleum Corporation Ltd | Explore BPCL Outlets & Loyalty Program Benefits |
| 12 | | Reliance Jio BP | Explore Reliance Jio BP Outlets |
| 13 | Indian Institute Of Management-Bengaluru | IIMB (Carbon Emission Calculator) | Carbon Emission Calculator (Road, Rail, Water, Air) |
| 14 | States and Union Territories of India | State/UT specific BLACK Spot | Black Spot Zone of the State |
| 14 | | State/UT specific No entry | Commercial Vehicle No Entry Time |
| 15 | Ministry of Communications | India Post | Post Office API for India Post |
| 16 | Ministry of Micro, Small and Medium Enterprises (MSME) | MSME - Udyam | MSME - UDYAM API is live now |
| 17 | Ministry of Agriculture and Farmers Welfare | AGMARKNET | Agriculture and Farmers Welfare |

Rows of the table: 36 system lines. A blank ministry cell means the row sits under the ministry named above it (the site merges those cells).

#### 2. Do the API documents download without signing in? Yes, all of them
How it works (verified by clicking): a download icon makes the page send `POST https://goulip.in/portalapi/portal/ulip/v1.0.0/api/docDownload` with the document's server path as the body. The reply is JSON whose `response` field holds the PDF in base64, and the page saves it under the file name. No login, captcha or form appeared. I captured each reply inside the page and decoded it with `python3 -I` into `data-sources/downloads/ulip/`. Two icons (Terminal Operating System, Digilocker) open a dialog listing several documents with tick boxes and one "Download" button; I fetched those one at a time.
Process note: through a fault in my own script, two document requests overlapped for a few minutes during the batch. All other requests ran one at a time.

Every document is titled "ULIP Integration Requirement Document" (or "ULIP Integration Document") and carries the line: "This document contains proprietary information of NLDSL. Unauthorized access, copying and replication are prohibited. This document must not be copied in whole or part by any means, without the written authorization of NLDSL, Noida, India."

| Row on the site | Server path sent by the icon | File saved | Bytes | Version, cover date | Pages | API sections found |
|---|---|---|---|---|---|---|
| AGMARKNET | `API_DOCS/AGMARKET/ULIP_AGMARKET_Integration_Document.pdf` | `ULIP_AGMARKET_Integration_Document.pdf` | 689,018 | v1.0, 24/09/2026 | 43 | 1 |
| CWC(Warehouse) | `API_DOCS/WAREHOUSE/ULIP_CWCWAREHOUSE_Integration_Requirement.pdf` | `ULIP_CWCWAREHOUSE_Integration_Requirement.pdf` | 438,060 | v1.0, 09/07/2026 | 9 | 1 |
| Food Corporation of India (FCI) | `API_DOCS/Food_Corporation_of_India/ULIP_FCI_Integration_Requirement.pdf` | `ULIP_FCI_Integration_Requirement.pdf` | 616,982 | v1.0, 15/06/2023 | 9 | 1 |
| IHMCL FASTAG | `API_DOCS/FASTAG/ULIP_FASTAG_Integration_Requirement.pdf` | `ULIP_FASTAG_Integration_Requirement.pdf` | 597,618 | v5.0, 30/03/2026 | 17 | 2 |
| IHMCL Toll Plaza Charges | `API_DOCS/TOLL/ULIP_Toll_Charges_Integration_Requirement.pdf` | `ULIP_Toll_Charges_Integration_Requirement.pdf` | 990,993 | v4.0, 18/05/2026 | 40 | 1 |
| VAHAN | `API_DOCS/VAHAN/ULIP_VAHAN_Integration_Requirement.pdf` | `ULIP_VAHAN_Integration_Requirement.pdf` | 574,111 | v7.0, 15/10/2026 | 14 | 2 |
| E-Waybill | `API_DOCS/E_WAY_BILL/ULIP_EWAYBILL_Integration_Requirement.pdf` | `ULIP_EWAYBILL_Integration_Requirement.pdf` | 656,659 | v3.0, 26/03/2026 | 10 | 1 |
| Logistics Data Bank (LDB) | `API_DOCS/Logistics_Data_Bank/ULIP_LDB_Integration_Requirement.pdf` | `ULIP_LDB_Integration_Requirement.pdf` | 2,025,851 | v9.0, 29/10/2026 | 324 | 3 |
| AAI Cargo Logistics and Allied Services (AAICLAS) | `API_DOCS/AAI_Cargo_Logistics_and_Allied_Services/ULIP_AAICLAS_Integration_Requirement.pdf` | `ULIP_AAICLAS_Integration_Requirement.pdf` | 664,890 | v4.0, 24/03/2026 | 17 | 2 |
| Air Cargo Message Exchange System (ACMES) | `API_DOCS/Air_Cargo_Message_Exchange_System/ULIP_ACMES_Integration_Requirement.pdf` | `ULIP_ACMES_Integration_Requirement.pdf` | 629,914 | v4.0, 24/03/2026 | 14 | 2 |
| Air Cargo Community System (ACCS) | `API_DOCS/Air_Cargo_Community_System/ULIP_ACCS_Integration_Requirement.pdf` | `ULIP_ACCS_Integration_Requirement.pdf` | 544,511 | v4.0, 24/03/2026 | 15 | 2 |
| Freight Operations Information System (FOIS) & Indian Railway Parcel Tracking | `API_DOCS/Freight_Operations_Information_System/ULIP_FOIS_Integration_Requirement.pdf` | `ULIP_FOIS_Integration_Requirement.pdf` | 634,257 | v8.0, 19/05/2026 | 15 | 3 |
| ICEGATE | `API_DOCS/ICEGATE/ULIP_ICEGATE_Integration_Requirement.pdf` | `ULIP_ICEGATE_Integration_Requirement.pdf` | 1,278,133 | v4.0, 08/11/2021 | 66 | 13 |
| PM GATISHAKTI | `API_DOCS/Director_General_of_Foreign_Trade/ULIP_GATISHAKTI_Integration_Requirement.pdf` | `ULIP_GATISHAKTI_Integration_Requirement.pdf` | 634,020 | v4.0, 19/05/2026 | 33 | 5 |
| IIMB (Carbon Emission Calculator) | `API_DOCS/IIMB/ULIP_IIMB_Integration_requirement.pdf` | `ULIP_IIMB_Integration_requirement.pdf` | 707,850 | v3.0, 21/09/2026 | 25 | 4 |
| PORT Community System (PCS) | `API_DOCS/Port_Community_System/ULIP_PCS_Integration_Requirement.pdf` | `ULIP_PCS_Integration_Requirement.pdf` | 848,046 | v4.0, 26/03/2026 | 46 | 6 |
| Terminal Operating System (TOS) | (no request: the icon opens a dialog listing several documents; see the rows marked "->") | | | | | |
| Inland Waterways Authority of India (IWAI) | `API_DOCS/Inland_Waterways_Authority_of_India/ULIP_IWAI_Integration_Requirement.pdf` | `ULIP_IWAI_Integration_Requirement.pdf` | 975,649 | v5.0, 08/05/2026 | 70 | 15 |
| SARATHI | `API_DOCS/SARATHI/ULIP_SARATHI_Integration_Requirement.pdf` | `ULIP_SARATHI_Integration_Requirement.pdf` | 530,557 | v5.0, 11/06/2026 | 14 | 2 |
| E-Challan | `API_DOCS/E_CHALLAN/ULIP_ECHALLAN_Integration_Requirement.pdf` | `ULIP_ECHALLAN_Integration_Requirement.pdf` | 644,868 | v4.0, 26/03/2026 | 12 | 1 |
| TELANGANA VAHAN | `API_DOCS/TGVAHAN/ULIP_TGVAHAN_Integration_Requirement.pdf` | `ULIP_TGVAHAN_Integration_Requirement.pdf` | 606,453 | v2.0, 30/03/2026 | 10 | 1 |
| TELANGANA SARATHI | `API_DOCS/TGSARAHI/ULIP_TGSARATHI_Integration_Requirement.pdf` | `ULIP_TGSARATHI_Integration_Requirement.pdf` | 604,160 | v2.0, 30/03/2026 | 10 | 1 |
| Directorate General of Foreign Trade (DGFT) | `API_DOCS/Director_General_of_Foreign_Trade/ULIP_DGFT_Integration_Requirement.pdf` | `ULIP_DGFT_Integration_Requirement.pdf` | 582,350 | v6.0, 30/03/2026 | 13 | 2 |
| Petroleum and Explosives Safety Organization(PESO) | `API_DOCS/PESO/ULIP_PESO_Integration_Requirement.pdf` | `ULIP_PESO_Integration_Requirement.pdf` | 455,104 | v1.0, 03/02/2026 | 9 | 1 |
| Digilocker | (no request: the icon opens a dialog listing several documents; see the rows marked "->") | | | | | |
| EV Yatra | `API_DOCS/EV_YATRA/ULIP_EVYATRA_Integration_Requirement.pdf` | `ULIP_EVYATRA_Integration_Requirement.pdf` | 633,524 | v4.0, 07/04/2026 | 11 | 1 |
| CIN & DIN | `API_DOCS/MCA/ULIP_MCA_Integration_Requirement.pdf` | `ULIP_MCA_Integration_Requirement.pdf` | 508,483 | v1.0, 24/05/2022 | 17 | 3 |
| PM Gati Shakti (MOP&NG) | `API_DOCS/MOPNG/ULIP_MOPNG_Integration_requirement.pdf` | `ULIP_MOPNG_Integration_requirement.pdf` | 971,814 | v1.0, 17/09/2024 | 18 | 1 |
| Hindustan Petroleum Corporation Limited | `API_DOCS/MOPNG/ULIP_HPCL_Integration_requirement.pdf` | `ULIP_HPCL_Integration_requirement.pdf` | 687,829 | v3.0, 14/04/2026 | 19 | 2 |
| IndianOil Corporation Ltd | `API_DOCS/IOCL/ULIP_IOCL_Integration_Requirement.pdf` | `ULIP_IOCL_Integration_Requirement.pdf` | 695,230 | v3.0, 14/04/2026 | 19 | 2 |
| Bharat Petroleum Corporation Ltd | `API_DOCS/BPCL/ULIP_BPCL_Integration_Requirement.pdf` | `ULIP_BPCL_Integration_Requirement.pdf` | 470,027 | v3.0, 24/03/2026 | 20 | 2 |
| Reliance Jio BP | `API_DOCS/JIOBP/ULIP_JIOBP_Integration_Document.pdf` | `ULIP_JIOBP_Integration_Document.pdf` | 531,804 | v1.0, 31/08/2026 | 53 | 1 |
| State/UT specific BLACK Spot | `API_DOCS/BLACKSPOT/ULIP_BLACK_SPOT_Integration_Requirement.pdf` | `ULIP_BLACK_SPOT_Integration_Requirement.pdf` | 818,033 | v2.0, 18/05/2026 | 78 | 1 |
| State/UT specific No entry | `API_DOCS/NOENTRY/ULIP_No_Entry_Integration_Requirement.pdf` | `ULIP_No_Entry_Integration_Requirement.pdf` | 454,044 | v2.0, 18/05/2026 | 9 | 1 |
| India Post | `API_DOCS/POST_OFFICE/ULIP_INDIA_POST_Integration_Requirement.pdf` | `ULIP_INDIA_POST_Integration_Requirement.pdf` | 630,622 | v1.0, 06/05/2026 | 24 | 4 |
| MSME - Udyam | `API_DOCS/UDYAM/ULIP_UDYAM_Integration_Document.pdf` | `ULIP_UDYAM_Integration_Document.pdf` | 475,141 | v1.0, 28/07/2026 | 10 | 1 |
| (Customize tab) VAHAN | `CUSTOM_API_DOCS/ULIP_VAHAN_AUTH_Integration_Requirement.pdf` | `ULIP_VAHAN_AUTH_Integration_Requirement.pdf` | 1,165,492 | v1.0, 12/09/2023 | 11 | 1 |
| (Customize tab) SARATHI | `CUSTOM_API_DOCS/ULIP_SARATHI_AUTH_Integration_Requirement.pdf` | `ULIP_SARATHI_AUTH_Integration_Requirement.pdf` | 986,665 | v2.0, 30/09/2024 | 11 | - |
| (Customize tab) Directorate General of Foreign Trade (DGFT) | `CUSTOM_API_DOCS/ULIP_DGFT_AUTH_Integration_Requirement.pdf` | `ULIP_DGFT_AUTH_Integration_Requirement.pdf` | 1,162,479 | v2.0, 30/09/2024 | 12 | 1 |
| Terminal Operating System (TOS) -> ULIP_COPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_COPT_Integration_Requirement.pdf` | `ULIP_COPT_Integration_Requirement.pdf` | 473,859 | v4.0, 19/05/2026 | 13 | 3 |
| Terminal Operating System (TOS) -> ULIP_IPORTMAN_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_IPORTMAN_Integration_Requirement.pdf` | `ULIP_IPORTMAN_Integration_Requirement.pdf` | 1,245,635 | v2.0, 01/10/2024 | 21 | 3 |
| Terminal Operating System (TOS) -> ULIP_JNPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_JNPT_Integration_Requirement.pdf` | `ULIP_JNPT_Integration_Requirement.pdf` | 529,228 | v5.0, 20/05/2026 | 13 | 3 |
| Terminal Operating System (TOS) -> ULIP_KPL_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_KPL_Integration_Requirement.pdf` | `ULIP_KPL_Integration_Requirement.pdf` | 1,256,852 | v2.0, 01/10/2024 | 17 | 3 |
| Terminal Operating System (TOS) -> ULIP_MBPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_MBPT_Integration_Requirement.pdf` | `ULIP_MBPT_Integration_Requirement.pdf` | 518,678 | v1.0, 04/08/2021 | 16 | 3 |
| Terminal Operating System (TOS) -> ULIP_MPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_MPT_Integration_Requirement.pdf` | `ULIP_MPT_Integration_Requirement.pdf` | 555,117 | v3.0, 20/05/2026 | 16 | 3 |
| Terminal Operating System (TOS) -> ULIP_NMPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_NMPT_Integration_Requirement.pdf` | `ULIP_NMPT_Integration_Requirement.pdf` | 543,733 | v3.0, 08/11/2021 | 18 | 5 |
| Terminal Operating System (TOS) -> ULIP_VOCPT_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_VOCPT_Integration_Requirement.pdf` | `ULIP_VOCPT_Integration_Requirement.pdf` | 557,595 | v3.0, 20/05/2026 | 20 | 3 |
| Terminal Operating System (TOS) -> ULIP_ADANI_Integration_Requirement | `API_DOCS/Terminal_Operating_System/ULIP_ADANI_Integration_Requirement.pdf` | `ULIP_ADANI_Integration_Requirement.pdf` | 530,785 | v3.0, 20/05/2026 | 17 | 3 |
| Digilocker -> MeitY_GST_Integration_Spec | `API_DOCS/Digilocker/MeitY_GST_Integration_spec.pdf` | `MeitY_GST_Integration_spec.pdf` | 481,540 | v4.0, 19/05/2026 | 13 | 1 |
| Digilocker -> Meity_DIGILOCKER_(AAdhar & PAN)_Integration_Spec | `API_DOCS/Digilocker/Meity_DIGILOCKER_(AAdhar & PAN)_Integration_Spec.pdf` | `Meity_DIGILOCKER__AAdhar___PAN__Integration_Spec.pdf` | 1,470,460 | v2.0, 30/09/2024 | 29 | 5 |
| SOP tab: "Click here to download the SOP document." | `SOP` | `ULIP_SOP_Data_Access.pdf` | 1,444,280 | ?, ? | 7 | - |

Rows: 51 (36 system rows on the APIs tab, of which two open a dialog; 9 + 2 documents inside those dialogs; 3 rows on the Customize tab; 1 SOP). Files saved: 49. Total bytes saved: 36,729,003. API sections my parser matched across the documents: 128 (the home page counter says "141 APIs"; I could not reconcile the two numbers).

Common to all documents (same section in each, usually titled "Data Transmission & Authentication Mechanism"):
- Calls are HTTPS POST with a JSON body to `https://www.ulip.dpiit.gov.in/ulip/v1.0.0/<SYSTEM>/<NN>`. Many documents also print a staging address, `https://www.ulipstaging.dpiit.gov.in/ulip/v1.0.0/<SYSTEM>/<NN>`.
- Login: `POST .../ulip/v1.0.0/user/login` with `{"username": ..., "password": ...}`; "It would require a username and password [which would be shared with user beforehand]". The reply gives a bearer token. "The session time out for the same to be fixed hour, generally it is for 30 minutes."
- Replies are wrapped as `{"response": [...], "error": "false", "code": "200", "message": "Success"}`. Status codes listed: 200, 400, 401 or 403, 500, 502.
- The documents print example bearer tokens inside example commands. I did not copy or use them.
- Example responses contain what look like real people's phone numbers, e-mail addresses and names (warehouse contacts, vehicle owners, consignors). I have not copied those values here.

#### Priority systems for a cold-chain tool: each API, what it needs, what it returns
(Hand-checked against the document text. Field names are copied as spelled in the documents.)

- AGMARKNET (`ULIP_AGMARKET_Integration_Document.pdf`, v1.0, 24/09/2026, 43 pages): one API `AGMARKET/01`. Inputs: state (required), offset, limit, district, commodity, arrivalDate (dd/mm/yyyy) (all optional). Returns records with Arrival_Date, Commodity, Commodity_Code, District, Grade, Market, Max_Price, Min_Price, Modal_Price, State, Variety. The sample reply is titled "Variety-wise Daily Market Prices Data of Commodity", source "data.gov.in", and shows "total": 12807710 for state Uttar Pradesh. Sample row: Arrival_Date 15/06/2006, Commodity "Banana - Green", Market Gorakhpur, Min 620, Max 760, Modal 690.
- CWC Warehouse (`ULIP_CWCWAREHOUSE_Integration_Requirement.pdf`, v1.0, 09/07/2026, 9 pages): one API `WAREHOUSE/01`. Input: StateCode (two digits or "OT"). Returns per warehouse: OfficeId, OfficeName, StateId, StateName, StateCode, DistrictId, DistrictName, CityId, CityName, PinCode, AddressLine1, Capacity, Longitude, Latitude, WarehouseOwnerName, vaccantspace, Mobileno, Warehousecode, Email. Sample: "CW SAHARANPUR BD", Capacity 78970.5, vaccantspace 3412.04, Latitude 29.997423, Longitude 77.47029. Two of three sample rows have Latitude and Longitude 0.0. No unit is given for Capacity. No field about temperature or cold storage appears.
- FCI (`ULIP_FCI_Integration_Requirement.pdf`, v1.0, 15/06/2023, 9 pages): one API `FCI/01`, empty request body. Returns "trips": VehicleRegNo, Latitude, Longitude, ServerlogDateTime, Commodity, TrackingDateTime. All six sample rows have Commodity "Wheat".
- IHMCL FASTAG (`ULIP_FASTAG_Integration_Requirement.pdf`, v5.0, 30/03/2026, 17 pages): `FASTAG/01` takes vehiclenumber (registration or chassis number) and returns toll crossings: readerReadTime, seqNo, laneDirection, tollPlazaGeocode, tollPlazaName, vehicleType, vehicleRegNo. The document says "NOTE: Data related to VRN will be available for past 72 Hours." `FASTAG/02` takes vehiclenumber or tagid and returns tag details as name/value pairs: TAGID, REGNUMBER, TID, VEHICLECLASS, TAGSTATUS, ISSUEDATE, EXCCODE, BANKID, COMVEHICLE.
- IHMCL Toll Plaza Charges (`ULIP_Toll_Charges_Integration_Requirement.pdf`, v4.0, 18/05/2026, 40 pages): one API `TOLL/01`. Input: exactly one of tollCode, tollName, stateName. Returns per plaza: latitude, longitude, piu, ro, dtEffectiveRates, dtRateRevision and rates by vehicle class and pass type (carRate, lcvRate, busRate, multiAxlerate, fourToSixExel, sevenOrMoreExel, hcmEme, each with Single / Return or Multi / Monthly / CommReg variants). Sample for tollCode 180001 "Tundla": carRateSingle 110, lcvRateSingle 175, busRateSingle 365, dtEffectiveRates "01-10-2025". The document also prints "the list of toll code and state names that we have kept currently in our system": about 1,188 plaza lines by my line count.
- VAHAN (`ULIP_VAHAN_Integration_Requirement.pdf`, v7.0, 15/10/2026, 14 pages): `VAHAN/04` takes vehiclenumber and returns "goods vehicle data"; `VAHAN/05` takes chasisnumber plus last 5 digits of enginenumber. Fields returned include rcRegnNo, rcStatus, rcVhClassDesc (sample "Goods Carrier"), rcBodyTypeDesc (sample "OPEN"), rcMakerDesc, rcMakerModel, rcFuelDesc, rcUnldWt, rcWheelbase, rcNoCyl, rcManuMonthYr, rcRegnDt, rcRegisteredAt, rcFitUpto, rcTaxUpto, rcInsuranceUpto, rcInsuranceComp, rcPuccUpto, rcFinancer, rcSaleAmt, plus address fields.
- E-Waybill (`ULIP_EWAYBILL_Integration_Requirement.pdf`, v3.0, 26/03/2026, 10 pages): `EWAYBILL/01` takes ewbNo (12 digits). Returns fromPincode, toPincode, hsnCode, ewayBillDate, validUpto, status, and VehiclListDetails (vehicleNo, enteredDate, transMode). Sample: fromPincode 301404, toPincode 302014, status "ACT", hsnCode "" (empty in the sample).
- Logistics Data Bank (`ULIP_LDB_Integration_Requirement.pdf`, v9.0, 29/10/2026, 324 pages): `LDB/01` takes containerNumber and returns an EXIM and a domestic "ContainerTrail": cntrDetail (cntrno, refflg, cntrsize, isocode, containertype), dpd_dpe, last_event and trackLog (eventname such as "PORT IN" / "PORT OUT", currentlocation, timestamptimezone, latitude, longitude, transportmode "TRUCK" / "VESSEL", type, isempty), vessel_eta / etd / ata / atd / gate cutoff (vesselname, shippingline, orgname). `CFSICD/01` takes portCode, destinationCode, from, to and returns per container: containerNo, containerSize, category, entryTime, entryMode, exitMode, exitTime, **isRefrigerated** (sample "N"), wagonNo, loadingTime, destination, vesselName, isoCode, isEmpty, containerType. `CFSICD/02` takes orgCode, startDate, endDate and returns orgName, type (sample "CFS") and eventDetails (cntrNo, eventName such as "CFS OUT", eventTime). The document states: "Note: CFSICD/01 and CFSICD/02 APIs are exclusively for CFS and ICD owners only." The document does not define `refflg` (sample value "Yes").
- AAICLAS (`ULIP_AAICLAS_Integration_Requirement.pdf`, v4.0, 24/03/2026, 17 pages): `AAICLAS/01` (export) takes awbnumber and location (airport code, sample "CCU"); returns ExportTrackingData with SHIPPING_BILL, LOCATION_DETAILS, XRAY_DETAILS, ULD_DETAILS (ULDNo, ULDType, Status, FlightNo, FlightDate), EGM_DETAILS (EGMNo, ATD, Commodity, Packages, GrossWeight). Sample Commodity "CRABS", Packages 33, GrossWeight 523. `AAICLAS/02` (import) takes awbnumber, hawb, location; returns AWB_DETAILS, IGM_DETAILS, DO_DETAILS, GP_DETAILS, LOC_DETAILS (ArrivedPackages, ArrivedWeight, ChargeableWeight, DamagedPackages, FlightNo, FlightDate, ATA, SegregationDate, SegregationStatus, DODate, GatePassNo, DocStatus).
- ACMES (`ULIP_ACMES_Integration_Requirement.pdf`, v4.0, 24/03/2026, 14 pages): `ACMES/01` (export, by awbnumber) and `ACMES/02` (import, awbnumber + hawb). Same shape as AAICLAS: ExportTrackingData / ImportTrackingData with X-ray, ULD, EGM, IGM, delivery order and gate pass details, weights and packages.
- ACCS (`ULIP_ACCS_Integration_Requirement.pdf`, v4.0, 24/03/2026, 15 pages): the endpoints are named `KALE/01` (by mawb) and `KALE/02` (awb + hawb). Returns air-cargo milestone flags with timestamps (BKD, RCS, FOH, FWB, FHL, MAN, DEP, ARR, RCF, NFD, DLV, EGM, CustomsClearance), MAWBNo, HAWBNo, Pkgs, GrWt, ChWt, FlightNo, IGMNo, and two temperature fields: **ExpAcceptanceTemperature** and **ImpRecvdTemperature** (both null in every sample in the document).
- FOIS and Railway Parcel Tracking (`ULIP_FOIS_Integration_Requirement.pdf`, v8.0, 19/05/2026, 15 pages): `FOIS/01` takes fnrnumber (11 digits) and returns fnrNo, stationFrom, stationTo, cmdt (commodity code, sample "PHC"), currentStatus, lastRepStts, lastRepLocn, lttd, lgtd, etaDstn, locoNumb. `FOIS/02` (rail freight calculation) takes sttnfrom, sttnto, cmdt, wgontype (sample NZM, HPP, CEMENT, BOXN) and returns a freight break-up for wagon-load and train-load: dist (sample "488"), ETA, routInfo, viaDesc, rakeSize, rateWL, rateTL, basic freight, surcharges, rebates, GST and totals. `FOIS/04` takes lngpwbltno (10-digit parcel way bill number) and returns parcel status: FSTN, TSTN, BDT, DESC, TOTITMS, LOADTRAIN, LOADSTATUS_DT, UNLOADTRAIN, UNLOADSTATUS_DT, STATUS, STATUS_DT plus consignor and consignee names.
- ICEGATE (`ULIP_ICEGATE_Integration_Requirement.pdf`, v4.0, cover date 08/11/2021, 66 pages): 13 APIs, `ICEGATE/01` to `ICEGATE/13`. Inputs and returns as shown in the document: 01 igmNo + igmDt -> voyageNo, vesselType, containerNo, expDtOfArrival, portOfArrival, imoCodeOfVessel, vesselCode, totalNoOfLines; 02 beNo + beDt -> boeDetails (imoCode, containerNo, unitOfQt, igmDt, natureOfCargo, countryOrig, grossWt, totNoPkg); 03 beNo + beDt -> oocNo, oocDt; 04 siteId + imoCode + vesselCode + arrivalDate -> shippingLineCode, shippingAgentCode, rotationNumber, rotationDt; 05 sbNo + sbDt -> unitOfQt, natureOfCargo, noOfPkgs, portOfDest, grossQt; 06 sbNo + sbDt -> leoDt; 07 igmNo + igmDt -> imoCodeOfVessel, vesselCode, voyageNo, portOfDest, portOfShipment, importerName, modeOfTransport, containerDetails (containerNo, totNoPkg); 08 egmNo + egmDt -> sbDetails (sbNo, portOfDest, noOfPckgs, containerNo); 09 mawbNumber + custSite -> grossWeight, flightDate, flightNumber, igmRtn, igmDate, totalPackage, dateOfIntegration, status, remarks; 10 mawbNumber + hawbNumber -> ICD bill-of-lading status (lineNo, subLineNo, portDest, getewayPort, descOfGoods, grossWeight, totalPackage, container contNo / contStatus / arrDT / arrStatus, cargoMovement); 11 location + flightDt + flightNo + flag -> air export / import general manifest job status (sentTime, receivedTime, ackSentTime, ackReceivedTime, status); 12 sbNo + sbDate + location -> courier / postal shipping bill (expName, sbType, egmNo, egmDt, iec, leoDt, chaNo); 13 esealNumber / containerNumber / mawbNumber / hawbNumber -> e-Seal details (sealDateTime, sbNumber, sbDate, truckNumber, portCode, esealStatus, verificationTime, igmNo, igmDt).
- PM GatiShakti (`ULIP_GATISHAKTI_Integration_Requirement.pdf`, v4.0, 19/05/2026, 33 pages; the server folder is named Director_General_of_Foreign_Trade): five APIs. `GATISHAKTI/01` takes nhno (sample "NH-5") -> "national highway road information": road_name, gis_length, road_type, lane_statu, state_ut. `GATISHAKTI/02` takes stateid -> storage sites: infrastr_s, infrastr_a, infrastr_n, type_owner, storage_ca, type_infra (sample "FSD NARAINA", storage_ca "82730", type_infra "LOAD BEARING STRUCTURES"; no unit given). `GATISHAKTI/03` takes stateid -> "industrial park location": st_name, dist_name, sub_dist, vname, park_name, land_cat, land_avail, park_type, lat, lon (sample park "Jangipur Bengal Mega Food Park Limited"). `GATISHAKTI/04` takes stateid -> "toll plaza NHAI": tollplazan, tollplazal, tollplaz_1, nooflanes, nhno_new, nearesthos, tollcollec, project_na. `GATISHAKTI/05` takes no input -> "national corridors information": gid, name, lane, longitude, latitude, dat, length.
- IIMB Carbon Emission Calculator (`ULIP_IIMB_Integration_requirement.pdf`, v3.0, 21/09/2026, 25 pages): four APIs, each returning one value "Carbon Emission Factor" in "Kg co2". `CARBON/01` rail: distance (km), weight (tonne), tripCount; factor table "Rail - Domestic" WTT 0.0062, TTW 0.0041, WTW 0.0103 kg CO2e per tonne-km. `CARBON/02` road: distance, vehicleType (seven classes from "Small Commercial Vehicles | GVW < 3.5 MT" to "Tractor Trailer Commercial Vehicles - Trailers | GVW 30 to 60 MT"), fuelType (Diesel, Petrol, CNG, Electric), weight, noOfTrips; the document prints the factor table (for example Heavy Commercial Vehicles - 1 diesel WTW 0.0813) and says "NOTE: Currently we are calculating carbon emission only for Fully Loaded Vehicle". `CARBON/03` air: distance, weight, noOfTrips; "Air - Domestic" WTT 0.2444, TTW 1.5080, WTW 1.7524. `CARBON/04` water: distance (nautical miles in the example), vesselType (13 types including "Container ship" and "Refrigerated"), vesselSize, weight, noOfTrips; "Refrigerated" vessel WTW factors 0.1413 (0-1999 dwt), 0.0738 (2000-5999 dwt), 0.0557 (6000-9999 dwt), 0.0410 (10000+ dwt). There is no refrigerated truck class in the road table.

#### 3. "Customize API Download", "Download SOP" and "Process Flow"
- **Customize API Download** is a tab holding a three-line table headed "Customize APIs with ULIP platform": VAHAN and SARATHI (Ministry of Road Transport and Highways) and DGFT (Ministry of Commerce and Industry). Its icons download three "AUTH" documents from a `CUSTOM_API_DOCS` folder. These describe verification APIs: the caller sends values and gets back whether they match, not the record itself.
  - `ULIP_VAHAN_AUTH_Integration_Requirement.pdf` (v1.0, 12/09/2023, 11 pages): `AUTHAPI/02` takes vehiclenumber plus optional chasisnumber, enginenumber, ownername; purpose line: "accessing API for vehicle information from ULIP system and check the given data is valid or not".
  - `ULIP_SARATHI_AUTH_Integration_Requirement.pdf` (v2.0, 30/09/2024, 11 pages): "authenticating Sarathi Response data with respect to driving license number and dob". Notes in it: "Driver name should be verified by bioFullName field in SARATHI API response" and "PERMIT should be verified by covabbrv field in SARATHI API response."
  - `ULIP_DGFT_AUTH_Integration_Requirement.pdf` (v2.0, 30/09/2024, 12 pages): `AUTHAPI/01` takes iecnumber plus optional organization, pan, issueDate.
- **SOP** and **Process Flow** are one tab, labelled "SOP Process Flow". It shows the sentence "Click here to download the SOP document." and one picture titled "ULIP SOP PROCESS FLOW".
- **SOP document**: `ULIP_SOP_Data_Access.pdf`, 1,444,280 bytes, 7 pages, PDF title "SOP- ULIP Data Access V1", created 14 Nov 2022. The request body the page sends is the word `SOP`. Full content is under item 4.
- **Process Flow picture** (`downloads/ulip/site-images/SOSImg.png`, 1876 x 689, read by eye). Steps in order: Identify Organization > Kick-off Meeting > ULIP Data-set Shared > Identify Use Case > [if not accepted: Request for Re-submit > UseCase Re-modify again & submit > back to Identify Use Case] > [if accepted] E-T&C > SR/CR Generated > IP Whitelisting of staging & API Doc Shared > Application should be login based > User Access log should be maintained atleast for one year > Request for Testcase Submission > Req for Prod IP for whitelist > Req. for Security check Audit Report > SR Generated > Prod. API shared > Live Demonstration > Monitoring.

#### 4. What registration and API access require
From the SOP PDF (all quotes exact):
- Who: "An entity who is looking for integration with ULIP platform shall first register in ULIP's official portal, goulip.in."
- Registration step 1: "Fill the details related to the company (Name, website, Type, Address) and concerned authority registering on behalf of the company (Name, Official email ID, mobile number)". Step 2: "Upload the scan copy of incorporation certificate, startup certificate (if applicable), audited balance sheet of the company and the company profile."
- After login the user gets "the data request segment of the portal" and must "upload the usecase for which ULIP data is required. It can be uploaded in word, power-point or pdf format."
- The request asks for "company details, contact details and public IP which need to be whitelisted for integration", then "documents like Power of Attorney, system security assessment certificate, and the use-case", then "select the system and the data fields based on the requirement defined in the use-case document."
- Review: "an automated email shall be sent ... The ULIP review team shall reach-out to the entity over phone / email, schedule a review meeting to understand the proposed usage of the data and finalize other modalities."
- Agreement: "Once the screening is completed, the entity will receive the draft of ULIP NonDisclosure Agreement (NDA) which needs to be duly filled signed and submitted." "With signing of NDA, the technical discussion shall be commenced under the supervision of ULIP tech-assist team."
- Hosting: "The public IP address of the data center (which must be established in India) of the requester shall be whitelisted for network connectivity with ULIP."
- Compliance: "a. The user-facing App of the entity on which ULIP data shall be consumed should be login based. b. The entity should be storing the transaction logs for data access by the end users for at least one year. c. Entity should be performing security audit (preferably VAPT) of their system atleast once in a year. The latest security audit report is required to be submitted while getting credentials to access ULIP."
- Test environment: "Post verification of above points, the entity shall get the access to the test APIs. The entity shall perform thorough test and submit the test report."
- Production: "After satisfactory testing, ULIP shall enable the production APIs. Once successful integration is completed and the usecase is developed, the entity will have to arrange a demo for the ULIP review team".
- Helpdesk in the SOP: helpdesk@goulip.in, "Toll free: 1800 309 8909", chat on goulip.in. (The home page footer prints 1800 309 8908; the two numbers differ by the last digit.)
- Fees: the SOP says nothing about fees. Time to approval: not stated anywhere I looked.

From the registration dialog on the site (opened, not filled). Title "REGISTER", "Step 1/2: General Company Details". Fields: Company Name*; Company Website; Company Type* (options: CFS, ICD, CTO, CHA, IT, Factory/Manufacturing Unit, Shipping Line, Empty Park, Association, Transporter, Government, Importer/Exporter, Consulting Agency, DPIIT Recognised Startup, Bank, Facility Management, Other); Office Building No.; Office Area Name; State*; City*; Pin Code*; Email Id*; Contact Person Name*; Mobile Number*; Proof of Company Registration* (PDF, "max 5MB"); DPIIT Startup Certificate (PDF) with a "DPIIT Recognized Startup" tick box; Captcha*; a tick box "Accept Terms & Conditions *"; button "SUBMIT & REGISTER".

From the site's text file `en.json` (labels of screens behind login; I did not see these screens, so this shows only that the wording exists in the site):
- Second registration step: "Step 2/2: Company Verification Details"; e-mail and mobile OTP messages ("An OTP has been sent to verify email address", "An OTP has been sent to verify mobile number").
- Data request form labels: "Public IP" ("if multiple IPs then separated by comma (maximum 6 IPs allowed)"), "API's Required", "Use Case Name", "Target User-Base", "Expected Outcome", "Description Of Use Cases (Max 150 words)", "Duration For Development Of Use Case (Days)", "Company Profile", "Detailed Deck On The Use Case", "Power Of Attorney (Company Authority)", "Security Assessment Certificate", "GST Number", "GST Certificate", "Audited Balance Sheet For Last FY", "CIN Details", "Company Signatory Details", "PAN/TAN". Also "Only one use case should be submitted at a time." and "Click here to apply the standard data sharing policy".
- Data access categories used by reviewers: "Not Allowed", "Masked Data", "Verification Data", "Completed Data", "Raw Data", "Authentication Data", "Standard Data Sharing Policy".
- Approval stages: "Company Registration Approval", "Data Request Approval", "E - Terms & Conditions Approval", "Test Case Approval", "Renewal Initiation Approval", "E - Terms & Conditions Renewal Approval"; roles "Reviewer", "Approver", "Super Approver"; "Review and approval team will reach out".
- Credentials: "Staging API Credential", "Production API Credential", "Upload Test Case".
- Charging: labels "Rate Card", "Invoice", "Download Invoice", "Billing Cycle", "Overall API Hits", "Overall API Charges", "Discounts And Promotions", and the sentence "The API hits count slab is categorized as 0 - 50K, 50K - 100K, 100K+." No price appears in the text file or on any public page I opened. Inference: API use is charged by hit-count slab, with the rates shown only after login.
- Documents offered after login ("Download Documents & Templates"): "ULIP Datasets", "Use case Format", "About ULIP (ULIP PPT)", "Draft NDA", "ULIP SOP API Integration Document", "Draft POA Name of the Use cases", "ULIP Meta Data". Not seen; behind login.
- Agreement tracking: "E - Terms & Conditions Initiation Date", "E - Terms & Conditions Expiry Date", "E - Terms & Conditions Renewal Initiation Date". Inference: the signed terms expire and need renewal; the period is not shown.

#### 5. Terms about commercial use and consent, and where the full terms live
- The exact wording about commercial use and consent is the home page banner quoted above ("Selling, sublicensing, or commercially exploiting the ULIP APIs or any data received through ULIP is strictly prohibited ... Ensure appropriate user consent is obtained before displaying or sharing any ULIP data or tracking information on public portals, websites, or applications"). It refers to "the Terms and Conditions" without a link.
- The only terms text reachable without login is in the site's text file (`en.json`, keys `TERMS_AND_CONDITIONS.TNCHEADING` and `.TNCBODY`, 1,212 words, saved as plain text in `tools/scratch-ulip-ldb/terms.txt`). Heading: "TERMS AND CONDITIONS FOR ACCESSING/AVAILING ULIP SERVICES". The registration dialog has the tick box "Accept Terms & Conditions *"; I did not tick it, so I did not see how the site displays the text. The banner's words "selling", "sublicensing" and "commercially exploiting" do **not** appear in this text. Clauses that bear on use of data, quoted:
  - "'Data' means any information provided by the disclosing party to the recipient party for the purposes of ULIP and it shall be treated confidential information."
  - "4. Non-Disclosure and Use Restrictions: The data requester (prospective Recipient party), once gets access to data; shall retain in confidence the Confidential Information disclosed by the Disclosing Party and shall use it only for the purpose for which such information is disclosed to the Recipient Party. The Recipient Party may disclose Confidential Information to such of its employees or consultants or agents as may be required strictly under 'need to know' basis."
  - "5. Ownership of Confidential Information: All Confidential Information disclosed under ULIP shall remain the exclusive property of the Disclosing Party and nothing contained herein shall be construed as a grant ... of a transfer, assignment, license, lease of any right, title or interest in the Confidential Information."
  - "6. No Warranty: All information disclosed by the Disclosing Party, pursuant to ULIP, is provided 'AS IS' and without any warranties ..."
  - "9. Governing Law: ... Indian laws."
  - "10. Validity: This 'Terms and conditions' constitutes the understanding of the Parties ... till the time the service requestor is using the services of ULIP and the validity shall be ceased once a formal agreement signed by the parties. Signing of any Agreement by the parties in future shall automatically supersede this 'Terms and Conditions'."
  - It also says NLDSL shares data "as per the terms and conditions of the agreement to be signed between the parties prior sharing of the data."
- The governing document is therefore the formal agreement signed after approval (the SOP calls it the "NDA"; the site labels call it "E - Terms & Conditions", with a "Draft NDA" among the post-login downloads). **Not seen: it sits behind login.** Inference: the "selling, sublicensing, commercially exploiting" wording comes from that signed agreement.
- The cookie banner links a privacy policy on another domain (see leads).
- Each API document carries its own notice that it "must not be copied in whole or part by any means, without the written authorization of NLDSL".

#### 6. DATA REQUEST
Clicking DATA REQUEST opens the Sign In dialog: "Email Id*", "Password *", "Captcha *", "LOGIN", "New User? Register your account", "Reset password". Nothing about the request form is visible without login. What the form asks for is known only from the SOP and the text-file labels listed under item 4. What can be requested: per the SOP, the user will "select the system and the data fields"; the systems are those in the table above. I did not sign in or submit anything.

#### 7. USE CASES & APPS and NEWS & UPDATE
- USE CASES & APPS (section of the home page), tab "Use Cases": three videos titled "Track your Transport", "LDB 2.0", "Empty Container Discovery" (not downloaded or watched). Tab "Apps": "Coming Soon...". No text description accompanies the videos. Nothing about cold chain, perishables, pharma, agriculture or reefers appears in this section.
- NEWS & UPDATE: the page https://goulip.in/news&events has three tabs.
  - "Press Release" (columns "Sl. No.", "Release Date", "Content Title", "Content Summary"): "No data to display".
  - "New Integrations" (columns "Sl. No.", "Release Date", "API Name", "Content Summary"): two rows, "Items per page: 5", "1 – 2 of 2". Row 1: release date "11-11-2026", API Name blank, summary "ATTENTION: Selling, sublicensi ... Read More". Row 2: release date "29-10-2026", API Name blank, summary "ULIP Neither Receives nor Shar ... Read More". "Read More" opened a dialog titled "Content Details" that showed no text (tried twice for each row, waiting 3 s and 6 s). Inference: these two rows are the two banner sentences quoted above, which would date the commercial-use warning to 11-11-2026 and the PII sentence to 29-10-2026.
  - "Gallery": "No data to display".
  - Nothing on the live page concerns cold chain, perishables, pharma, agriculture or reefers.
  - The site's text file (`en.json`, section `NEWS_AND_UPDATE`, page title "Latest Corporate NEWS & UPDATE") holds 16 older news titles that the live page did not display when I read it. No dates are attached. Each carries the line "Please contact the ULIP Helpdesk @ 18003098908 for more information." Titles: "E-Waybill API is now live"; "E-Challan API"; "Fastag 02 API"; "Rail Freight Calculator API"; "EV Charging station API"; "MOP&NG API"; "Hindustan Petroleum Corporation Limited API"; "IIMB-Carbon Emission API"; "Telangana Vahan & Sarathi API"; "No entry data API"; "Toll Plaza Charges API"; "Black spot data API"; "IndianOil Corporation Ltd API"; "Bharat Petroleum Corporation Ltd API"; "New 5 ICEGATE APIs ( AIR CONSOL, ICD BL STATUS, Job Status, Courier/Postal Shipping Bill Details & e-Seal Details) is live on ULIP"; "Indian Railway Parcel tracking API". None concerns cold chain, perishables, pharma or reefers; AGMARKNET (agriculture) is not among them.

### Cold-chain content
Searched: the home page text, the site text file, and the text of all 49 PDFs for: cold chain, cold storage, reefer, refrigerat*, perishab*, temperature, pharma*, vaccin*, frozen, chilled, dairy, milk, meat, fish, fruit, vegetable, potato, onion, banana, food park, commodity.
Found:
- `isRefrigerated` field (sample "N") in `CFSICD/01` of the LDB document: per-container records at a CFS or ICD. The same document says "CFSICD/01 and CFSICD/02 APIs are exclusively for CFS and ICD owners only."
- `ExpAcceptanceTemperature` and `ImpRecvdTemperature` fields in the ACCS (`KALE/01`, `KALE/02`) air-cargo document; null in every example.
- "Refrigerated" as a vessel type in the carbon calculator (`CARBON/04`), with its own emission factors. No refrigerated class in the road table.
- AGMARKNET daily mandi prices by commodity and variety (example rows are "Banana - Green").
- Commodity fields: `Commodity` in AAICLAS / ACMES export manifests (example "CRABS"), `cmdt` in FOIS, `natureOfCargo` / `goods_description` in ICEGATE, PCS and the port documents, `hsnCode` in E-Waybill (empty in the example), `Commodity` in FCI truck tracking (example "Wheat").
- PM GatiShakti `GATISHAKTI/03` example rows include "Jangipur Bengal Mega Food Park Limited" and "Bengal Chemicals & Pharmaceuticals Limited" as park names.
- `isocode` / `iso_code` / `ContISOCode` container type codes in LDB, PCS and port documents. Inference: a reefer container could be told from its ISO type code, but no document says so.
- CWC `WAREHOUSE/01`: capacity and vacant space per warehouse, but no field for temperature or cold storage.
- VAHAN `rcBodyTypeDesc` (example "OPEN"). Inference: body type might identify refrigerated trucks; no document shows such a value.
Nothing found: the words cold chain, cold storage, reefer, perishable, vaccine, frozen, chilled, dairy, meat, fish, fruit, vegetable, potato, onion do not occur in any of the 49 PDFs or on the pages opened. "Milk" occurs once as part of a toll plaza name ("Milk Majra") and "Pharmacy" once in a black-spot location name.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://goulip.in/ | "Operation timed out: goto: Timeout 15000ms exceeded."; only the cookie banner rendered | 2 (06:22, 06:24 UTC). The third try, on /home, rendered after 8 minutes. |
| https://goulip.in/news&events | "Operation timed out: goto: Timeout 15000ms exceeded."; cookie banner only for about 10 minutes, then rendered | 1 load, checked 3 times; opened in the end |
| https://goulip.in/news&events, "Read More" on the two "New Integrations" rows | Dialog "Content Details" opened with no text | 2 per row |
| `GET https://goulip.in/chunk-SUJZMKP3.js` as a plain request (to read the app code) | HTTP 200 but cut off by the time limit: 648,908 of 4,448,602 bytes in 90 s, then 3,176,140 bytes in 420 s | 2; partial copy kept in `downloads/ulip/site-js/` |
| `GET https://goulip.in/portalapi/portal/ulip/v1.0.0/api/getMinistriesData` (the data feed behind the table) | Reply is encrypted by the app; not decoded | 1 |

### Not checked
- Anything behind login: the DATA REQUEST form, "ULIP Datasets", "ULIP Meta Data", "Draft NDA", "Use case Format", the rate card, the E - Terms & Conditions. I did not sign in or register.
- The live API hosts `www.ulip.dpiit.gov.in` and `www.ulipstaging.dpiit.gov.in`: not opened, not called.
- https://goulip.in/screen-reader and https://goulip.in/adminlogin: not opened (no data; the second is a login).
- The three use-case videos: not downloaded or watched.
- The seven other language versions of the site.
- In the 48 API documents I hand-checked the 15 priority systems. For the others the appendix below is machine-extracted from the PDF text (endpoint names, descriptions, request fields, JSON keys) and was only spot-checked. Sample values, and long tables inside some documents (toll plaza list, port and organisation codes, black-spot rows), were not transcribed.
- The registration form's State and City lists and the "Reset password" link.

### Leads on other domains
- https://www.ulip.dpiit.gov.in/ulip/v1.0.0/ (production API base, from the documents)
- https://www.ulipstaging.dpiit.gov.in/ulip/v1.0.0/ (staging API base, from the documents)
- https://www.nldsl.in/privacy_policy.aspx?mpgid=50&pgidtrail=50 (privacy policy linked from the cookie banner)
- https://hpcl.drivetrackplus.com/DTPWeb (linked from the HPCL row)
- https://www.youtube.com/@nicdclogisticsdataservices6353 , https://www.linkedin.com/company/nicdclogistics/ , https://twitter.com/NLDSLDB , https://www.facebook.com/NLDSLDB (footer)
- https://digitwingrandchallenge.nldsl.in/ (image link on the home page; not opened, as instructed)

### Appendix: every API document, machine-extracted
Produced by my script `tools/scratch-ulip-ldb/digest.py` from the `pdftotext -layout` output of each PDF. "JSON keys" lists every key that appears in the examples of that API section, request and response together, in order of first appearance; wrapper keys (response, error, code, message, responseStatus) and login keys are left out. Where the PDF layout splits a field name across lines, the request-field name may be cut short; the JSON keys show the full spelling.

#### `Meity_DIGILOCKER__AAdhar___PAN__Integration_Spec.pdf`  (v2.0 | 30/09/2024 | 29 pages, 1470460 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for DIGILOCKER system information (information about PAN and EAADHAAR available in DIGILOCKER system) from ULIP system. This document details the following points:"
- **`DIGILOCKER/01`** - This API will take uid, name, dob, gender, mobile and consent and connect with DIGILOCKER API to get data.
  - document says: "API will share details of code, code verifier and code challenge in which exist in DIGILOCKER system in JSON format in sign in scenario but in signup It will share message otp will be generated along code verifier and co"
  - request fields (from the field table; long names may be cut by the PDF layout): uid (required), Name (required), dob (required), gender (required), mobile (required), consent (required)
  - JSON keys seen in the examples (request and response): uid, name, dob, gender, mobile, consent, error_description, text, code_verifier, code_challenge
- **`DIGILOCKER/02`** - This API will take mobile, otp, code_challenge and code_verifier and connect with DIGILOCKER API to get code and code_verifier (This will used only in Sign-up scenario).
  - document says: "API will share details of code, code verifier in which exist in DIGILOCKER system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): otp (required), code_challenge (required), code_verifier (required)
  - JSON keys seen in the examples (request and response): mobile, otp, code_challenge, code_verifier, error_description, text
- **`DIGILOCKER/03`** - (no description line captured)
  - document says: "API will share details of user information along with token and other details which exist in DIGILOCKER system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): code (required), Code_verifier (required)
  - JSON keys seen in the examples (request and response): code_verifier, error_description, text, access_token, expires_in, token_type, scope, refresh_token, digilockerid, name, dob, gender, eaadhaar, reference_key, mobile, new_account
- **`DIGILOCKER/04`** - This API will take panno, PANFullName, consent and token and connect with DIGILOCKER API to get the PAN details.
  - document says: "API will share details of pan information along with mime which exist in DIGILOCKER system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): panno (required), PANFullName (required), consent (required), token (required)
  - JSON keys seen in the examples (request and response): panno, PANFullName, consent, token, error_description, text
- **`DIGILOCKER/05`** - This API will take token and connect with DIGILOCKER API to get the Aadhaar information.
  - document says: "API will share details of user Aadhaar information with digital signature which exist in DIGILOCKER system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): token (required)
  - JSON keys seen in the examples (request and response): token, text, error_description

#### `MeitY_GST_Integration_spec.pdf`  (v4.0 | 19/05/2026 | 13 pages, 481540 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for GST information from the ULIP system."
- **`GST/01`** - This API will take the Goods and Services Tax Identification Number (GSTIN) and connect with GST API to get data.
  - document says: "API will share detailed information which exists in the GST system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): gstin, error_description, natureOfBusinessActivity, centerJurisdiction, constitutionOfBusiness, dateOfRegistration, gstnStatus, stateJurisdictionCode, dateOfCancellation, principalPlaceOfBusinessFields, natureOfPrincipalPlaceOfBusiness, principalPlaceOfBusinessAddress, buildingName, pincode, streetName, districtName, stateName, city, lattitude, floorNumber, buildingNumber, location, longitude, additionalPlaceOfBusinessFields, natureOfAdditionalPlaceOfBusiness, additionalPlaceOfBusinessAddress, lastUpdatedDate, tradeName, taxpayerType, gstIdentificationNumber, legalNameOfBusiness, stateJurisdiction, centerJurisdictionCode, eInvoiceStatus

#### `ULIP_AAICLAS_Integration_Requirement.pdf`  (v4.0 | 24/03/2026 | 17 pages, 664890 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for AAICLAS system information from ULIP system. This document details the following points:"
- **`AAICLAS/01`** - This API will take AWB number and LOCATION and connect with AAICLAS API to get data.
  - document says: "API will share details of cargo information which exist in AAICLAS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): awbnumber (required), location (required)
  - JSON keys seen in the examples (request and response): awbNumber, location, ExportTrackingData, AWB, SHIPPING_BILL, LOCATION_DETAILS, XRAY_DETAILS, ULD_DETAILS, EGM_DETAILS, ULDNo, ULDType, Status, FlightNo, FlightDate, EGMNo, EGMYear, ATD, Commodity, Packages, GrossWeight
- **`AAICLAS/02`** - This API will take AWB number, HAWB number and location connect with AAICLAS API to get data.
  - document says: "API will share details of cargo information which exist in AAICLAS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): awbnumber (required), hawb (optional), location (required)
  - JSON keys seen in the examples (request and response): awbNumber, hawb, location, ImportTrackingData, AWB_DETAILS, IGM_DETAILS, DO_DETAILS, GP_DETAILS, LOC_DETAILS, DOIssuedBy, DODate, HawbNo, DOIssuedTo, IgmNo, IgmYear, AwbNo, ArrivedPackages, ArrivedWeight, ChargeableWeight, DamagedPackages, FlightNo, FlightDate, SegregationDate, SegregationStatus, ATA, GatePassNo, DeliveryPackages, GeneratedOn, DocStatus

#### `ULIP_ACCS_Integration_Requirement.pdf`  (v4.0 | 24/03/2026 | 15 pages, 544511 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for KALE system from ULIP system. This document details the following points:"
- **`KALE/01`** - This API will take MAWB number and connect with KALE API to get data.
  - document says: "API will share details of vehicle transaction information which exist in KALE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): mawb (required)
  - JSON keys seen in the examples (request and response): mawb, Message, ARR, RCS, MANTimeStamp, FHL, NFD, RCFTimeStamp, DLV, FWB, FOHTimeStamp, EGMTimeStamp, FWBTimeStamp, BKD, BKDTimeStamp, RCSTimeStamp, FOH, MAWBNo, Pkgs, ChWt, FHLTimeStamp, GrWt, NFDTimeStamp, EGM, CustomsClearance, DEP, ARRTimeStamp, DLVTimeStamp, RCF, CustomsClearanceTimeStamp, DEPTimeStamp, MAN, HAWBNo, ExpAcceptanceTemperature, ImpRecvdTemperature, Origin, Destination, FlightNo, FlightDate, CustomsStatus, CustomsClearanceDate, CustomsClearDate, ChargeableWt, IGMNo, IGMYear
- **`KALE/02`** - This API will take AWB and HAWB number and connect with KALE API to get data.
  - document says: "API will share details of vehicle transaction information which exist in KALE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): mawb (required), hawb (optional)
  - JSON keys seen in the examples (request and response): awb, hawb, Message, ARR, RCS, MANTimeStamp, FHL, NFD, RCFTimeStamp, DLV, FWB, FOHTimeStamp, EGMTimeStamp, FWBTimeStamp, BKD, BKDTimeStamp, RCSTimeStamp, FOH, MAWBNo, Pkgs, ChWt, FHLTimeStamp, GrWt, NFDTimeStamp, EGM, CustomsClearance, DEP, ARRTimeStamp, DLVTimeStamp, RCF, CustomsClearanceTimeStamp, DEPTimeStamp, MAN, HAWBNo, ExpAcceptanceTemperature, ImpRecvdTemperature, Origin, Destination, FlightNo, FlightDate, CustomsStatus, CustomsClearanceDate, CustomsClearDate, ChargeableWt, IGMNo, IGMYear

#### `ULIP_ACMES_Integration_Requirement.pdf`  (v4.0 | 24/03/2026 | 14 pages, 629914 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for ACMES system information from ULIP system. This document details the following points:"
- **`ACMES/01`** - This API will take AWB number and connect with ACMES API to get data.
  - document says: "API will share details of cargo information which exist in ACMES system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): awbnumber (required)
  - JSON keys seen in the examples (request and response): awbnumber, ExportTrackingData, AWB, SHIPPING_BILL, LOCATION_DETAILS, XRAY_DETAILS, ULD_DETAILS, EGM_DETAILS, Destination, GrossWeight, ChargeableWeight, TDGDateTime, BAGDateTime, GatePassDateTime, HandOverDateTime, XRayDate, XRayMachine, XRayBy, ULDNo, ULDType, Status, FlightNo, FlightDate, EGMNo, EGMYear, ATD, Commodity, Packages
- **`ACMES/02`** - This API will take AWB number and HAWB number connect with ACMES API to get data. S. Field Name Field Description Format Required/Not – Length No. Required 1 awbnumber Master Airway bill Number as [0-9]{11} Required Max 11 available in ACMES system.
  - document says: "API will share details of cargo information which exist in ACMES system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): awbnumber (required), hawb (optional)
  - JSON keys seen in the examples (request and response): awbnumber, hawb, ImportTrackingData, AWB_DETAILS, IGM_DETAILS, DO_DETAILS, GP_DETAILS, LOC_DETAILS, IgmNo, IgmYear, AwbNo, HawbNo, ArrivedPackages, ArrivedWeight, ChargeableWeight, DamagedPackages, FlightNo, FlightDate, SegregationDate, SegregationStatus, ATA, DOIssuedBy, DODate, DOIssuedTo, GatePassNo, DeliveryPackages, GeneratedOn, DocStatus

#### `ULIP_ADANI_Integration_Requirement.pdf`  (v3.0 | 20/05/2026 | 17 pages, 530785 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for ADANI system information (information about vessel and cargo available in ADANI system) from ULIP system. This document details the following points:"
- **`ADANI/01`** - This API will take Via Number and connect with ADANI API to get data.
  - document says: "API will share details of vessel information which exist in ADANI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): serviceCode (required), regionCode (required), viaNo (required), terminalCode (required)
  - JSON keys seen in the examples (request and response): serviceCode, regionCode, viaNo, terminalCode, data, agent, arrivalport, shippingline, imonumber, vesselname, vcnno, ata, atd, eta, etd, lastport, applicationtype, vesseltype, success, count, totalCount, errors
- **`ADANI/02`** - This API will take BE number and connect with ADANI API to get data.
  - document says: "API will share details of cargo information which exist in ADANI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): serviceCod (required), regionCode (required), beNo (required), terminalCo (required)
  - JSON keys seen in the examples (request and response): serviceCode, regionCode, beNo, terminalCode, data, cargoType, marksNo, sublineNo, blNo, origin, igmNo, igmDate, packageType, packageQty, outchargeDate, cargoNature, uom, lineNo, vehicleDtls, importAddress, outchargeNo, importName, beDate, chaName, goodsDesc, success, count, totalCount, errors, vehicleNo, surveyDateTime, deliveryMode, entryDateTime, doDate, exitDateTime, do, surveyCode, entryPermitNo
- **`ADANI/03`** - This API will take via number and connect with ADANI API to get data.
  - document says: "API will share details of cargo information which exist in ADANI system in JSON format. 14. ADANI Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): serviceCode (required), regionCode (required), shppingBillN (required), terminalCod (required)
  - JSON keys seen in the examples (request and response): serviceCode, regionCode, shippingbillNo, terminalCode, data, cargoType, destinationPort, egmDate, cargoNature, egmNo, shippingbillDate, vehicleDtls, sBFilledPort, originPort, exporterName, success, count, totalCount, errors, vcn, vehicleNo, truckEntryPermit, truckExitDateTime, leoDate, rotationDate, loadingPort, shipmentDate, rotationNo, truckEntryDateTime

#### `ULIP_AGMARKET_Integration_Document.pdf`  (v1.0 | 24/09/2026 | 43 pages, 689018 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for AGMARKET system information from ULIP system. This document details the following points:"
- **`AGMARKET/01`** - This API will take state, offset, limit, district, commodity, arrivalDate, and connect with AGMARKET API to get data.
  - document says: "API will share details of agmarkets which exist in AGMARKET system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): state (required), offset (optional), limit (optional), district (optional), commodity (optional), arrivalDate (optional)
  - JSON keys seen in the examples (request and response): state, limit, offset, district, commodity, arrivalDate, index_name, title, desc, org_type, org, sector, source, catalog_uuid, visualizable, active, created, updated, created_date, updated_date, external_ws, external_ws_url, target_bucket, index, type, field, name, id, field_dependent, State, parent, child, order, field_exposed, format, mandatory, version, status, total, count, records, Arrival_Date, Commodity, Commodity_Code, District, Grade, Market, Max_Price, Min_Price, Modal_Price, Variety

#### `ULIP_BLACK_SPOT_Integration_Requirement.pdf`  (v2.0 | 18/05/2026 | 78 pages, 818033 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for getting BLACK spot data based on state code from ULIP system. This document details the following points:"
- **`BLACKSPOT/01`** - This API will take stateCode and based on the user input data, ULIP System will find the BLACK spot data for the state code and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): stateCode (required)
  - JSON keys seen in the examples (request and response): stateCode, nameOfDistrict, startingFromLatLong, nameOfTheLocation, policeStationName, endingToDistance, state, roadName, endingToLatLong, startingFromDistance

#### `ULIP_BPCL_Integration_Requirement.pdf`  (v3.0 | 24/03/2026 | 20 pages, 470027 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for BPCL system information (information about oil and natural gas stations based on StateCode or geographical location (longitude, latitude, and radius) value from ULIP system"
- **`BPCL/01`** - This API is designed to register the user to the BPCL system based on user information. The user will provide their information, and once the user successfully registers, they will get the reference number in the response.
  - document says: "API will share details of BPCL API information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): customerN (required), Address (required), StateCode (required), Email (required), monthlyFu (required), userIP (required), mobileNo (required)
  - JSON keys seen in the examples (request and response): customerName, address, district, stateName, email, monthlyFuelConsumption, userId, userIP, mobileNo, ReferenceNo, Status, Reason
- **`BPCL/02`** - This API is designed to retrieve information about petroleum and natural gas stations. It can be used by providing either the take State Code or the geographical location (longitude, latitude, and radius) of the desired location.
  - document says: "API will share details of BPCL API station information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): referenceNo (required), StateCode (required), longitude (required), latitude (required), radius (required)
  - JSON keys seen in the examples (request and response): referenceNo, stateCode, longitude, latitude, radius, errorMsg, errorCode, CUSTOMER_CODE, CUSTOMER_NAME, ADDRESS, PIN_CODE, LONGITUDE, LATITUDE, STATE_CODE, STATE_NAME, DISTRICT_CODE, DISTRICT_NAME, PRODUCT_NAMES, FACILITIES, PRODUCT_DETAILS, EFFECTIVE_DATE, PRODUCT_NAME, PRICE

#### `ULIP_COPT_Integration_Requirement.pdf`  (v4.0 | 19/05/2026 | 13 pages, 473859 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Vessel Import export information using VCN number, be number, Shipping bill number from ULIP system. This document details the following points:"
- **`COPT/01`** - This API take VCN number and connect with COPT API to get data.
  - document says: "API will share details of vcn number information which exist in COPT system in encrypted text (in JSON “ResponseBody” key). COPT integration will then decrypt the encrypted text to get JSON."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): vcnNo, Vessel_Name, Application_Type, Ata, Atd, Last_Port_of_Call_Name, Eta, Etd, Vessel_Type, Vcn_No, Imo_Number, Port_Of_Arrival_Name, Shipping_line_Code, Shipping_agent_Code
- **`COPT/02`** - This API will take be number and connect with COPT API to get data.
  - document says: "API will share details of be number information which exist in COPT system in encrypted text (in JSON “ResponseBody” key). COPT integration will then decrypt the encrypted text to get JSON."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): beNo, bl_no, no_of_packages_qty, goods_description, out_of_charge_no, cargo_type, importer_name, delivery_order_no, be_date, mode_of_transport, out_of_charge_date, unit_of_measurement, type_of_packages, nature_of_cargo, surveyor_code, vehicle_info, do_date, marks_no, line_no, importer_address, country_of_origin, be_no, sub_line_no, igm_date, survey_date, igm_no, cha_code
- **`COPT/03`** - This API will take shipping bill number and connect with COPT API to get data.
  - document says: "API will share details of be number information which exist in COPT system in encrypted text (in JSON “ResponseBody” key). COPT integration will then decrypt the encrypted text to get JSON."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): shippingBillNo, egm_date, egm_no, exporter_name, port_where_sb_filed, port_of_loading, cargo_type, rotation_date, allow_for_shipment_date, leo_date, rotation_no, shipping_bill_date, port_of_origin, shipping_bill_no, vcn_no, nature_of_cargo, port_of_destination_code, vehicle_info, truck_entry_permit_no, truck_exit_time, vehicle_number, truck_entry_time

#### `ULIP_CWCWAREHOUSE_Integration_Requirement.pdf`  (v1.0 | 09/07/2026 | 9 pages, 438060 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for WAREHOUSE system information from ULIP system."
- **`WAREHOUSE/01`** - This API will take StateCode and connect with WAREHOUSE API to get data.
  - document says: "API will share details of locations of different warehouses which exist in WAREHOUSE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): StateCode (required)
  - JSON keys seen in the examples (request and response): StateCode, OfficeId, OfficeName, StateId, StateName, DistrictId, DistrictName, CityId, CityName, PinCode, AddressLine1, Capacity, Longitude, Latitude, WarehouseOwnerName, vaccantspace, Mobileno, Warehousecode, Email

#### `ULIP_DGFT_AUTH_Integration_Requirement.pdf`  (v2.0 | 30/09/2024 | 12 pages, 1162479 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for authenticating DGFT Response data with respect to IEC Number, Organization number, PAN, issue date which we have received from DGFT system. This document details the following points:"
- **`AUTHAPI/01`** - This API will take iec code data and connect with DGFT API to get data.
  - document says: "API will share details of iec information which exist in DGFT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): iecnumber (required), organization (optional), pan (optional), issueDate (optional)
  - JSON keys seen in the examples (request and response): iecnumber, PAN, Organization name, Issue date

#### `ULIP_DGFT_Integration_Requirement.pdf`  (v6.0 | 30/03/2026 | 13 pages, 582350 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Import/export details from DGFT system to ULIP system. This document details the following points:"
- **`DGFT/01`** - This API will take IEC number and connect with DGFT API to get data.
  - document says: "API will share details of exporter/importer information which exist in DGFT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): iecnumber (required)
  - JSON keys seen in the examples (request and response): iecnumber, errorDescription, exporterType, address2, city, address1, responseTime, iecIssueDate, requestTime, natureOfConcern, entityName, pinCode, iecStatus, state, pan, iecNumber
- **`DGFT/02`** - This API will take ITC(HS) Code and connect with DGFT API to get data.
  - document says: "API will share import policies related to itchs code which exist in DGFT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): itchs (required)
  - JSON keys seen in the examples (request and response): itchs, errorDescription, chapter, productDescriptionImportPolicy, description, main, poliicyCondition, hsCode, notificationNumber, notes, slNo, notificationDate

#### `ULIP_ECHALLAN_Integration_Requirement.pdf`  (v4.0 | 26/03/2026 | 12 pages, 644868 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for E- Challan system information (information about vehicle number available in E-Challan system) from ULIP system. This document details the following points:"
- **`ECHALLAN/01`** - This API will take vehicle number and connect with E-Challan API to get data.
  - document says: "API will share details of vehicle details which exist in E-Challan system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehicleNumb (required)
  - JSON keys seen in the examples (request and response): vehicleNumber, data, Disposed_data, challan_place, sent_to_reg_court, owner_name, receipt_no, challan_date_time, document_impounded, received_amount, sent_to_court_on, remark, fine_imposed, amount_of_fine_imposed, challan_no, dl_no, name_of_violator, sent_to_virtual_court, date_of_proceeding, driver_name, court_address, challan_status, department, state_code, court_name, offence_details, act, name, Pending_data, rto_distric_name, status

#### `ULIP_EVYATRA_Integration_Requirement.pdf`  (v4.0 | 07/04/2026 | 11 pages, 633524 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for EV charging stations across India, via using input parameters such as state and geolocation such as latitude and longitude."
- **`EVYATRA/01`** - This API is designed to retrieve information about electric vehicle (EV) charging stations. It can be used by providing either the state ID or the geolocation (latitude and longitude) of the desired location.
  - document says: "API will share details of EV charging station information that exists in the BEE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): stateId (required), lat (required), long (required)
  - JSON keys seen in the examples (request and response): stateId, lat, long, id, cpo_id, state_id, city_id, discom_id, station_name, address, pincode, lng, createdBy, createdDateGnrl, isActive, isDeleted, lastUpdatedDateTimezoneId, lastUpdatedDateGnrl, updatedBy

#### `ULIP_EWAYBILL_Integration_Requirement.pdf`  (v3.0 | 26/03/2026 | 10 pages, 656659 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for EWAY BILL system information (information about ewbNo available in EWAY Bill system) from ULIP system. This document details the following points:"
- **`EWAYBILL/01`** - This API will take EWB (e-way bill) number and connect with EWAYBILL API to get data.
  - document says: "API will share details of e-way bill information which exist in EWAYBILL system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): ewbNo (required)
  - JSON keys seen in the examples (request and response): ewbNo, fromPincode, hsnCode, ewayBillDate, validUpto, toPincode, VehiclListDetails, vehicleNo, enteredDate, transMode, status, errorCodes

#### `ULIP_FASTAG_Integration_Requirement.pdf`  (v5.0 | 30/03/2026 | 17 pages, 597618 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for transaction details from NETC Fastag (National Electronic Toll Collection) system from ULIP system. This document details the following points:"
- NOTE: NOTE: Data related to VRN will be available for past 72 Hours. Example: the first transaction happens on 1rd Jan (data will be available for 3rd Jan, on 4th Jan no data will be available regarding the previous transaction i.e. 1st Jan)
- NOTE: NOTE: User must enter vehiclenumber or tagid in request body. If user enters both vehiclenumber and tagid in request body, user will get the error response from Fastag API. Users have to enter one of these either vehiclenumber or tagid to get the response.
- **`FASTAG/01`** - This API will take Vehicle registration number / Vehicle Chassis number and connect with FASTAG API to get data.
  - document says: "API will share details of vehicle transaction information which exist in FASTAG system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehiclenumber (required)
  - JSON keys seen in the examples (request and response): vehiclenumber, result, respCode, ts, vehicle, errCode, vehltxnList, totalTagsInMsg, msgNum, totalTagsInresponse, totalMsg, txn, readerReadTime, seqNo, laneDirection, tollPlazaGeocode, tollPlazaName, vehicleType, vehicleRegNo
- **`FASTAG/02`** - This API will take Vehicle registration number / tagid and connect with FASTAG API to get data. We have to enter vehiclenumber or tagid to get the data.
  - document says: "API will share details of vehicle information which exist in FASTAG system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehiclenumber (optional), tagid (optional)
  - JSON keys seen in the examples (request and response): vehiclenumber, tagid, result, successReqCnt, totReqCnt, respCode, ts, vehicle, errCode, vehicledetails, detail, name, value

#### `ULIP_FCI_Integration_Requirement.pdf`  (v1.0 | 15/06/2023 | 9 pages, 616982 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for FCI system information from ULIP system. This document details the following points:"
- **`FCI/01`** - This API will connect with FCI API to get data.
  - document says: "API will share details of FCI vehicle information which exist in FCI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): trips, VehicleRegNo, Latitude, Longitude, ServerlogDateTime, Commodity, TrackingDateTime, IsVerified, MessageInfo, Status, MobileNo, Email, refreshtoken, token, DesignationId

#### `ULIP_FOIS_Integration_Requirement.pdf`  (v8.0 | 19/05/2026 | 15 pages, 634257 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Freight Operations Information System (FOIS) system information (such as tracking and monitor the movement of wagons, locomotives and unit trains) from ULIP system."
- **`FOIS/01`** - This API will take the FNR number and connect with FOIS API to get data. Request Attribute.
  - document says: "API will share details of fnr number which exist in FOIS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): fnrnumber (required)
  - JSON keys seen in the examples (request and response): fnrnumber, newFnr, etaDstn, cmdt, currentStatus, lastRepStts, locoNumb, lastRepLocn, lgtd, fnrNo, lttd, stationFrom, stationTo
- **`FOIS/02`** - This API will take the sttnfrom, sttnto, cmdt, wgontype and connect with FOIS API to get data. Request Attribute.
  - document says: "API will share details of sttnfrom, sttnto, cmdt and wgontype which exist in FOIS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): sttnfrom, sttnto, cmdt, wgontype, stts, evntCode, successFailFlag, frgt, tranloadclss, wgonothrchrg, wgonfrgttaxwrds, tranntr, CCInfo, dist, wgonbascfrgt, transurchrg, cmdtClssTL, trantotlfrgt, wgongsttax, wgonrebtcont, rateWL, surchrg, wgonchblwght, wgonsurcont, tranrebtrmrk, rakeSize, tranrebtamount, wgonothrcont, tranfinlfrgt, routInfo, wgonfrgttax, wgonloadfrgt, PCC, miniRake, totlchblwght, tranrebtchrg, trangsttax, tranothrchrg, tranfullamount, wgonntr, transurchrgdtls, rebtamnt, rebtcode, prcn, desc, wgonrebtprcen, wgonsurchrg, tranfrgttaxwrds, rateTL, tranbascfrgt, tranothrchrgdtls, tranchrg, tranloadfrgt, tranrebtcont, wgonrebtamount, wgontotlfrgt, atlrout, wgonothrrebt, tranothrrebt, wgonfullamount, othrchrg, tranfrgttax, wgonrebtrmrk, minmRake, tranrebtprcen, wgonrebtchrg, ETA, cmdtClssWL, rebtchrg, tranothrcont, tranrebtchrgdtls, transurcont, viaDesc, wgonchrg, wgonfinlfrgt, wgonloadclss
- **`FOIS/04`** - This API will take the lngpwbltno and connect with FOIS API to get data.
  - document says: "API will share details of Parcel tracking based on lngpwbltno which exist in FOIS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): lngpwbltno (required)
  - JSON keys seen in the examples (request and response): lngpwbltno, RR, PWBLTNO, SCALE, BDT, CNEE, CNEEADD, CNOR, FSTN, ITMDET_PRNT, ITMDET, LOADSTNDET, UNLOADSTATUS_DT, LOADTRAIN, UNLOADSTNDET, DESC, UNLOADTRAIN, STATUS_DT, STATUS, STNDET, TOTITMS, LOADSTATUS_DT, CNORADD, TSTN

#### `ULIP_GATISHAKTI_Integration_Requirement.pdf`  (v4.0 | 19/05/2026 | 33 pages, 634020 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Gati Shakti system information (information about nhno and stated available in Gati Shakti system) from ULIP system. This document details the following points:"
- **`GATISHAKTI/01`** - This API will take NH (national highway) number and connect with GATISHAKTI API to get data.
  - document says: "API will share details of national highway road information which exist in GATISHAKTI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): nhno (required)
  - JSON keys seen in the examples (request and response): nhno, data, road_name, gis_length, road_type, lane_statu, state_ut, Result
- **`GATISHAKTI/02`** - This API will take stateid number and connect with GATISHAKTI API to get data.
  - document says: "API will share details of road information which exist in GATISHAKTI system in JSON format on the basis of State Id."
  - request fields (from the field table; long names may be cut by the PDF layout): stateid (required)
  - JSON keys seen in the examples (request and response): stateid, data, infrastr_s, infrastr_a, infrastr_n, type_owner, storage_ca, type_infra, Result
- **`GATISHAKTI/03`** - This API will take stateid number and connect with GATISHAKTI API to get data.
  - document says: "API will share details of industrial park location which exist in GATISHAKTI system in JSON format on the basis of State Id."
  - request fields (from the field table; long names may be cut by the PDF layout): stateid (required)
  - JSON keys seen in the examples (request and response): stateid, data, st_name, dist_name, sub_dist, vname, park_name, land_cat, land_avail, park_type, lat, lon, Result
- **`GATISHAKTI/04`** - This API will take stateid number and connect with GATISHAKTI API to get data.
  - document says: "API will share details of toll plaza NHAI which exist in GATISHAKTI system in JSON format on the basis of State Id."
  - request fields (from the field table; long names may be cut by the PDF layout): stateid (required)
  - JSON keys seen in the examples (request and response): stateid, data, tollplazan, tollplazal, tollplaz_1, nooflanes, nhno_new, nearesthos, tollcollec, project_na, Result
- **`GATISHAKTI/05`** - This API will connect with GATISHAKTI API to get data.
  - document says: "API will share details of national corridors information which exist in GATISHAKTI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): data, gid, name, lane, longitude, latitude, dat, length, Result

#### `ULIP_HPCL_Integration_requirement.pdf`  (v3.0 | 14/04/2026 | 19 pages, 687829 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for HPCL system information (information about petroleum and natural gas stations based on State Code or geographical location (longitude, latitude, and radius) value from ULIP system."
- **`HPCL/01`** - This API is designed to register the user to the HPCL system based on user information. User will provide the user information and once user successfully registers, then they will get the reference number in the response.
  - document says: "API will share details of HPCL API information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): customerN (required), address (required), state (required), email (required), monthlyFu (required), userIP (required), mobileNo (required)
  - JSON keys seen in the examples (request and response): customerName, address, district, state, email, monthlyFuelConsumption, userId, userIP, mobileNo, Success, Status_Code, Internel_Status_Code, Message, Method_Name, Data, ReferenceNo, Status, Reason, Model_State, AES_Secret_Key_Value, AES_Secret_IV_Value
- **`HPCL/02`** - This API is designed to retrieve information about petroleum and natural gas stations. It can be used by providing either the take state Code or the geographical location (longitude, latitude, and radius) of the desired location.
  - document says: "API will share details of HPCL API station information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): referenceNo (required), stateCode (required), longitude (required), latitude (required), radius (required)
  - JSON keys seen in the examples (request and response): referenceNo, stateCode, longitude, latitude, radius, errorMsg, errorCode, Id, MerchantId, MerchantName, Address, Pincode, Longitude, Latitude, RegionName, RegionId, ZonalId, ZonalName, StateId, StateName, DistrictId, DistrictName, ProductNames, ProductDetails, Status, Reason, FuelName, FuelId, FuelPrice, PriceDate

#### `ULIP_ICEGATE_Integration_Requirement.pdf`  (v4.0 | 08/11/2021 | 66 pages, 1278133 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for the ICEGATE (Indian Customs Electronic Data Interchange (EDI) Gateway) system information (e-filing services) from the ULIP system."
- **`ICEGATE/01`** - This API will take VCN number and connect with ICEGATE API to get data.
  - document says: "API will share details of vessel information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): igmNo (required), igmDt (required)
  - JSON keys seen in the examples (request and response): igmNo, igmDt, voyageNo, vesselType, containerNo, expDtOfArrival, portOfArrival, imoCodeOfVessel, vesselCode, totalNoOfLines, masterName
- **`ICEGATE/02`** - This API will take BE number and BE date and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): beNo (required), beDt (?)
  - JSON keys seen in the examples (request and response): beNo, beDt, boeDetails, imoCode, containerNo, unitOfQt, igmDt, natureOfCargo, countryOrig, grossWt, totNoPkg
- **`ICEGATE/03`** - This API will take shipping bill number and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): beNo (required), beDt (?)
  - JSON keys seen in the examples (request and response): beNo, beDt, oocNo, oocDt
- **`ICEGATE/04`** - This API will take shipping bill number and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): siteId (required), imoCode (required), vesselCode (required), arrivalDate (required)
  - JSON keys seen in the examples (request and response): siteId, imoCode, vesselCode, arrivalDate, shippingLineCode, shippingAgentCode, rotationNumber, rotationDt
- **`ICEGATE/05`** - This API will take shipping bill number and connect with ICEGATE API to get data.
  - document says: "API will share information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): sbNo (required), sbDt (?)
  - JSON keys seen in the examples (request and response): sbNo, sbDt, unitOfQt, natureOfCargo, noOfPkgs, portOfDest, grossQt
- **`ICEGATE/06`** - This API will take shipping bill number and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): sbNo (required), sbDt (?)
  - JSON keys seen in the examples (request and response): sbNo, sbDt, leoDt
- **`ICEGATE/07`** - This API will take IGM number and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): igmNo (required), igmDt (required)
  - JSON keys seen in the examples (request and response): igmNo, igmDt, imoCodeOfVessel, vesselCode, voyageNo, portOfDest, portOfShipment, importerName, modeOfTransport, containerDetails, containerNo, totNoPkg
- **`ICEGATE/08`** - This API will take EGM number, EGM date and connect with ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): egmNo (required), egmDt (required)
  - JSON keys seen in the examples (request and response): egmNo, egmDt, sbNo, portOfDest, noOfPckgs, containerNo, sbDetails
- **`ICEGATE/09`** - This API will provide MAWB details when the Location and MAWB details are entered as input
  - document says: "API will share details of cargo information that exists in the ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): mawbNumber (required), custSite (?)
  - JSON keys seen in the examples (request and response): mawbNumber, custSite, errCode, errMsg, grossWeight, flightDate, igmRtn, dateOfIntegration, totalPackage, igmDate, remarks, flightNumber, status
- **`ICEGATE/10`** - This API will take the MAWB number and connect with the ICEGATE API to get data.
  - document says: "API will share details of cargo information that exists in the ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): mawbNumber (required), hawbNumber (?)
  - JSON keys seen in the examples (request and response): mawbNumber, hawbNumber, errCode, errMsg, icdBlStatusResponceDto, subLineNo, voyageNo, mawbDT, portDest, uqc, igmDT, beLoc, containerDtlsResponseDtos, lineNo, igmRTN, contNo, contStatus, arrDT, arrStatus, getewayPort, grossWeight, hawbDT, packageCode, descOfGoods, totalPackage, inwDT, vesselCode, cargoMovement
- **`ICEGATE/11`** - This API will provide Air Export General Manifest & Air Import General Manifest Job Status Details.
  - document says: "API will share details of cargo information that exists in the ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): location (required), flightDt (?), flightNo (?), flag (required)
  - JSON keys seen in the examples (request and response): location, flightDt, flightNo, flag, errCode, errMsg, ackSentTime, flightDate, ackReceivedTime, receivedTime, sentTime, customLocation, flightNumber, status
- **`ICEGATE/12`** - This API will take the shipping bill number and connect with the ICEGATE API to get data.
  - document says: "API will share details of cargo information which exist in ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): location (required), sbNo (?), sbDate (?)
  - JSON keys seen in the examples (request and response): sbNo, sbDate, location, errCode, errMsg, expName, sbType, egmNo, egmDt, iec, leoDt, chaNo
- **`ICEGATE/13`** - This API will provide e-Seal details.
  - document says: "API will share details of cargo information that exists in the ICEGATE system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): esealNumber (required), containerNumber (?)
  - JSON keys seen in the examples (request and response): esealNumber, containerNumber, mawbNumber, hawbNumber, errCode, errMsg, sealDateTime, sbNumber, sbDate, truckNumber, portCode, esealStatus, verificationTime

#### `ULIP_IIMB_Integration_requirement.pdf`  (v3.0 | 21/09/2026 | 25 pages, 707850 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for calculating Carbon Emission factor for different mode of transportation from ULIP system. This document details the following points:"
- NOTE: NOTE: Currently we are calculating carbon emission only for Fully Loaded Vehicle
- NOTE: NOTE: WTT and TTW Emission factor will be based on vehicle type and fuel type from the values given in the above table.
- NOTE: NOTE: WTT and TTW Emission factor will be based on vessel type and vessel size from the values given in the above table.
- **`CARBON/01`** - This API will take Weight, Distance and Trip Count and based on the emission factor and user input data, ULIP System will calculate the total carbon emitted and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): distance (required), weight (required), tripCount (required)
  - JSON keys seen in the examples (request and response): distance, weight, tripCount, Carbon Emission Factor
- **`CARBON/02`** - This API will take Distance, vehicle type , weight, fuel type and Trip Count and based on the emission factor and user input data, ULIP System will calculate the total carbon emitted and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): distance (?), vehicleType (required), fuelType (required), weight (?), made (required)
  - JSON keys seen in the examples (request and response): distance, vehicleType, fuelType, noOfTrips, weight, Carbon Emission Factor
- **`CARBON/03`** - This API will take Weight , Distance and No of Trips and based on the emission factor and user input data ,ULIP System will calculate the total carbon emitted and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): distance (required), weight (required), noOfTrips (required)
  - JSON keys seen in the examples (request and response): distance, weight, noOfTrips, Carbon Emission Factor
- **`CARBON/04`** - This API will take Distance, vessel type , vessel size, weight and No of Trips and based on the emission factor and user input data, ULIP System will calculate the total carbon emitted and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): distance, vesselType, vesselSize, weight, noOfTrips, Carbon Emission Factor

#### `ULIP_INDIA_POST_Integration_Requirement.pdf`  (v1.0 | 06/05/2026 | 24 pages, 630622 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for INDIAPOST system information from ULIP system. This document details the following points:"
- **`INDIAPOST/01`** - This API will take the field below mentioned and connect with INDIAPOST API to get data.
  - document says: "API will share details of Speed Post Tariff details based on above fields which exist in INDIAPOST system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): productCode (required), weight (required), sourcePinCo (required), destinationPi (required), as (?), width (required), height (required), ins (required), pod (required)
  - JSON keys seen in the examples (request and response): productCode, weight, sourcePinCode, destinationPinCode, length, width, height, ins, pod, success, product_code, article_type, chargeable_weight, source_pincode, destination_pincode, is_local, distance_km, base_tariff, vas_charges, cgst, sgst, total_tax, final_amount, currency, is_document, delivery_type, timestamp, vas_details, INSVAL, PODVAL, REGVAL, OTPVAL, ACKVAL, CODVAL
- **`INDIAPOST/02`** - This API will take below and connect with INDIAPOST API to get data.
  - document says: "API will share details of Business Parcel Tariff based on above fields which exist in INDIAPOST system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): productCode (required), weight (required), sourcePinCo (required), destinationPi (required), as (?), width (required), height (required), ins (required)
  - JSON keys seen in the examples (request and response): productCode, weight, sourcePinCode, destinationPinCode, length, width, height, ins, success, product_code, article_type, chargeable_weight, source_pincode, destination_pincode, is_local, distance_km, base_tariff, vas_charges, cod_charges, cgst, sgst, total_tax, final_amount, currency, is_document, delivery_type, timestamp
- **`INDIAPOST/03`** - This API will take below fields and connect with INDIAPOST API to get data.
  - document says: "API will share list of post offices comes under given pin code based on pin code which exist in INDIAPOST system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): pinCode (required), available (?), officeType (required)
  - JSON keys seen in the examples (request and response): pinCode, limit, officeType, status_code, success, skip, returned_records_count, data, pincode, office_name, office_id, office_type_code, state_name, delivery_office_flag, city_name, taluk_name, village_name, is_rolled_out, spds_id, idc_id, idc_name
- **`INDIAPOST/04`** - This API will take bulk tracking ID and connect with INDIAPOST API to get data.
  - document says: "API will share tracking details based on bulk tracking id’s which exist in INDIAPOST system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): bulk (required)
  - JSON keys seen in the examples (request and response): bulk, status_code, success, data, booking_details, article_number, booked_at, booked_at_officeid, bulk_customer_id, booked_on, origin_pincode, destination_pincode, tariff, article_type, delivery_location, delivery_confirmed_on, destination_office_facility_id, tracking_details, del_status

#### `ULIP_IOCL_Integration_Requirement.pdf`  (v3.0 | 14/04/2026 | 19 pages, 695230 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for IOCL system information (information about Indian oil and natural gas stations based on stateCode or geographical location (longitude, latitude, and radius) value from ULIP system"
- **`IOCL/01`** - This API is designed to register the user to the IOCL system based on user information. User will provide the user information and once user successfully register, then they will get the reference number in the response.
  - document says: "API will share details of IOCL API information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): customerN (required), address (required), state (required), email (required), monthlyFu (required), userIP (required), mobileNo (required)
  - JSON keys seen in the examples (request and response): customerName, address, district, state, email, monthlyFuelConsumption, userId, userIP, mobileNo, ReferenceNo, StatusCode, Message
- **`IOCL/02`** - This API is designed to retrieve information about petroleum and natural gas stations. It can be used by providing either the stateCode or geographical location (longitude, latitude, and radius) of the desired location.
  - document says: "API will share details of IOCL API station information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): referenceNo (required), stateCode (required), longitude (required), latitude (required), radius (required)
  - JSON keys seen in the examples (request and response): referenceNo, stateCode, longitude, latitude, radius, stateId, errorMsg, errorCode, CUSTOMER_CODE, CUSTOMER_NAME, ADDRESS, PIN_CODE, LONGITUDE, LATITUDE, STATE_CODE, STATE_NAME, DISTRICT_CODE, DISTRICT_NAME, PRODUCT_NAMES, FACILITIES, PRODUCT_DETAILS, EFFECTIVE_DATE, PRODUCT_NAME, PRICE

#### `ULIP_IPORTMAN_Integration_Requirement.pdf`  (v2.0 | 01/10/2024 | 21 pages, 1245635 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Vessel Import export information using Port Code, VCN number, be number, be date, Shipping bill number, shipping bill date from ULIP system. This document details the following points:"
- **`IPORTMAN/01`** - This API will take below details and connect with IPORTMAN API to get data.
  - document says: "API will share information which exist in IPORTMAN system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): portCode (required), vcnNo (required)
  - JSON keys seen in the examples (request and response): portCode, vcnNo, imo_number, shipping_line_code, last_port_of_call_name, eta, etd, application_type, port_of_arrival_name, vessel_type, shipping_agent_code, vessel_name, vcn_no
- **`IPORTMAN/02`** - This API will take below details and connect with IPORTMAN API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): portCode (required), beNo (required), beDate (required)
  - JSON keys seen in the examples (request and response): portCode, beNo, beDate, igm_no, igm_date, line_no, sub_line_no, bl_no, be_no, be_date, importer_name, importer_address, cha_code, nature_of_cargo, cargo_type, goods_description, marks_no, no_of_packages_qty, type_of_packages, unit_of_measurement, country_of_origin, out_of_charge_no, delivery_order_no, do_date, mode_of_transport, survey_date, surveyor_code, vehicle_info, out_of_charge_date
- **`IPORTMAN/03`** - This API will take below details and connect with IPORTMAN API to get data. .
  - document says: "API will share information which exist in IPORTMAN system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): portCode (required), shippingBillNo (required), shippingBillDat (required)
  - JSON keys seen in the examples (request and response): portCode, shippingBillNo, shippingBillDate, egm_no, egm_date, shipping_bill_no, shipping_bill_date, nature_of_cargo, cargo_type, exporter_name, port_where_sb_filed, port_of_origin, port_of_destination_code, vehicle_info, rotation_no, leo_date, rotation_date, vcn_no, allow_for_shipment_date, port_of_loading

#### `ULIP_IWAI_Integration_Requirement.pdf`  (v5.0 | 08/05/2026 | 70 pages, 975649 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for transaction details from IWAI (Inland Waterways Authority of India) system from ULIP system. This document details the following points:"
- **`IWAI/01`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): status, data, NAME, VALUE1, VALUE2, MNAME, YNAME, total_records, previous_page, next_page
- **`IWAI/02`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): status, data, text, value, nw, CurrentFyear, PreviousFyear, total_records, previous_page, next_page
- **`IWAI/03`** - This API will take YEAR1, YEAR2, NWTYPE and TERMINAL to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): year1 (required), year2 (required), nwtype (optional), terminal (optional)
  - JSON keys seen in the examples (request and response): year1, year2, nwtype, terminal, status, data, s, Month, Year1, Year2, total_records, previous_page, next_page
- **`IWAI/04`** - This API will take FYEAR to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): fYear (required)
  - JSON keys seen in the examples (request and response): fYear, status, data, nwtype_code, traffic, month, fyear, total_records, previous_page, next_page
- **`IWAI/05`** - This API will take YEAR1 and YEAR2 to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format. 12. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): year1 (required), year2 (required)
  - JSON keys seen in the examples (request and response): year1, year2, status, data, total_records, previous_page, next_page, NW, Year1, month, toataly1, totaly2
- **`IWAI/06`** - This API will take YEAR1 and YEAR2 to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format. 16. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): year1 (required), year2 (required)
  - JSON keys seen in the examples (request and response): year1, year2, status, data, total_records, previous_page, next_page, nw, Year1, Year2, month, toataly1, totaly2
- **`IWAI/07`** - This API will take FYEAR to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format. 20. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): fYear (required)
  - JSON keys seen in the examples (request and response): fYear, status, data, total_records, previous_page, next_page, value, text, nw
- **`IWAI/08`** - This API will take YEAR1, YEAR2, NWTYPE and TYPE to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format. 24. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): year1 (required), year2 (required), nwtype (optional), type (optional)
  - JSON keys seen in the examples (request and response): year1, year2, nwtype, type, status, data, total_records, previous_page, next_page, teminal, month
- **`IWAI/09`** - This API will take NWTYPE and HISTORICAL to connect with IWAI API to get data.
  - document says: "API will share details of cargo information which exist in IWAI system in JSON format. 28. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): nwtype (optional), historical (required)
  - JSON keys seen in the examples (request and response): nwtype, historical, status, data, Seq, Fyear, Traffic, total_records, previous_page, next_page
- **`IWAI/10`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format. 12. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): _id, name, stretches, displayName, utmZone, __v
- **`IWAI/11`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): id, nationalWaterway, stretch, updatedAt, fromDate, toDate
- **`IWAI/12`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): _id, nw, structure, location, verticalClearance, latitude , longitude
- **`IWAI/13`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): NA (?)
  - JSON keys seen in the examples (request and response): _id, terminalJetty, nw, office, district, state, chainage, latitude, longitude, stretch, stretchOrigin, stretchDestination, stretchOriginChainage, stretchDestinationChainage, stretchOriginLatitude, stretchOriginLongitude, stretchDestinationLatitude, stretchDestinationLogitude, createdAt, waterway
- **`IWAI/14`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format. 11. ULIP system will provide the data in JSON Object format in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): surveyId (required)
  - JSON keys seen in the examples (request and response): surveyId, mime, data, filename, eTag
- **`IWAI/15`** - This API will connect with IWAI API to get data.
  - document says: "API will share details of national waterways information which exist in IWAI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): surveyId, mime, data, filename, eTag

#### `ULIP_JIOBP_Integration_Document.pdf`  (v1.0 | 31/08/2026 | 53 pages, 531804 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for JIOBP system information (information about oil and natural gas stations based on State Code or geographical location (longitude, latitude, and radius) value from ULIP system"
- **`JIOBP/01`** - This API is designed to retrieve information about petroleum and natural gas stations. It can be used by providing either the take State Code, state name or the geographical
  - document says: "API will share details of JIOBP fuel station information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): stateCode (required), stateName (required), longitude (required), latitude (required), radius (required)
  - JSON keys seen in the examples (request and response): stateCode, stateName, longitude, latitude, radius, retailOutletCode, roId, roName, roStatus, address, territory, region, stateOffice, salesArea, salesDistrictCode, city, postalCode, msFlag, hsdFlag, cngFlag, cbgFlag

#### `ULIP_JNPT_Integration_Requirement.pdf`  (v5.0 | 20/05/2026 | 13 pages, 529228 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for JNPT system information (information about vessel and cargo available in JNPT system) from ULIP system. This document details the following points:"
- **`JNPT/01`** - This API takes VCN number and connects with JNPT API to get data.
  - document says: "API will share details of vessel information which exist in JNPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcnNo (required)
  - JSON keys seen in the examples (request and response): vcnNo, Application Type, IMO Numner, Shipping Line Code, ShippingAgentCode, Last Port of Call Name., Vessel Name, ATA, ATD, ETA, VCN No, ETD, Port Of Arrival Name, Vessel Type
- **`JNPT/02`** - This API will take VCN number, BE number and shipping bill number and connect with JNPT API to get data.
  - document says: "API will share details of cargo information which exist in JNPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): beNo (required)
  - JSON keys seen in the examples (request and response): beNo, Marks No, IGM Date, Out of Charge Date, Mode of Transport, CHA Code, IGM NO, Out of Charge No, Survey Date, DO Date, Goods Description, Importer Address, Nature of Cargo, Type of Packages, Vehicle Info, Vehicle Number, Truck Entry Permit No, Truck Entry Time, Truck Exit Time, vehicleNum, Unit of Measurement, Be No, Line No, Delivery Oder No, BL No, Be Date, Importer Name, Surveyor Code, No of Packages Qty, Sub Line No, Cargo Type, Country of Origin
- **`JNPT/03`** - This API will take VCN number, BE number and shipping bill number and connect with JNPT API to get data.
  - document says: "API will share details of cargo information which exist in JNPT system in JSON format. 14. JNPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): sbillNo (required)
  - JSON keys seen in the examples (request and response): sbillNo, Leo Date, Nature of Cargo, Vehicle Info, Vcn No, Port of Loading, Exporter Name, Port of Destination Code, Port of Origin, Rotation Date, Shipping Bill No, Port Where SB Filed, Allow for Shipment Date, Shipping Date, EGM Date, EGM No, Cargo Type, Rotation No

#### `ULIP_KPL_Integration_Requirement.pdf`  (v2.0 | 01/10/2024 | 17 pages, 1256852 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Vessel Import export information using VCN number, be number, be date, Shipping bill number, shipping bill date from ULIP system. This document details the following points:"
- **`KPL/01`** - This API will take below details and connect with KPL API to get data.
  - document says: "API will share information which exist in KPL system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcn_no (required)
  - JSON keys seen in the examples (request and response): vcn_no
- **`KPL/02`** - This API will take below details and connect with KPL API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): be_no (required), be_date (required)
  - JSON keys seen in the examples (request and response): be_no, be_date
- **`KPL/03`** - This API will take below details and connect with KPL API to get data..
  - document says: "API will share information which exist in KPL system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): shipping_bill_n (required), shipping_bill_d (required)
  - JSON keys seen in the examples (request and response): shipping_bill_no, shipping_bill_date

#### `ULIP_LDB_Integration_Requirement.pdf`  (v9.0 | 29/10/2026 | 324 pages, 2025851 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for LDB system from ULIP system. This document details the following points:"
- NOTE: Note: CFSICD/01 and CFSICD/02 APIs are exclusively for CFS and ICD owners only.
- **`LDB/01`** - This API will take container number and connect with LDB API to get data.
  - document says: "API will share details of container tracking information which exist in LDB system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): containerNu (required)
  - JSON keys seen in the examples (request and response): containerNumber, text, eximContainerTrail, cntrDetail, cntrno, refflg, cntrsize, isocode, containertype, dpd_dpe, c_import, dpd, destination, c_export, last_event, serialno, eventname, currentlocation, division, timestamptimezone, timezoneabvr, latitude, longitude, containernumber, timeinms, transportmode, type, isempty, res_Message, trackLog, vessel_ata, vessel_atd, vessel_eta, eventid, infotime, orgname, timetimestamp, vesselname, vesselimo, cntrcycleid, shippingline, vessel_etd, vessel_gate_cutoff, domesticContainerTrail
- **`CFSICD/01`** - This API will take “port Code, destination Code, from and to” and connect with LDB API to get data.
  - document says: "API will share details of “port code, destination code, from and to” information which exist in LDB system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): portCode (required), destinationC (required), from (required), to (required)
  - JSON keys seen in the examples (request and response): portCode, destinationCode, from, to, text, objectType, object, containerNo, containerSize, category, entryTime, entryMode, exitMode, exitTime, isRefrigerated, wagonNo, loadingTime, destination, vesselName, isoCode, isEmpty, containerType, date, description
- **`CFSICD/02`** - This API will take “orgCode, startDate, endDate” and connect with LDB API to get data.
  - document says: "API will share details of “orgCode, startDate, endDate” information which exist in LDB system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): orgCode (required), startDate (required), endDate (required)
  - JSON keys seen in the examples (request and response): orgCode, startDate, endDate, status, data, orgName, type, eventDetails, cntrNo, eventName, eventTime

#### `ULIP_MBPT_Integration_Requirement.pdf`  (v1.0 | 04/08/2021 | 16 pages, 518678 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for MBPT system information (information about vessel and cargo available in MBPT system) from ULIP system. This document details the following points:"
- **`MBPT/01`** - This API will take VCN number and connect with MBPT API to get data.
  - document says: "API will share details of vessel information which exist in MBPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcnNo (required)
  - JSON keys seen in the examples (request and response): vcnNo, status, Error, VoyageDetails, IMO_NUMBER, APPLICATION_TYPE, SHIPPING_AGENT_CODE, ATA, ATD, PORT_OF_ARRIVAL_NAME, VESSEL_TYPE, ETA, ETD, VIA_NO, LAST_PORT_OF_CALL_NAME, VESSEL_NAME, SHIPPING_LINE_CODE
- **`MBPT/02`** - This API will take import gate details and connect with MBPT API to get data.
  - document says: "API will share details of cargo information which exist in MBPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): igmNo (required), igmDate (required), itemNo (required)
  - JSON keys seen in the examples (request and response): igmNo, igmDate, itemNo, status, IgmGPDtls, bl_no, no_of_packages_qty, goods_description, importer_name, delivery_order_no, crg_type, be_date, out_of_charge_date, unit_of_measurement, Item_no, type_of_packages, nature_of_cargo, surveyor_code, vehicle_info, TRUCK_ENTRY_PERMIT_NO, VEHICLE_NUMBER, TRUCK_EXIT_TIME, TRUCK_ENTRY_TIME, do_date, marks_no, line_no, importer_address, country_of_origin, be_no, sub_line_no, igm_date, survey_date, igm_no, cha_code
- **`MBPT/03`** - This API will take shipping bill number and shipping bill date and connect with MBPT API to get data.
  - document says: "API will share details of cargo information which exist in MBPT system in JSON format. 14. MBPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): shppingBillN (required), shippingBill (required)
  - JSON keys seen in the examples (request and response): shippingBillNo, shippingBillDate, status, ExpGPDtls, egm_date, egm_no, exporter_name, port_where_sb_filed, importer_address, goods_description, port_of_loading, cargo_type, rotation_date, importer_name, allow_for_shipment_date, leo_date, rotation_no, shipping_bill_date, vehicle_info , TRUCK_ENTRY_PERMIT_NO, VEHICLE_NUMBER, TRUCK_EXIT_TIME, TRUCK_ENTRY_TIME, cha_code, port_of_origin, shipping_bill_no, vcn_no, nature_of_cargo, port_of_destination_code

#### `ULIP_MCA_Integration_Requirement.pdf`  (v1.0 | 24/05/2022 | 17 pages, 508483 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for transaction details from MCA (Ministry of Corporate Affairs) system from ULIP system. This document details the following points:"
- **`MCA/03`** - This API will take Corporate Identification Number and connect with MCA API to get data.
  - document says: "API will share details of company transaction information which exist in MCA system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): cin, CIN, data, companyName, incorporationDate, companyStatus, addressType, addressLine1, addressLine2, area, city, district, pincode, state, country, emailAddress, contactNumber, financialYear, financialRange, isAuditStatusApplicable, auditStatus, type, rocname, profitLoss, turnover
- **`MCA/04`** - This API will take Corporate Identification Number and connect with MCA API to get data.
  - document says: "API will share details of directors’ details of the company which exist in MCA system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): cin, CIN, data, companyName, firstName, middleName, lastName, fatherFirstName, fatherMidName, fatherLastName, associationStatus, din, dob, dinstatus
- **`MCA/05`** - This API will take Director Identification Number and connect with MCA API to get data.
  - document says: "API will share details of directors’ details of the company which exist in MCA system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): DIN (required)
  - JSON keys seen in the examples (request and response): DIN, data, firstName, middleName, lastName, fatherFirstName, fatherMiddleName, fatherLastName, dob, dinstatus

#### `ULIP_MOPNG_Integration_requirement.pdf`  (v1.0 | 17/09/2024 | 18 pages, 971814 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for MOPNG system information (information about petrol pumps and natural gas stations on the basis stcode or latitude, longitude and radius) from ULIP system"
- **`MOPNG/01`** - (no description line captured)
  - document says: "API will share details of MOPNG API station information that exists in the system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): stcode (required), latitude (required), radius (required)
  - JSON keys seen in the examples (request and response): stcode, latitude, longitude, radius, diesel, lcng, gid, villcode, dtcode, source, type, geom, null, value, sdtcode_lg, sdtcode, ro_name, auto_lpg, modified, dtcode_lg, state, dname, cng, entity_nam, creation, product, thumbnail, address, lng, agency, vilnam_soi, address2, stcode_lg, ro_id, sr_no, cbg, tname, ev, vname, active_clo, petrol, sname, sublayer_n, category, entity, layer_n

#### `ULIP_MPT_Integration_Requirement.pdf`  (v3.0 | 20/05/2026 | 16 pages, 555117 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for MPT system information (information about vessel and cargo available in MPT system) from ULIP system. This document details the following points:"
- **`MPT/01`** - This API will take VCN number and connect with MPT API to get data.
  - document says: "API will share details of vessel information which exist in MPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcnNo (required)
  - JSON keys seen in the examples (request and response): vcnNo, IMO_NUMBER, APPLICATION_TYPE, VCN_NO, SHIPPING_AGENT_CODE, ATA, ATD, PORT_OF_ARRIVAL_NAME, VESSEL_TYPE, ETA, ETD, LAST_PORT_OF_CALL_NAME, VESSEL_NAME, SHIPPING_LINE_CODE
- **`MPT/02`** - This API will take BE number and connect with MPT API to get data.
  - document says: "API will share details of cargo information which exist in MPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): beNo (required)
  - JSON keys seen in the examples (request and response): beNo, DELIVERY_ORDER_NO, IMPORTER_NAME, IGM_NO, BL_NO, SURVEY_DATE, IMPORTER_ADDRESS, SUB_LINE_NO, SURVEYOR_CODE, BE_DATE, MARKS_NO, VEHICLE_INFO, CHA_CODE, COUNTRY_OF_ORIGIN, IGM_DATE, DO_DATE, TYPE_OF_PACKAGES, CARGO_TYPE, NO_OF_PACKAGES_QTY, UNIT_OF_MEASUREMENT, LINE_NO, GOODS_DESCRIPTION, MODE_OF_TRANSPORT, OUT_OF_CHARGE_NO, NATURE_OF_CARGO, OUT_OF_CHARGE_DATE, BE_NO, TRUCK_ENTRY_PERMINT_NO, VEHICLE_NUMBER, TRUCK_EXIT_TIME, TRUCK_ENTRY_TIME
- **`MPT/03`** - This API will take shipping bill number and connect with MPT API to get data.
  - document says: "API will share details of cargo information which exist in MPT system in JSON format. 14. MPT Integration will add JSON in response key in response body. 15. ULIP system will provide the data in JSON Object format in res"
  - request fields (from the field table; long names may be cut by the PDF layout): shppingBillN (required)
  - JSON keys seen in the examples (request and response): shippingBillNo, SHIPPING_BILL_DATE, VEHICLE_INFO, EXPORTER_NAME, ROTATION_NO, LEO_DATE, EGM_DATE, ROTATION_DATE, VCN_NO, ALLOW_FOR_SHIPMENT_DATE, PORT_OF_ORIGIN, PORT_WHERE_SB_FILED, CARGO_TYPE, PORT_OF_DESTINATION_CODE, PORT_OF_LOADING, EGM_NO, SHIPPING_BILL_NO, NATURE_OF_CARGO

#### `ULIP_NMPT_Integration_Requirement.pdf`  (v3.0 | 08/11/2021 | 18 pages, 543733 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for NMPT system information (information about vessels and cargo available in NMPT system) from ULIP system. This document details the following points:"
- **`NMPT/01`** - This API will take VCN number and connect with NMPT API to get data.
  - document says: "API will share details of vessel information which exist in NMPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcn_no (required)
  - JSON keys seen in the examples (request and response): vcn_no, status, Error, imo_number, vessel_name, shipping_line_code, shipping_agent_code, application_type, eta, etd, ata, atd, port_of_arrival_name, last_port_of_call_name, vessel_type
- **`NMPT/02`** - This API will take import gate details and connect with NMPT API to get data.
  - document says: "API will share details of cargo information which exist in NMPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): be_no (required)
  - JSON keys seen in the examples (request and response): be_no, status, igm_no, igm_date, line_no, sub_line_no, bl_no, be_date, importer_name, importer_address, cha_code, nature_of_cargo, cargo_type, goods_description, marks_no, no_of_packages_qty, type_of_packages, unit_of_measurement, country_of_origin, out_of_charge_no, out_of_charge_date, delivery_order_no, do_date, mode_of_transport, survey_date, surveyor_code, vehicle_info
- **`NMPT/03`** - This API will take VCN Number and connect with NMPT API to get data.
  - document says: "API will share details of cargo information which exist in NMPT system in JSON format. 14. NMPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): vcn_no (required)
  - JSON keys seen in the examples (request and response): vcn_no, status, imo_number, vessel_name, shipping_line_code, shipping_agent_code, application_type, eta, etd, ata, atd, port_of_arrival_name, last_port_of_call_name, vessel_type
- **`NMPT/04`** - This API will take import gate details and connect with NMPT API to get data.
  - document says: "API will share details of cargo information which exist in NMPT system in JSON format. 19. NMPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): be_no (required)
  - JSON keys seen in the examples (request and response): be_no, status, igm_no, igm_date, line_no, sub_line_no, bl_no, be_date, importer_name, importer_address, cha_code, nature_of_cargo, cargo_type, goods_description, marks_no, no_of_packages_qty, type_of_packages, unit_of_measurement, country_of_origin, out_of_charge_no, out_of_charge_date, delivery_order_no, do_date, mode_of_transport, survey_date, surveyor_code, vehicle_info, truck_entry_permit_no, vehicle_number, truck_exit_time, truck_entry_time
- **`NMPT/05`** - This API will take export gate details and connect with NMPT API to get data.
  - document says: "API will share details of cargo information which exist in NMPT system in JSON format. 24. NMPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): (none found in table)
  - JSON keys seen in the examples (request and response): shipping_bill_no, status

#### `ULIP_No_Entry_Integration_Requirement.pdf`  (v2.0 | 18/05/2026 | 9 pages, 454044 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for getting no entry data based on state code from ULIP system. This document details the following points:"
- **`NOENTRY/01`** - This API will take stateCode and based on the user input data, ULIP System will find the no entry data for the state code and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): stateCode (required)
  - JSON keys seen in the examples (request and response): stateCode, noEntryTime, districtCode, districtName, stateName, areaName

#### `ULIP_PCS_Integration_Requirement.pdf`  (v4.0 | 26/03/2026 | 46 pages, 848046 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for Vessel Import export information using VCN number, boe number, Shipping bill number from ULIP system. This document details the following points:"
- **`PCS/01`** - This API will take below details and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): interfaceName (required), igmNumber (required)
  - JSON keys seen in the examples (request and response): interfaceName, igmNumber, custom_house_code, igm_no, igm_date, voyage_no, shipping_line_code, shipping_agent_code, port_of_arrival, expected_date_and_time_of_arrival, terminal_operator_code, cargo_imo_code, line_no, sub_line_no, bill_no, bill_date, port_of_loading, port_of_destination, nature_of_cargo, port_of_discharge, grossWeight, number_of_packages, goods_description, mode_of_transport, container_no, line_number, sub_line_number, container_seal_no, total_no_of_packages, container_weight, iso_code, responseMsg
- **`PCS/02`** - This API will take below details and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): interfaceName (required), sbNumber (required)
  - JSON keys seen in the examples (request and response): interfaceName, sbNumber, sbNo, sbDate, natureOfCargo, grossQuantity, unitOfQuantity, totalNoOfPackages, portOfDestination, portOfOrigin, responseMsg, chaCode
- **`PCS/03`** - This API will take the details below and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): interfaceName (required), sbNumber (required)
  - JSON keys seen in the examples (request and response): interfaceName, sbNumber, sbDate, rotationNo, rotationDate, leoDate, natureOfCargo, responseMsg
- **`PCS/04`** - This API will take below details and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): interfaceName (required), boeNumber (required)
  - JSON keys seen in the examples (request and response): interfaceName, boeNumber, customHouseCode, igmDate, lineNo, sublineNo, billOfEntryNo, billOfEntryDate, chaCode, natureOfCargo, grossWeight, unitOfQuantity, numberOfPackages, countryOfOrigin, line_number, sub_line_number, container_no, items_IgmNo, items_IgmDate, items_line_number, items_sub_line_number, items_BillOfEntryNo, items_BillOfEntryDate, responseMsg, igmNo
- **`PCS/05`** - This API will take the details below and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): interfaceName (required), boeNumber (required)
  - JSON keys seen in the examples (request and response): interfaceName, boeNumber, customHouseCode, igmNo, igmDate, lineNo, subLineNo, billOfEntryNo, billOfEntryDate, chaCode, natureOfCargo, unitOfQuantity, numberOfPackages, countryOfOrigin, responseMsg, out_of_charge_date, out_of_charge_no, line_number, sub_line_number, container_no, items_CustomHouseCode, items_IgmNo, items_IgmDate, items_LineNumber, items_SubLineNo, items_BillOfEntryNo, items_BillOfEntryDate
- **`PCS/06`** - This API will take below details and connect with PCS API to get data.
  - document says: "API will share information which exist in PCS system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): MSG_NAME (required), MSG_IDENTIFI (required)
  - JSON keys seen in the examples (request and response): MSG_IDENTIFIER, MSG_NAME, Remarks, map, VesselProfile, DocumentSummary, IssuedDateTime, DocumentDetails, VesselProfileDetails, SatcomID, VesselType, HullInsurCompanyValidity, PropulsionType, ISPSCompliance, ClassificationSociety, BowtoMainfold, MaxDraft, NRT, NoOfHatchesorTanks, CAPCertificate, VesselBuildingPlace, AgencyCode, VesselOwner, EngineType, HullInsurCompanyName, LBP, DateOfApproval, LOA, DWT, Propellers, VesselHeight, NoOfBays, VesselName, MTMV, ApprovedBy, ShipRegCertNumber, InsuranceDetails, Insurance, RecordType, PIInsuranceValidity, PIClubName, RecordNumber, PIClubLocalName, SafetyMgmtCertValidityDate, VesselGearsDetails, VesselGear, BulbousBow, MaxManeuveringSpeed, NoOfEngines, GRT, SatelliteID, VesselFlag, PermanentValidity, Beam, CallSign, IMONumber, SBT, VesselEmailID, CarrierAgencyFunctionCode, HatchCoverType, PortOfApproval, VesselDeliveryDate, BowThruster, SafetyMgmtCertNumber, DateOfKeelLaying, RegPort, ContLoadingNDischargeOder, COARRIHeader, VCN, VesselAgentCode, IGMDate, NoOfContainer, TOCode, IGMNumber, COARRIDetails, COARRIItem, EquipmentStatusCode, CACode, ICDIndicator, ContISOCode, ContainerNumber, CLandDateTime, ContainerDamageIndicator, ContClasssificationCode, BerthingDateTime, CustomsContSealNumber, IGMLineNumber, SBNo, ContLineCode, SBDate, ShipperContainerSealNumber, SealStatus, VesselCallNumber, VoyageDetails, Portcode, AllotmentDate, EDTA, SACode, LineCode, VoyageNumber, EDTD, ServiceName, DockORTOCode, VesselMovement, VesselMovementDetai

#### `ULIP_PESO_Integration_Requirement.pdf`  (v1.0 | 03/02/2026 | 9 pages, 455104 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for PESO system information from ULIP system. This document details the following points:"
- **`PESO/01`** - This API will take Vehicle Registration Number and connect with PESO API to get data.
  - document says: "API will share details of CNG certificate details of vehicles based on Vehicle Registration Number which exist in PESO system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): Vehicle (required)
  - JSON keys seen in the examples (request and response): VehicleRegistrationNumber, ErrorMsg, Cylinder Manufacturing Date, Cylinder Make, Cylinder capacity in water litre, Number of cylinders, Hydro Test Date, Hydro Test Due Date, Test Result, Cylinder Age valid till Date, Testing Company Name, Certificate No, Vehicle Registration Number

#### `ULIP_SARATHI_AUTH_Integration_Requirement.pdf`  (v2.0 | 30/09/2024 | 11 pages, 986665 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for authenticating Sarathi Response data with respect to driving license number and dob which we have received from sarathi system. This document details the following points:"
- NOTE: Note: Driver name should be verified by bioFullName field in SARATHI API response. { "responseStatus": "SUCCESS",
- NOTE: Note: Driver name should be verified by bioFullName field in SARATHI API response.
- NOTE: Note: PERMIT should be verified by covabbrv field in SARATHI API response.
- (my parser found no API section heading in this document; see the hand-written notes)

#### `ULIP_SARATHI_Integration_Requirement.pdf`  (v5.0 | 11/06/2026 | 14 pages, 530557 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for driving license information from ULIP system. This document details the following points:"
- **`SARATHI/01`** - This API will take driving license number and connect with SARATHI API to get data.
  - document says: "API will share details of driving license information which exist in SARATHI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): dlnumber (required), dob (?)
  - JSON keys seen in the examples (request and response): dlnumber, dob, dldetobj, transReqObj, dlTest, dlEndorsementObj, objections, psvBadgeissued, dbLoc, dlHzHillObj, errorcd, dlCovHistObj, dlcovs, bioObj, idIdpIssuedpPojo, dlobj, erormsg, bioImgObj, dlHistObj
- **`SARATHI/02`** - This API will take driving license number and connect with SARATHI API to get data.
  - document says: "API will share details of driving license information which exist in SARATHI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): dlnumber (required)
  - JSON keys seen in the examples (request and response): dlnumber, errormessage, errorcode, DLinformation, Classofcovs, CovDiscription, CovCode, NonTransportValidityTodate, TransportValidityTodate, DL_Holder_FullName, DL_status

#### `ULIP_TGSARATHI_Integration_Requirement.pdf`  (v2.0 | 30/03/2026 | 10 pages, 604160 bytes)
- **`TGSARATHI/01`** - This API will take the driver's license number and connect with the TGSARATHI API to get data.
  - document says: "API will share details of driver's license information that exists in the TGSARATHI system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): dlnumber (required)
  - JSON keys seen in the examples (request and response): dlnumber

#### `ULIP_TGVAHAN_Integration_Requirement.pdf`  (v2.0 | 30/03/2026 | 10 pages, 606453 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for TGVAHAN system information from the ULIP system. This document details the following points:"
- **`TGVAHAN/01`** - This API will take the vehicle number and connect with the TGVAHAN API to get data.
  - document says: "API will share details of the vehicle registration information that exists in the TGVAHAN system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehiclenumber (required)
  - JSON keys seen in the examples (request and response): vehiclenumber

#### `ULIP_Toll_Charges_Integration_Requirement.pdf`  (v4.0 | 18/05/2026 | 40 pages, 990993 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for getting toll plaza rate based on toll code or toll name or state name from ULIP system. This document details the following points:"
- NOTE: Note: users can either tollCode ,tollName or stateName ,i.e. users can send only one parameter at a time to the ulip system.
- **`TOLL/01`** - This API will take tollCode, tollName , stateName and based on the user input data, ULIP System will find the toll rate for the particular toll and send back the response to the user.
  - request fields (from the field table; long names may be cut by the PDF layout): tollCode (optional), tollName (optional), stateName (optional)
  - JSON keys seen in the examples (request and response): tollCode, tollName, stateName, lcvRateMulti, hcmEmeMonthly, latitude, multiAxlerateMulti, sevenOrMoreExelSingle, fourToSixExelCommReg, sevenOrMoreExelReturn, dtEffectiveRates, fourToSixExelReturn, lcvRateSingle, hcmEmeSingle, lcvRateMth, carRateMth, piu, longitude, lcvRateCommReg, busRateMth, fourToSixExelMonthly, carRateCommReg, fourToSixExelSingle, hcmEmeReturn, carRateMulti, busRateCommReg, busRateSingle, hcmEmeCommReg, multiAxlerateSingle, sevenOrMoreExelMonthly, dtRateRevision, multiAxlerateCommReg, multiAxlerateMth, sevenOrMoreExelCommReg, busRateMulti, ro, carRateSingle

#### `ULIP_UDYAM_Integration_Document.pdf`  (v1.0 | 28/07/2026 | 10 pages, 475141 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for UDYAM system information from ULIP system. This document details the following points:"
- **`UDYAM/01`** - This API will take UdyamNo and connect with UDYAM API to get data.
  - document says: "API will share details different udyam numbers which exist in UDYAM system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): UdyamNo (required)
  - JSON keys seen in the examples (request and response): UdyamNo, id, params, text, EnterpriseDetails, ApplicationId, OwnerName, EnterpriseName, OrganisationType, SocialCategory, Gender, PH, FlatNo, BuildingName, RoadStreetLane, VillageTown, BlockName, CityName, LG_ST_Code, State, LG_DT_Code, DISTRICT_NAME, PINCode, EmailId, MajorActivity, IncorporationDate, WhetherProdCommenced, CommmenceDate, MaleEmp, FemaleEmp, OthersEmp, RegistrationDate, EType, CL_Year, CL_Date, EnterpriseTypee, PlantLocation, UnitIdNo, UnitName, UAM_No, PlantIdNo, PFlat, PBuilding, PRoadStreetLane, PVillageTown, PBlock, PCity, PPin, Activities, NIC2DigitId, NIC4DigitId, NIC5DigitId, Activity

#### `ULIP_VAHAN_AUTH_Integration_Requirement.pdf`  (v1.0 | 12/09/2023 | 11 pages, 1165492 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for vehicle information from ULIP system and check the given data is valid or not. This document details the following points:"
- **`AUTHAPI/02`** - This API will take vehicle number and connect with VAHAN API to get data.
  - document says: "API will share details of vehicle which exist in VAHAN system in xml format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehiclenumber (required), chasisnumber (?), enginenumber (?), ownername (?)
  - JSON keys seen in the examples (request and response): vehiclenumber, ownername, chasisnumber, enginenumber, errorDescription

#### `ULIP_VAHAN_Integration_Requirement.pdf`  (v7.0 | 15/10/2026 | 14 pages, 574111 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for vehicle information from ULIP system."
- **`VAHAN/04`** - This API will take vehicle number and connect with VAHAN API to get goods vehicle data.
  - document says: "API will share details of goods vehicles based on vehiclenumber exist in VAHAN system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vehiclenumber (required)
  - JSON keys seen in the examples (request and response): vehiclenumber, id, params, text, rcInsurancePolicyNo, rcFinancer, rcStatus, rcUnldWt, rcManuMonthYr, rcSeatCap, rcInsuranceUpto, rcInsuranceComp, rcSaleAmt, rcPresentAddress, rcBodyTypeDesc, rcTaxUpto, rcPurchaseDt, rcFuelDesc, rcRegisteredAt, rcPermanentAddress, rcPuccUpto, rcMakerDesc, rcRegnDt, rcColor, rcMakerModel, rcVhClassDesc, rcVhType, rcFitUpto, rcNoCyl, rcRegnNo, rcWheelbase
- **`VAHAN/05`** - This API will take engine number and chassis number and connect with VAHAN API to get data.
  - document says: "API will share details of vehicles based on engine number and chassis number exist in VAHAN system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): chasisnumber (required), enginenumber (required)
  - JSON keys seen in the examples (request and response): chasisnumber, enginenumber, id, params, text, rcInsurancePolicyNo, rcFinancer, rcStatus, rcUnldWt, rcManuMonthYr, rcSeatCap, rcInsuranceUpto, rcInsuranceComp, rcSaleAmt, rcPresentAddress, rcBodyTypeDesc, rcTaxUpto, rcPurchaseDt, rcFuelDesc, rcRegisteredAt, rcPermanentAddress, rcPuccUpto, rcMakerDesc, rcRegnDt, rcColor, rcMakerModel, rcVhClassDesc, rcVhType, rcFitUpto, rcNoCyl, rcRegnNo, rcWheelbase

#### `ULIP_VOCPT_Integration_Requirement.pdf`  (v3.0 | 20/05/2026 | 20 pages, 557595 bytes)
- Purpose line in the document: "The purpose of this document is to define and provide details for accessing API for VOCPT system information (information about vessel and cargo available in VOCPT system) from ULIP system. This document details the following points:"
- **`VOCPT/01`** - This API will take VCN number and connect with VOCPT API to get data.
  - document says: "API will share details of vessel information which exist in VOCPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): vcnNo (required)
  - JSON keys seen in the examples (request and response): vcnNo, object, records, imo_number, vcn_no, vessel_name, shipping_line_code, shipping_agent_code, application_type, eta, etd, atd, port_of_arrival_name, last_port_of_call_name, vessel_type, statusCode, responseCode
- **`VOCPT/02`** - This API will take BE number and connect with VOCPT API to get data.
  - document says: "API will share details of cargo information which exist in VOCPT system in JSON format."
  - request fields (from the field table; long names may be cut by the PDF layout): beNo (required)
  - JSON keys seen in the examples (request and response): beNo, object, importDetails, igm_no, igm_date, line_no, sub_line_no, bl_no, be_no, be_date, importer_name, importer_address, cha_code, nature_of_cargo, cargo_type, goods_description, marks_no, no_of_packages_qty, type_of_packages, unit_of_measurement, country_of_origin, out_of_charge_no, out_of_charge_date, delivery_order_no, do_date, mode_of_transport, vehichle_info, survey_date, surveyor_code, statusCode, responseCode, vehicle_number, truck_entry_permit_no, truck_entry_time, truck_exit_time
- **`VOCPT/03`** - This API will take shipping bill number and connect with VOCPT API to get data.
  - document says: "API will share details of cargo information which exist in VOCPT system in JSON format. 14. VOCPT Integration will add JSON in response key in response body."
  - request fields (from the field table; long names may be cut by the PDF layout): shppingBillN (required)
  - JSON keys seen in the examples (request and response): shippingBillNo, object, export, egm_date, egm_no, exporter_name, port_where_sb_filed, vehichle_info, cargo_type, rotation_date, port_of_loading , allow_for_shipment_date, leo_date, rotation_no, shipping_bill_date, port_of_origin, shipping_bill_no, vcn_no, nature_of_cargo, port_of_destination_code, statusCode, responseCode, truck_entry_permit_no, truck_exit_time, vehicle_number, truck_entry_time

## Logistics Data Bank (LDB)
- Portal link: https://ldb.co.in/      Checked: 11 Dec 2026, 08:25 to 08:58 UTC
- Result: **opened in part.** The home page, the reports page (including two tabs of dwell-time and transit-time figures readable without login) and the heatmap opened. The two PDFs downloaded without a form. The periodic analytics reports need an e-mail form (not filled). DASHBOARD is behind a login. The coverage page loaded but showed no content.

### Load log
| Try | Time UTC | URL | What happened |
|---|---|---|---|
| 1 | 08:25:59 | https://ldb.co.in/ | Browser printed "Operation timed out: goto: Timeout 15000ms exceeded." The address became https://ldb.co.in/ldb/containersearch with 0 characters of text; by 08:27:03 the page had rendered (3,941 characters). No second try needed. |

### Pages opened
| URL | What is on it |
|---|---|
| https://ldb.co.in/ (becomes https://ldb.co.in/ldb/containersearch) | Home: tracking box (Container, Export, Truck, Train), five tool tiles, a 17-slide headline slider, About Us, News/Events (10 press releases, 2 videos), contact details and contact form, counters. |
| https://ldb.co.in/ldb/reports | Three tabs: REPORTS (lists of monthly, quarterly, yearly reports plus a download form), DWELL TIME ANALYSIS and TRANSIT TIME ANALYSIS (figures on screen, no login). |
| https://ldb.co.in/ldb/portdashboard | DASHBOARD. Shows only a login dialog. |
| https://ldb.co.in/ldb/heatmap | "CONTAINER HEATMAP": a map with a Site Type filter and a colour scale. |
| https://ldb.co.in/ldb/coverage | Loaded with HTTP 200 but the body stayed empty (see Did not open). |
| https://ldb.co.in/ldb/assets/userManual/LDB_Analytics_Indicators.pdf | Indicator definitions, 9 pages. Downloaded. |
| https://ldb.co.in/ldb/assets/userManual/LDB2.0_Manual_2.0_NOV25.pdf | "LDB2.0 PORTAL USER GUIDE", 22 pages, linked from the home page. Downloaded. |
| https://ldb.co.in/ldb/assets/i18n/en_ldb.json | The site's own English text file (43,251 characters, 572 text entries), loaded by every page. Saved as `downloads/ldb/site-text/en_ldb.json`. |
| https://ldb.co.in/api/ldb/ldbStatisticalData | JSON the home page loads: contact details, About Us text, 3 testimonials, the 17 slider headlines, terms text. Read from inside the page (8,869 characters). |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| LDB Analytics Reports, monthly | https://ldb.co.in/ldb/reports (REPORTS tab, "Monthly") | Shown with a PDF icon; format not confirmed because nothing was downloaded | Per the page: dwell time at ports, terminals, CFS and ICD; container count; benchmarking; vessel analysis | Six listed: OCT 2026, SEP 2026, AUG 2026, JUL 2026, JUN 2026, MAY 2026 | Not stated (tab name "Monthly") | Form: e-mail, organisation name, organisation type | Listed on the page. Clicking "OCT 2026 REPORT" made no request and started no download. Form not filled. |
| LDB Analytics Reports, quarterly | same page, "Quarterly" | same | same | Six listed: JAS 2026, AMJ 2026, JFM 2026, OND 2025, JAS 2025, AMJ 2025 | Not stated (tab name "Quarterly") | Form | Listed on the page; not downloaded |
| LDB Analytics Reports, yearly | same page, "Yearly" | same | same | Five listed: "FY 2024-2025 Report", "FY 2025-2026 REPORT", "YEAR 2024 REPORT", "YEAR 2023 REPORT", "YEAR 2022 REPORT" | Not stated (tab name "Yearly") | Form | Listed on the page; not downloaded |
| Dwell time analysis (figures on screen) | https://ldb.co.in/ldb/reports, tab DWELL TIME ANALYSIS; the page loads `https://ldb.co.in/api/ldb/ldbReportData?...` | Numbers in the page (whole hours) plus a Google map | Port view: 13 port names and 3 regional averages, by Import / Export and by Truck / Train / Overall. CFS view: 10 port names. ICD view: 10 regions. Parking Plaza view: JNPA only. | MoM: Jun'26, Jul'26, Aug'26. QoQ: columns labelled May'26 and Aug'26. YoY: Aug'24, Aug'25, Aug'26 | Not stated | Free to read on screen, no login. No export or download control. A plain request to the data address returned HTTP 400. | Every filter combination clicked and the figures read from the page (tables below) |
| Transit time analysis (figures on screen) | https://ldb.co.in/ldb/reports, tab TRANSIT TIME ANALYSIS | same | Import: Port to CFS (9 ports), Port to ICD (APSEZ, JNPA). Export: CFS to Port (4 ports), ICD to Port (APSEZ, JNPA) | same three period views | Not stated | Free to read on screen | Read from the page (tables below) |
| Headline slider, 17 items | https://ldb.co.in/ (also in `/api/ldb/ldbStatisticalData` under `analytics_highlights`) | Text | 3 port regions, 3 CFS regions, 4 named ports, best terminal / CFS / ICD | Sep'26 vs Aug'26 | Not stated | Free | All 17 read from the page |
| Container heatmap | https://ldb.co.in/ldb/heatmap; the page loads `https://ldb.co.in/api/gatishakti/v1.0/containercount/orgwise` and `https://ldb.co.in/api/gatishakti/v1.0/lcotype/containercount?lcoType=<n>` | Google map with a colour layer and one total ("INDIA : n") | India; 10 site types | No date or period shown | Not stated | Free to view; no table, no export | Opened; two site types selected |
| Container, truck and train tracking | https://ldb.co.in/ldb/containersearch | On-screen look-up; the manual says results download as Excel and PDF | One container (11 characters), one vehicle number or one FNR per look-up | Live | Not stated | Look-up box on the home page; "Export" journey needs mobile number and OTP | Inputs read from the page; what is returned read from the manual. No look-up was run. |
| Indicator definitions | https://ldb.co.in/ldb/assets/userManual/LDB_Analytics_Indicators.pdf | PDF, 9 pages, 4,137,584 bytes | Not data: definitions | PDF created 18 Jul 2022; server "Last-Modified: Fri, 16 Oct 2026 11:10:03 GMT" | Not stated | Free, direct | Downloaded, `pdftotext -layout`, read in full |
| LDB 2.0 user manual | https://ldb.co.in/ldb/assets/userManual/LDB2.0_Manual_2.0_NOV25.pdf | PDF, 22 pages, 8,692,913 bytes | Not data | PDF title "LDB2.0 User Manual dec2025", created 8 Dec 2025 | Not stated | Free, direct | Downloaded and read (see note on decoding below) |

Home page counters, copied: "104,772,359 Containers Handled", "661,631,583 Visitors Count", "© Since 2016. NLDSL All Rights Reserved".

### What is inside

#### 1. Reports page (https://ldb.co.in/ldb/reports)
Text on the REPORTS tab, copied:
> ABOUT LDB ANALYTICS REPORTS
> Logistics Data Bank (LDB) Analytics Report provides actionable insights into container movement and logistics efficiency across key nodes in India. By utilizing data from RFID-based tracking and EDI integrations,the report helps importers, exporters,logistics service providers, and policymakers optimize supply chain.
> Key Metrics in the LDB Analytics Report:
> Dwell Time Analysis: Measures the time containers spend at ports, terminals, Container Freight Stations (CFS), and Inland Container Depots (ICD) to identify delays and improve turnaround efficiency.
> Container Count: Tracks the volume of containers handled at different logistics points, offering visibility into trade flow and operational capacity.
> Performance Benchmarking: Compares the efficiency of ports, terminals, and logistics hubs based on key performance indicators to highlight best practices and areas for improvement.
> Vessel Analysis: Measures the time taken for a vessel to complete its operations at a port.

Below it: the heading "KEY PERFORMANCE INDICATORS AND DEFINITION OF LDB ANALYTICS REPORT" (opens the indicators PDF), then "PLEASE SELECT A REPORT TO DOWNLOAD IT" with three sub-tabs.

Every report listed:
- Monthly (6): OCT 2026 REPORT, SEP 2026 REPORT, AUG 2026 REPORT, JUL 2026 REPORT, JUN 2026 REPORT, MAY 2026 REPORT.
- Quarterly (6): JAS 2026 REPORT, AMJ 2026 REPORT, JFM 2026 REPORT, OND 2025 REPORT, JAS 2025 REPORT, AMJ 2025 REPORT.
- Yearly (5): FY 2024-2025 Report, FY 2025-2026 REPORT, YEAR 2024 REPORT, YEAR 2023 REPORT, YEAR 2022 REPORT (in that order on the page).

Does any report download without the form? **No, none that I could find.** Each report is a tile with a PDF icon. I clicked "OCT 2026 REPORT" with the form empty: no request was sent, no download started, no message appeared. Beside the list is the form "DOWNLOAD REPORT": "*Enter a valid E-mail ID", "*Enter Organization Name", "*Select Organization Type" (options: Association, CFS, CHA, Consulting Agency, CTO, Empty Park, Factory/Manufacturing Unit, Government, ICD, Importer/Exporter, IT, Others, Port/Terminal, Shipping Line, Transporter), buttons SUBMIT and CLEAR. I did not fill it in. The user manual confirms: the Report section "enables users to download LDB analytics reports in monthly, quarterly, or yearly formats by entering their email ID and organization name." Only the first report of the Monthly list was click-tested; the other 16 tiles look the same but were not clicked.

**The two analysis tabs need no form and no login.** Controls: DWELL TIME ANALYSIS has a selector (CFS, ICD, Parking Plaza, Port), and for Port also "EXIM TYPE" (Import, Export) and "PORT MODE TYPE" (Truck, Train, Overall); both tabs have MoM / QoQ / YoY and a Google map. TRANSIT TIME ANALYSIS has "EXIM TYPE" (Import, Export) and "PORT MODE TYPE" (Port to CFS, Port to ICD for Import; CFS to Port, ICD to Port for Export). Legend unit: "Hrs.". Neither tab has a download or export control, and neither defines the measures on screen. The site's text file holds the line "Dwell time zero – represents possibility of data discrepancy" (not seen displayed).

Observation: the figures run to Aug'26 while the home slider quotes Sep'26 and an OCT 2026 report is listed. The page does not say when the tabs are refreshed.

Observation: several values look like outliers or repeats and are copied as shown: VIZAG import Port to CFS transit "185" for Jul'26 against 2 and 1 in the neighbouring months; identical CFS dwell figures for CHENNAI, ENNORE and KATTUPALLI in every period.

How the page gets the figures (observed, not documented by the site): each click sends `GET https://ldb.co.in/api/ldb/ldbReportData?reportType=..&category=..&timeType=..&compType=..&monthList=..&yearList=..`. The request shown beside each table below is those six values in order. From which click produced which request: reportType 139 = dwell, 141 = transit; category 1 = Import, 2 = Export; timeType 143 Truck, 144 Train, 145 Overall, 146 CFS, 147 ICD, 148 Parking Plaza, 149 Port to CFS, 150 Port to ICD, 201 CFS to Port, 202 ICD to Port; compType 256 MoM, 257 QoQ, 258 YoY. When I repeated 18 of these addresses as plain requests from inside the page, each returned HTTP 400 with an empty body, so the figures below were read from the screen.

Figures as displayed, 11 Dec 2026 (all in hours):

**Dwell time, Port, Import, mode Truck, MoM**  (request seen: `139&1&143&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 28 | 19 | 16 |  |
| KANDLA | 17 | 32 | 25 |  |
| JNPA | 51 | 38 | 32 |  |
| NMPA | 50 | 33 | 50 |  |
| COCHIN | 31 | 44 | 36 |  |
| TUTICORIN | 22 | 25 | 30 |  |
| CHENNAI | 38 | 32 | 37 |  |
| ENNORE | 44 | 32 | 38 |  |
| KATTUPALLI | 41 | 31 | 41 |  |
| HALDIA | 66 | 93 |  | only 2 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| KOLKATA | 43 | 44 | 50 |  |

**Dwell time, Port, Import, mode Train, MoM**  (request seen: `139&1&144&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 143 |  |  | only 1 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| JNPA | 157 | 112 | 62 |  |
| CHENNAI | 135 | 135 | 37 |  |

**Dwell time, Port, Import, mode Overall, MoM**  (request seen: `139&1&145&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| KANDLA | 17 | 32 | 25 |  |
| HAZIRA | 29 | 23 | 19 |  |
| JNPA | 60 | 43 | 35 |  |
| NMPA | 50 | 33 | 50 |  |
| COCHIN | 31 | 44 | 36 |  |
| TUTICORIN | 22 | 25 | 30 |  |
| CHENNAI | 38 | 32 | 37 |  |
| ENNORE | 45 | 33 | 40 |  |
| KATTUPALLI | 41 | 31 | 41 |  |
| VIZAG | 81 | 51 | 34 |  |
| HALDIA | 66 | 93 |  | only 2 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| KOLKATA | 43 | 44 | 50 |  |
| SOUTHERN REGION AVG. | 37 | 31 | 37 |  |
| WESTERN REGION AVG. | 49 | 37 | 30 |  |
| EASTERN REGION AVG. | 63 | 46 | 44 |  |

**Dwell time, Port, Export, mode Truck, MoM**  (request seen: `139&2&143&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 123 | 127 | 122 |  |
| HAZIRA | 132 | 142 | 25 |  |
| JNPA | 75 | 87 | 83 |  |
| COCHIN | 113 | 119 | 118 |  |
| TUTICORIN | 94 | 82 | 81 |  |
| CHENNAI | 83 | 97 | 94 |  |
| ENNORE | 113 | 123 | 117 |  |
| KATTUPALLI | 90 | 108 | 92 |  |
| KOLKATA | 137 | 129 | 122 |  |

**Dwell time, Port, Export, mode Train, MoM**  (request seen: `139&2&144&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 141 |  |  | only 1 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| JNPA | 112 | 133 | 128 |  |
| CHENNAI | 119 | 118 | 103 |  |

**Dwell time, Port, Export, mode Overall, MoM**  (request seen: `139&2&145&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 124 | 128 | 123 |  |
| HAZIRA | 132 | 142 | 149 |  |
| JNPA | 79 | 91 | 87 |  |
| COCHIN | 113 | 119 | 118 |  |
| TUTICORIN | 94 | 82 | 81 |  |
| CHENNAI | 83 | 97 | 94 |  |
| ENNORE | 113 | 123 | 118 |  |
| KATTUPALLI | 90 | 108 | 92 |  |
| VIZAG | 93 | 105 | 132 |  |
| KOLKATA | 137 | 129 | 122 |  |
| SOUTHERN REGION AVG. | 94 | 102 | 96 |  |
| WESTERN REGION AVG. | 98 | 106 | 102 |  |
| EASTERN REGION AVG. | 122 | 126 | 123 |  |

**Dwell time, Port, Export, mode Overall, QoQ**  (request seen: `139&2&145&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| APSEZ | 136 | 123 |  |
| HAZIRA | 140 | 149 |  |
| JNPA | 78 | 87 |  |
| COCHIN | 105 | 118 |  |
| TUTICORIN | 73 | 81 |  |
| CHENNAI | 80 | 94 |  |
| ENNORE | 107 | 118 |  |
| KATTUPALLI | 81 | 92 |  |
| VIZAG | 95 | 132 |  |
| KOLKATA | 124 | 122 |  |
| SOUTHERN REGION AVG. | 87 | 96 |  |
| WESTERN REGION AVG. | 104 | 102 |  |
| EASTERN REGION AVG. | 110 | 123 |  |

**Dwell time, Port, Export, mode Overall, YoY**  (request seen: `139&2&145&258&&2026,2025,2024`)

| Hrs. | Aug'24 | Aug'25 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 111 | 104 | 123 |  |
| HAZIRA | 125 | 131 | 149 |  |
| JNPA | 80 | 78 | 87 |  |
| COCHIN | 113 | 93 | 118 |  |
| TUTICORIN | 60 | 77 | 81 |  |
| CHENNAI | 90 | 79 | 94 |  |
| ENNORE | 102 | 133 | 118 |  |
| KATTUPALLI | 95 | 68 | 92 |  |
| VIZAG | 95 | 85 | 132 |  |
| KOLKATA | 109 | 156 | 122 |  |
| SOUTHERN REGION AVG. | 85 | 85 | 96 |  |
| WESTERN REGION AVG. | 95 | 90 | 102 |  |
| EASTERN REGION AVG. | 106 | 111 | 123 |  |

**Dwell time, Port, Import, mode Overall, YoY**  (request seen: `139&1&145&258&&2026,2025,2024`)

| Hrs. | Aug'24 | Aug'25 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 27 | 28 |  | only 2 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| KANDLA | 98 | 43 | 25 |  |
| HAZIRA | 27 | 28 | 19 |  |
| JNPA | 34 | 27 | 35 |  |
| NMPA | 41 | 43 | 50 |  |
| COCHIN | 42 | 40 | 36 |  |
| TUTICORIN | 24 | 20 | 30 |  |
| CHENNAI | 56 | 38 | 37 |  |
| ENNORE | 54 | 38 | 40 |  |
| KATTUPALLI | 62 | 40 | 41 |  |
| VIZAG | 52 | 48 | 34 |  |
| HALDIA | 68 | 67 |  | only 2 of 3 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| KOLKATA | 42 | 40 | 50 |  |
| SOUTHERN REGION AVG. | 50 | 36 | 37 |  |
| WESTERN REGION AVG. | 31 | 28 | 30 |  |
| EASTERN REGION AVG. | 49 | 46 | 44 |  |

**Dwell time, Port, Import, mode Overall, QoQ**  (request seen: `139&1&145&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| KANDLA | 25 | 25 |  |
| HAZIRA | 31 | 19 |  |
| JNPA | 88 | 35 |  |
| NMPA | 49 | 50 |  |
| COCHIN | 35 | 36 |  |
| TUTICORIN | 29 | 30 |  |
| CHENNAI | 47 | 37 |  |
| ENNORE | 52 | 40 |  |
| KATTUPALLI | 51 | 41 |  |
| VIZAG | 71 | 34 |  |
| HALDIA | 90 |  | only 1 of 2 cells filled on the page; which period is blank is not known from my capture, numbers listed left to right |
| KOLKATA | 58 | 50 |  |
| SOUTHERN REGION AVG. | 44 | 37 |  |
| WESTERN REGION AVG. | 63 | 30 |  |
| EASTERN REGION AVG. | 67 | 44 |  |

**Transit time, Import, Port to CFS, MoM**  (request seen: `141&1&149&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 1 | 1 | 1 |  |
| JNPA | 3 | 3 | 3 |  |
| COCHIN | 0 | 0 | 0 |  |
| TUTICORIN | 1 | 1 | 1 |  |
| CHENNAI | 3 | 3 | 3 |  |
| KATTUPALLI | 2 | 2 | 2 |  |
| VIZAG | 2 | 185 | 1 |  |
| HALDIA | 12 | 12 | 13 |  |
| KOLKATA | 1 | 1 | 1 |  |

**Transit time, Import, Port to ICD, MoM**  (request seen: `141&1&150&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 70 | 75 | 79 |  |
| JNPA | 116 | 116 | 116 |  |

**Transit time, Export, CFS to Port, MoM**  (request seen: `141&2&201&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 1 | 1 | 1 |  |
| JNPA | 4 | 5 | 6 |  |
| TUTICORIN | 2 | 2 | 2 |  |
| CHENNAI | 10 | 6 | 9 |  |

**Transit time, Export, ICD to Port, MoM**  (request seen: `141&2&202&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 67 | 59 | 58 |  |
| JNPA | 96 | 98 | 83 |  |

**Transit time, Export, ICD to Port, QoQ**  (request seen: `141&2&202&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| APSEZ | 68 | 58 |  |
| JNPA | 91 | 83 |  |

**Transit time, Export, ICD to Port, YoY**  (request seen: `141&2&202&258&&2026,2025,2024`)

| Hrs. | Aug'24 | Aug'25 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 66 | 69 | 58 |  |
| JNPA | 92 | 84 | 83 |  |

**Dwell time, CFS, MoM (this view has no Import/Export or mode switch)**  (request seen: `139&1&146&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| APSEZ | 110 | 99 | 97 |  |
| JNPA | 83 | 85 | 87 |  |
| COCHIN | 128 | 118 | 101 |  |
| TUTICORIN | 187 | 192 | 189 |  |
| CHENNAI | 131 | 122 | 109 |  |
| ENNORE | 131 | 122 | 109 |  |
| KATTUPALLI | 131 | 122 | 109 |  |
| VIZAG | 168 | 185 | 161 |  |
| HALDIA | 150 | 164 | 110 |  |
| KOLKATA | 137 | 137 | 138 |  |

**Dwell time, same view, QoQ**  (request seen: `139&1&146&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| APSEZ | 113 | 97 |  |
| JNPA | 72 | 87 |  |
| COCHIN | 124 | 101 |  |
| TUTICORIN | 198 | 189 |  |
| CHENNAI | 139 | 109 |  |
| ENNORE | 139 | 109 |  |
| KATTUPALLI | 139 | 109 |  |
| VIZAG | 179 | 161 |  |
| HALDIA | 136 | 110 |  |
| KOLKATA | 142 | 138 |  |

**Dwell time, ICD, MoM (this view has no Import/Export or mode switch)**  (request seen: `139&1&147&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| UP REGION ICD | 115 | 105 | 161 |  |
| MP REGION ICD | 129 | 184 | 189 |  |
| RAJASTHAN REGION ICD | 161 | 175 | 165 |  |
| HARYANA REGION ICD | 150 | 170 | 188 |  |
| GUJARAT REGION ICD | 134 | 144 | 139 |  |
| KARNATAKA REGION ICD | 158 | 149 | 194 |  |
| MADHYA PRADESH REGION ICD | 167 | 168 | 165 |  |
| PUNJAB REGION ICD | 162 | 166 | 145 |  |
| TELANGANA REGION ICD | 145 | 158 | 137 |  |
| UTTARAKHAND REGION ICD | 113 | 216 | 160 |  |

**Dwell time, same view, QoQ**  (request seen: `139&1&147&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| UP REGION ICD | 116 | 161 |  |
| MP REGION ICD | 132 | 189 |  |
| RAJASTHAN REGION ICD | 152 | 165 |  |
| HARYANA REGION ICD | 137 | 188 |  |
| GUJARAT REGION ICD | 131 | 139 |  |
| KARNATAKA REGION ICD | 138 | 194 |  |
| MADHYA PRADESH REGION ICD | 168 | 165 |  |
| PUNJAB REGION ICD | 129 | 145 |  |
| TELANGANA REGION ICD | 155 | 137 |  |
| UTTARAKHAND REGION ICD | 117 | 160 |  |

**Dwell time, Parking Plaza, MoM (this view has no Import/Export or mode switch)**  (request seen: `139&1&148&256&8,7,6&2026,2026,2026`)

| Hrs. | Jun'26 | Jul'26 | Aug'26 | Note |
|---|---|---|---|---|
| JNPA | 3 | 3 | 5 |  |

**Dwell time, same view, QoQ**  (request seen: `139&1&148&257&261,260,259&2026,2026,2026`)

| Hrs. | May'26 | Aug'26 | Note |
|---|---|---|---|
| JNPA | 3 | 5 |  |

Not captured: QoQ and YoY for Truck and Train; YoY for CFS, ICD and Parking Plaza; QoQ and YoY for the three other transit views; what the map shows.

#### 2. Indicators PDF, every indicator and definition
File: `downloads/ldb/LDB_Analytics_Indicators.pdf`, 4,137,584 bytes, 9 pages, title "PowerPoint Presentation", created 18 Jul 2022. Cover: "Performance Indicators and Definition of Analytics Report", "© NICDC Logistics Data Services Limited". Index page: "KEY PERFORMANCE INDICATORS: 1 Port Dwell Time, 2 Container Delivery time, 3 Transit Speed, 4 Port gate congestion, 5 Container Turn Around Time". The text is on pages 1 to 8; page 9 gave no text (I did not render it as a picture). The pages are diagrams with one definition each. Definitions copied exactly:

1. **PORT DWELL TIME**: "“Dwell time” is the time spent by a container inside a Port before gated-out (in Import) or loaded on a vessel (in export). Efficient Ports handle the containers faster with minimum Dwell time." Diagram labels: "IMPORT DWELL TIME", "EXPORT DWELL TIME", "PORT IN", "PORT OUT".
2. **DELIVERY TIME**: "“Delivery time” is the time taken for a container between its unloading from vessel and release at a CFS/ICD (during Import) or between container arriving at CFS/ICD and loading on vessel. Delivery Time = Port Dwell time + Transit Time + CFS/ICD Dwell Time". Diagram labels: "CFS OUT/IN", "ICD OUT/IN".
3. **TRANSIT SPEED** (two pages): "“Transit Speed” is the average speed at which container is being transported on highways and Railways on major routes." Rail: "For Rail, Speed is calculated based on distance between port and ICDs and average time required by container transported on train to cover this distance." ("D Distance between Port and ICD"). Road: "For Road, Speed is calculated based on distance between the toll plazas and average time required by container carrying trailers to cover this distance." ("D – Distance between two toll plazas").
4. **PORT GATE CONGESTION**: "“Port gate congestion” is the additional time required for the trailers to enter the port during export journey. The congestion has been identified based on the additional time required by the containers from CFS to Port IN gate during export cycle in comparison to the time from Port OUT gate to CFS during Import cycle."
5. **CONTAINER TURN AROUND TIME**: "“Container TAT” is the average duration between the unloading of an EXIM container from the vessel during Import and loading of the same container on vessel for Export." and "It is basically the average time an EXIM container stays in India".

The PDF gives no formulas beyond the one above, no units, and no definition of "transit time" (the measure shown on the TRANSIT TIME ANALYSIS tab) or of CFS / ICD dwell time.

#### 3. The 17 slider headlines, copied exactly
Each slide is prefixed on the page by "Slide n of 17".
1. Sep'26 vs Aug'26 : Western Port Dwell Time Performance - Import (37.7 hrs.) reduced by 24.0%. Export (98.1 hrs.) improved by 4.2%.
2. Sep'26 vs Aug'26 : Southern Port Dwell Time Performance - Import (39.6 hrs.) reduced by 6.5%. Export (102.6 hrs.) reduced by 7.4%.
3. Sep'26 vs Aug'26 : Eastern Port Dwell Time Performance - Import (35.7 hrs.) improved by 18.1%. Export (126.1 hrs.) reduced by 2.4%.
4. Sep'26 vs Aug'26 : Western CFSs Dwell Time Performance - Import (91.1 hrs.) improved by 0.7%. Export (81.1 hrs.) reduced by 0.7%.
5. Sep'26 vs Aug'26 : Eastern CFSs Dwell Time Performance - Import (143.7 hrs.) reduced by 2.7%. Export (100.4 hrs.) reduced by 2.1%.
6. Sep'26 vs Aug'26 : Southern CFSs Dwell Time Performance - Import (120.1 hrs.) improved by 0.1%. Export (53.8 hrs.) reduced by 3.9%.
7. Sep'26 vs Aug'26 : JNPA Dwell Time Performance - Import (34.1 hrs.) improved by 2.6%. Export (85.2 hrs.) improved by 1.6%.
8. Sep'26 vs Aug'26 : Mundra Dwell Time Performance - Import (50.6 hrs.) reduced by 113.5%. Export (119.7 hrs.) improved by 2.7%.
9. Sep'26 vs Aug'26 : Visakhapatnam Dwell Time Performance - Import (34.2 hrs.) reduced by 1.2%. Export (137.4 hrs.) reduced by 4.2%.
10. Sep'26 vs Aug'26 : Chennai Dwell Time Performance - Import (37.1 hrs.) reduced by 0.5%. Export (99.6 hrs.) reduced by 6.2%.
11. Sep'26 : Best performing Terminal - Eastern Region - Syama Prasad Mookerjee Port, Kolkata (SMP)
12. Sep'26 : Best performing Terminal - Western Region - Bharat Mumbai Container Terminals (PSA)
13. Sep'26 : Best performing Terminal - Southern Region - Chennai Container Terminal Pvt. Ltd. (CCTL)
14. Sep'26 : Best performing CFS - Eastern Region - ALLCARGO TERMINALS LTD - CFS
15. Sep'26 : Best performing CFS - Western Region - AllCargo Logistics CFS, Mumbai
16. Sep'26 : Best performing CFS - Southern Region - Sical CFS, Chennai Tiruvallur Tamil Nadu
17. Sep'26 : Best performing ICDs - CONCOR ICD, Dadri

The page does not say whether "reduced" and "improved" describe the dwell time or the performance, so the direction of each change cannot be told from the wording alone. Slide 8 is copied as shown ("reduced by 113.5%").

#### 4. DASHBOARD and HEATMAP without login
**DASHBOARD (https://ldb.co.in/ldb/portdashboard): nothing is shown without login.** The page opens a dialog, copied: "LDB ANALYTICS", "Login to the data-driven insights of LDB Analytics", "Username", "Password", "Forgot Password?", "Login", "Cancel", "For Official Use Only", "Access Restricted to Authorized Users". The page's own token check (`/apigateway/auth/verifyToken`) returned 401. "Cancel" returns to the home page. No registration link is offered in the dialog. I did not sign in.
What sits behind it, from the user manual (not seen by me): "The port dashboard provides a comprehensive view of logistics performance across ports, featuring key analyses such as dwell time analysis, transit time analysis, and container movement visibility across India." "Dwell time analysis: Users can view the dwell time performance for the past month, quarter, and year across all ports, CFSs, ICDs, and parking plazas in a single view, covering both import and export logistics." "Transit time analysis: Users can view the transit time performance for the past month, quarter, and year for both import and export logistics." "Container Heat Map: It provides users with visibility into the distribution of containers across India. It highlights areas with the highest container movement."
Labels in the site's text file that appear to belong to the logged-in dashboard (not seen on screen): "PORT DASHBOARD", "TRENDING VIEW", "START MONTH:", "END MONTH:", "START YEAR", "END YEAR", "Please select maximum 12 months only!", "Please select maximum 3 years only!", "Download report as PDF.", "Download report as Excel.", "View Import Chart.", "View Export Chart.", "Dwell time (hrs.)". Inference: after login the dashboard lets a user pick up to 12 months or 3 years and export to PDF or Excel.
Observation: the manual describes the dashboard without mentioning a login, and its dwell and transit screens match what the reports page shows publicly.

**HEATMAP (https://ldb.co.in/ldb/heatmap): opens without login, but gives a picture and one total, not a table.** Heading "CONTAINER HEATMAP". One filter, "Site Type": ALL, CFS, EMPTY YARDS, ICD, ICP, INDUSTRIAL ZONE, PARKING PLAZA, PORT TERMINALS, RAILWAY STATIONS, SEZ, TOLL PLAZAS. A Google map with a colour layer and a scale labelled 0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500+. A button "FIND YOUR CONTAINER" (clicking it showed nothing new in my capture). After I chose PORT TERMINALS the page showed "INDIA : 375,633"; after CFS it showed "INDIA : 618,477". No unit, date or period is shown, no corridor is named, and there is no list of sites, no numbers per site as text and no export control. I did not click points on the map. The other eight site types were not selected.
Inference: the totals are container counts (the manual calls the map "the distribution of containers across India"); the page does not label them.

#### 5. Tracking tools: what each asks for and says it returns
Nothing was looked up. Inputs are from the page; "returns" is from the user manual. Note on the manual: its body text is stored with a shifted character code, so `pdftotext` gives unreadable letters; I decoded it by shifting each character by 29 (script `tools/scratch-ulip-ldb/decode_manual.py`, output `txt/LDB2.0_Manual_decoded.txt`). The decoded text reads as normal English, but it is my reconstruction, not the PDF's own text layer. In a few quoted lines I also restored the word order, which the page layout had scrambled.

Line under the search box: "By using the LDB search feature, user is agreeing to the Terms and Conditions."

| Tool | Input the page asks for | What it says it returns (manual) |
|---|---|---|
| Container, Single | "Enter Container No.", 11 characters | "LDB system will display all the registered tracking information ... with the status and cycle of searched containers"; tabs for Export Voyage Information ("the port from which the container's export journey originated"), Inland Transit Information (with "a list of all railway stations the container has passed through, along with the corresponding date and time stamps"), Import Voyage Information; a Route Map; "Download Report" for "the entire journey report of the searched container in both excel and pdf format, where all events of container with respect to the event name and location of event with the exact time is recorded". |
| Container, Multiple | "Enter Multiple Containers", up to 59 characters; manual: "with ',' comma separated" | Same, for several containers |
| Container, Group | A group number (created with the tile below). The box for this option was not captured. | Tracks all containers linked to the group |
| Export | "Enter Container No.", 11 characters; then a dialog (same as the tile "Track your Container's Export Journey") | "high sea tracking of containers ... from the port of origin till the destination station"; a map with "the origin station, the complete route, and details such as actual and expected arrival and departure times"; vessel name, loading station; demurrage information. "Maximum 5 unique containers can be tracked in a month linked with a particular mobile number." |
| Truck | "Enter Truck Number", 11 characters | "By integrating with ULIP's Fastag API, the platform provides a detailed trail of toll plaza crossings"; "tracked based on the last toll plaza crossed, with the most recent toll plaza displayed at the top"; Route Map; vehicle compliance; reports "in Excel and PDF format" |
| Train | "Enter Your FNR Number", 11 characters | "Real-time updates from ULIP's FOIS API provide insights into the train's origin, destination, and last station crossed" |
| Tile: Track your Container's Export Journey | Dialog "Verify your mobile number": "To avail Export Container Tracking service, please verify your mobile number", "This service is available in India only", "+91" and a 10-digit mobile number, tick box "I agree to the Terms and Conditions", "Send OTP", "Cancel". **Gate: mobile number and OTP.** | As "Export" above |
| Tile: Check your Vehicle Compliance | Dialog: "Enter Vehicle Number" (up to 13 characters), Submit, Clear. The text file holds the message "Enter valid heavy motor vehicles number." | "vehicle description, fuel type, and validity dates for tax, PUCC, fitness, permit, and insurance" |
| Tile: Check your E-way Bill Validity | Dialog: "Enter E-way Bill Number" (up to 12 characters), Submit, Clear | "source and destination PIN codes, date and time of generation, validity period, status, transport mode, vehicle number, and the date and time of vehicle entry" |
| Tile: Get The Tracking Notification | Dialog "Notification": "Register/De-Register for:" Container No. or Group Container No.; "Container/Group No:" (11 characters), "Email Id:", "Mobile No:" (10 digits); Register, De-Register, Clear. **Gate: e-mail and mobile.** | Alerts "related to the Group Number/Container Number on the specified mobile number or email address" |
| Tile: Create Your Group Number | Dialog "Create Group Container", tabs ADD and UPDATE: "Group Container Number" (filled by the system), a grid of "Container Number" boxes (11 characters each), "Email Id", a reCAPTCHA box "I'm not a robot", Submit, Clear. **Gate: e-mail and captcha.** | "a unique Group Number, which will be used to track the containers associated with that group"; "The group remains valid until all transactions for the linked containers are completed." |

Captcha: the four other dialogs also contain a reCAPTCHA element, and the home page holds a hidden reCAPTCHA field. Only in the group dialog did I see the visible "I'm not a robot" box. Whether a captcha challenge appears on Submit or on the main search box is not known, because I ran no look-up.

Terms behind the search box (dialog "Terms and Conditions", read in full). The sentence that matters for reuse, copied exactly: "The content/information of this website is only for the personal use of the visitors to this website and they shall not distribute, modify, transmit, reuse, report, or use the content/information of this website for public or commercial purposes." Also: "Such information and/or content should not be relied upon for any specific purpose and no representation or warranty is given as regards its accuracy or completeness." and "All content (including trademarks) displayed on this website is owned by NLDS."
The site's text file also holds separate terms for "Export Container Tracking Services" (keys `termsSearate/...`); I saw only their opening words ("Access to Export Container Tracking Services is verified by a One-Time Passwo...", "Any attempt to circumvent OTP authentication or bypass search limits ...") and did not read them in full.

Other items on the home page: a contact form (Name, Organization Name, Message, Mobile Number, Email Id; not filled), "LDB Feedback" button, a chat button, helpdesk "1800-572-8314", "helpdesk@ldb.co.in", "9:00 to 17:00 Hours IST (Monday to Friday)", links to Android and iOS apps, 10 press releases (all link to pib.gov.in) and 2 videos (YouTube). Most recent press release titles: "14 August 2026 : : LDB Crosses 10 Crore Container Tracking", "8 July 2026 : : NLDSL signs MoU with Punjab", "17 April 2026 : : NLDSL signs MoU with Maharashtra", "20 September 2025 : : Union Minister of Commerce and Industry launches Logistics Data Bank (LDB) 2.0 to boost India's digital trade and export competitiveness", "19 March 2025 : : ULIP Surpasses 100 Crore API Transactions: Enabling Seamless, Smart, and Sustainable Logistics".

#### 6. APIs, data sharing, reefers, perishables, pharma
- **APIs / data sharing on ldb.co.in: no offer seen.** No page, menu item or document on ldb.co.in offers an API, bulk data or a data-sharing arrangement. Mentions of APIs are: the About Us text ("NLDSL has also developed the Unified Logistics Interface Platform (ULIP), a digital gateway, allowing industry players to access logistics-related datasets from various Government systems through API-based integration.") and the manual's statements that truck and train tracking use "ULIP's Fastag API" and "ULIP's FOIS API". LDB data as an API is described in the ULIP document `ULIP_LDB_Integration_Requirement.pdf` (see the ULIP section: `LDB/01`, `CFSICD/01`, `CFSICD/02`).
- The pages call internal addresses (`/api/ldb/ldbReportData`, `/api/ldb/ldbStatisticalData`, `/api/ldb/ldbReportInitData`, `/api/ldb/ldbContainerHandledCount`, `/api/gatishakti/v1.0/containercount/orgwise`, `/api/gatishakti/v1.0/lcotype/containercount`). These are not documented or offered for reuse, the report-data one rejected a plain request (HTTP 400), and the site terms bar reuse "for public or commercial purposes".
- Data sources named: "RFID-based tracking and EDI integrations" (reports page); "RFID (Radio Frequency Identification) technology" across "ports, highways, and rail networks" (About Us).

### Cold-chain content
Searched for reefer, refrigerat*, perishab*, pharma*, cold, temperature, vaccin*, frozen in: the home page, the reports page and its two analysis tabs, the heatmap, the slider, both PDFs, the statistics JSON and the site's text file.
- Pages, slider, both PDFs: **no mention at all.** No report, indicator, filter or headline separates refrigerated containers or any commodity.
- Site text file `en_ldb.json`: the label **"Refrigerated"** sits among the container tracking result labels (next to "Status", "Reached Destination", "Vessel voyage in progress", "Export Voyage Information"), and the label **"Export Acceptance Temperature"** sits among a set of air-cargo labels ("Electronic Airway Bill (FWB) Status", "Warehouse Acceptance By GHA", "Chargeable Weight (Kg)"). I did not see either on screen because I ran no look-up. Inference: a container tracking result may show whether the container is refrigerated; this matches the `isRefrigerated` field in the ULIP LDB document. I saw no air-cargo tab on the home page.
- Nothing on perishables, pharma, agriculture or temperature monitoring.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://ldb.co.in/ldb/coverage | "Navigated to https://ldb.co.in/ldb/coverage (200)" but the body stayed empty (236 characters, all of it header and the close button); the page had called `/api/ldb/ldbContainerHandledCount` (200) | 1 load, read twice about 30 s apart |
| https://ldb.co.in/ldb/portdashboard | Loads, but shows only the login dialog; `/apigateway/auth/verifyToken` returned 401 | 1 (a gate, not a fault) |
| `https://ldb.co.in/api/ldb/ldbReportData?...` (18 addresses the page itself had used), `https://ldb.co.in/api/ldb/ldbReportInitData`, `https://ldb.co.in/api/ldb/ldbStatisticalData/incstatus`, as plain requests from inside the page | HTTP 400, empty body | 1 each, not retried |
| https://ldb.co.in/ldb/assets/userManual/LDB_Analytics_Indicators.pdf and LDB2.0_Manual_2.0_NOV25.pdf, first download | The browser's own download printed "Command timed out after 30s"; the plain download then stopped at its 240 s limit with 3,652,832 of 4,137,584 bytes and 4,848,864 of 8,692,913 bytes | 2 each: the second try resumed from the cut-off point (HTTP 206) and completed; both files now match the server's Content-Length and end with %%EOF |

### Not checked
- The 17 periodic reports themselves (behind the e-mail form). Only one tile was click-tested.
- Anything behind the DASHBOARD login.
- Any look-up result: no container, truck, FNR, vehicle or e-way bill number was entered.
- The heatmap for eight of ten site types, and the points on any map.
- QoQ and YoY for some analysis views (listed above).
- The pages ABOUT US "READ MORE", NEWS/EVENTS "VIEW ALL", Screen Reader Access (https://ldb.co.in/ldb/scr), and the seven other language versions.
- The full text of the separate Export Container Tracking terms.
- Page 9 of the indicators PDF as a picture; the figures (screenshots) inside the user manual.
- The mobile apps.

### Leads on other domains
- https://www.nldsl.in/about.aspx?mpgid=2&pgidtrail=3 and http://www.nldsl.in
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2299348&lang=1&reg=3
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2282498&reg=48&lang=2
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253005&reg=48&lang=2
- https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2210278&reg=3&lang=1
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190280&reg=3&lang=2
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2168993
- https://pib.gov.in/PressReleasePage.aspx?PRID=2124461
- https://pib.gov.in/PressReleasePage.aspx?PRID=2112727
- https://pib.gov.in/PressReleseDetailm.aspx?PRID=2086508&reg=3&lang=1
- https://pib.gov.in/PressReleasePage.aspx?PRID=2084910
- https://play.google.com/store/apps/details?id=com.nec.dlds
- https://itunes.apple.com/us/app/dmic-ldb/id1384827913
- https://www.youtube.com/watch?v=_y3exYXXCrM and https://www.youtube.com/watch?v=_OmxIuLjXuA
- https://www.youtube.com/channel/UCgUz1_4Lz2IH3VD4rWWpuHA , https://x.com/NLDSLDB , https://www.facebook.com/NLDSLDB/ , https://www.linkedin.com/company/nicdclogistics
- https://digitwingrandchallenge.nldsl.in/ (banner link; not opened, as instructed)

## Across both sources: what a cold-chain freight tool can and cannot get (my reading, not the sites' words)
Everything in this section is inference from the findings above.
- No public file on either site gives cold-chain data. ULIP is documentation plus gated APIs; LDB is look-ups, on-screen port figures and form-gated PDF reports.
- The fields closest to cold chain all sit behind ULIP approval: `isRefrigerated` per container at a CFS or ICD (stated as for CFS and ICD owners only), two air-cargo temperature fields that are empty in every example, AGMARKNET mandi prices by commodity, and commodity or HS fields in customs, port, rail and e-way bill replies.
- ULIP access needs a registered company, a use case, a signed agreement, a server in India with a whitelisted IP, a login-based app, one year of access logs and a yearly security audit. The banner forbids "selling, sublicensing, or commercially exploiting" the APIs or data, and the site's labels suggest API use is billed by hit-count slab.
- LDB's public dwell and transit figures cover containers at ports, CFSs and ICDs in whole hours by month. They could feed a port-delay estimate, but the LDB terms restrict reuse "for public or commercial purposes", and nothing separates reefer containers.
