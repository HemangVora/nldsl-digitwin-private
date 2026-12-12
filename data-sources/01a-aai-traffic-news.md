# 01a - AAI Traffic News (Airports Authority of India traffic statistics)

Session `aai-traffic`. All browsing on 11 Dec 2026 between 14:22 and 15:20 by this machine's clock (the clock prints "CST").
Everything below comes from pages opened in this session, or from the two survey PDFs downloaded in this session.

## STOP-AND-READ: the Traffic News PDFs sit behind a name + email + OTP form, so none was downloaded

What the page does (seen in this session):

- On https://www.aai.aero/en/business-opportunities/aai-traffic-news every document title ("Traffic News Summary", "Annexure-I ..." and so on) is a link that opens a pop-up form, not the PDF. The form (id `download-traffic-news-node-form`) has these fields, labels copied from the page: "Name of the Person *", "Email *", a "Send OTP" button, "Enter OTP *", "Country *", "Organisation *", "Select Purpose/Use *" (choices: Academic, R&D, Business, Journalistic, Government use, Other), "Get Node ID", then "Submit".
- The direct PDF address of every document is printed in the page's HTML, but the page hides it from visitors who are not signed in. The site's own stylesheet (`/en/styleswitcher/css/aai_theme`) holds these rules, copied exactly:
  - `.page-business-opportunities-aai-traffic-news.role-anonymous-user .view-aai-traffic-news .views-row .views-field-field-news-type { display: none; }`
  - `.download-destination-added.role-anonymous-user .view-aai-traffic-news .views-row .views-field-field-news-type { display: block !important; }`
  - `.down-load-traffic { display: none; }` and `.download-destination-added .down-load-traffic { display: block; }`
- The visible link for each document points at a page of its own (for example https://www.aai.aero/en/node/765927 for "Annexure-IV-Freight", October 2026). Opening that page sent the browser to https://www.aai.aero/en/user/login?destination=node/765927, which shows "Employee Login *", "Password *" and a CAPTCHA math question. Same result for https://www.aai.aero/en/node/765923.
- The Hindi page (https://www.aai.aero/hi/business-opportunities/aai-traffic-news) has the same form in front of every document (checked for all 70 documents of 2026).
- All 738 documents in all ten years are set up this way. None is offered as a plain visible link.

What I did about it:

- AGENT_RULES.md says a form that takes a name, an email or an organisation is a gate: record it and stop. So I did not download or open any Traffic News PDF, did not test the hidden addresses, and did not type anything into the form.
- The assignment notes that a plain download of one of these addresses worked earlier today. I did not repeat that, because it goes around the form.

What this means for the five deliverables:

| # | Deliverable | Status |
|---|---|---|
| 1 | Full inventory | DONE. `~/nldsl-digitwin/data-sources/aai_traffic_inventory.csv`, 738 rows. Titles and addresses are as printed in the page HTML. No address was opened. |
| 2 | Structure of the latest month | NOT DONE. Needs the 7 PDFs of October 2026, which are behind the form. |
| 3 | Freight series CSV | NOT DONE. `aai_freight_by_airport.csv` was not created. Needs 41 freight PDFs behind the form. |
| 4 | Cold-chain check | DONE ONLY for page text and the 2 survey PDFs. The Traffic News PDFs were not searched because they were not downloaded. |
| 5 | Neighbouring pages | DONE. See the two sections further down. |

A decision is needed from the team lead before deliverables 2 to 4 can be finished. Options I can see (the choice is not mine):
1. A team member opens the page in a desktop browser, fills in the form with their own details, and saves the 47 files listed in `~/nldsl-digitwin/tools/scratch-aai-traffic/files_still_needed.csv` into `~/nldsl-digitwin/data-sources/downloads/aai-traffic/`. Parsing can then be done from those files.
2. The team lead says explicitly that the direct addresses printed in the page HTML may be fetched without the form. Every address is already in the inventory CSV.
3. Ask AAI for approval. The site's Disclaimer page says access "does not imply a licence to reproduce and/or distribute this information" without AAI's prior approval (full quote under "Terms of use" below).

---

## AAI Traffic News

- Portal link: https://www.aai.aero/en/business-opportunities/aai-traffic-news      Checked: 11 Dec 2026, 14:22 to 15:11 (machine clock)
- Result: opened in part. The listing page opened (the browser's 15-second limit passed with "Operation timed out: goto: Timeout 15000ms exceeded", then the page finished loading after about 4 minutes). The documents it lists are behind a name + email + OTP form and were not opened.

### Pages opened

| URL | What is on it |
|---|---|
| https://www.aai.aero/en/business-opportunities/aai-traffic-news | Note at top: "This AAI Traffic News Section may not work in mobile devices. Please use desktop for the same." A "Year" picker with the choices -Year, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017 and an "Apply" button. Below it, one collapsible block per month (heading such as "October, 2026"), each listing 6 or 7 document titles. Opens with 2026 selected. |
| Same page, year picker set to 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017 in turn (9 more views) | The month blocks for that year. The picker reloads the list inside the page; each change took 3 to 4 minutes. |
| https://www.aai.aero/hi/business-opportunities/aai-traffic-news | Hindi version. Same 10 months of 2026, same 7 documents each, same file names, same form in front of each. |
| https://www.aai.aero/en/node/765927 and https://www.aai.aero/en/node/765923 | The pages the visible "Annexure-IV-Freight" and "Traffic News Summary" links of October 2026 point to. Both redirected to the employee login page (see "Did not open"). |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Traffic News Summary (one per month) | 118 addresses, see inventory CSV. Latest: https://www.aai.aero/sites/default/files/traffic-news/TROct2k26.pdf | PDF by file extension (not opened) | Not seen (file not opened) | January 2017 to October 2026, every month | Nothing stated on the page. Listing is monthly. | Form: name, email, OTP, country, organisation, purpose | Title and address read from the page HTML for each year. File not opened. |
| Annexure-I-Airport Category wise Traffic Summary | 118 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex1.pdf | PDF by extension | Not seen | January 2017 to October 2026 | as above | as above | as above |
| Annexure-II-Aircraft Movement | 118 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex2.pdf | PDF by extension | Not seen | January 2017 to October 2026 | as above | as above | as above |
| Annexure-III-Passengers | 118 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex3.pdf | PDF by extension | Not seen | January 2017 to October 2026 | as above | as above | as above |
| Annexure-IV-Freight | 118 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex4.pdf | PDF by extension | Not seen | January 2017 to October 2026 | as above | as above | as above |
| Annexure-V-Region Wise Trends and Share in Air Traffic | 118 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex5.pdf | PDF by extension | Not seen | January 2017 to October 2026 | as above | as above | as above |
| Annexure-VI-State/ Union Territory Traffic | 30 addresses. Latest: https://www.aai.aero/sites/default/files/traffic-news/Oct2k26Annex6.pdf | PDF by extension | Not seen | May 2024 to October 2026 only | as above | as above | as above |

Inventory facts (all computed from the saved listings; script `tools/scratch-aai-traffic/build_inventory.py`):

- 738 documents, 118 months, 738 different addresses, all under `https://www.aai.aero/sites/default/files/traffic-news/` and all ending `.pdf`.
- First month listed: January 2017. Last month listed: October 2026 (seen on 11 Dec 2026). No month is missing in between.
- 88 months list 6 documents (Summary plus Annexures I to V): January 2017 to April 2024.
- 30 months list 7 documents (Annexure VI added): May 2024 to October 2026.
- No commodity, cargo-type or cold-chain document appears in any month's list. The only freight item is "Annexure-IV-Freight".

How the files are named (from the addresses; this is why addresses must be taken from the inventory, never built by pattern):

| Month | Summary file | Freight annexure file |
|---|---|---|
| Jan 2017 | `TRJan%202017.pdf` | `Jan2k17annex4.pdf` |
| Mar 2017 | `TRMar2017R.pdf` | `Mar2k17annex4R.pdf` |
| Jan 2018 | `TR%20JAN%202018.pdf` | `Jan2k18annex4.pdf` |
| Jul 2018 | `TR-July-2018.pdf` | `Jul2k18annex4_0.pdf` |
| Feb 2019 | `TRFeb19_1.pdf` | `Feb2k19Annex4_1.pdf` |
| Mar 2020 | `TR2K20.pdf` | `Mar2k20Annex4.pdf` |
| Dec 2020 | `TRDec2k20.pdf` | `DEC2K20ANNEX4.pdf` |
| Mar 2021 | `TRMar202K.pdf` | `Mar202kAnnex4.pdf` |
| Mar 2023 | `rev_TRMar2k23.pdf` | `rev_Mar2k23Annex4.pdf` |
| Dec 2023 | `Traffic_Reporter_December_2023%2C.pdf` | `Dec2k23Annex4.pdf` |
| May 2024 | `TRMay2k24-rev.pdf` | `May2k24Annex4-rev.pdf` |
| Jan 2025 | `TRJan2k25.pdf` | `Jan2k25Annex4_new.pdf` |
| Sep 2025 | `TRSep2k25.pdf` | `Sep2k25Annex4%20.pdf` |
| Nov 2025 | `TRNov2k25_7.pdf` | `Nov2k25Annex1_4.pdf` |
| Apr 2026 | `TRApr2k26.pdf` | `April2k26Annex4.pdf` |
| Aug 2026 | `TRAug2k26.pdf` | `Aug2k26Annex_4.pdf` |
| Sep 2026 | `TRSep2k_26.pdf` | `Sep2k26Annex_4.pdf` |
| Oct 2026 | `TROct2k26.pdf` | `Oct2k26Annex4.pdf` |

- November 2025 is the one month where title and file name disagree in number: Annexures II to VI point to `Nov2k25Annex1_2.pdf`, `Nov2k25Annex1_3.pdf`, `Nov2k25Annex1_4.pdf`, `Nov2k25Annex1_5.pdf`, `Nov2k25Annex1_6.pdf`. I could not check the contents.
- Inference, not verified: suffixes such as `R`, `rev`, `-rev`, `_new`, `updated`, `_REVISED`, `-up` suggest some months were re-issued. Nothing on the page says so.

### What is inside

Not seen. No Traffic News file was opened, so I cannot state tables, columns, units, airports or values for the Summary or any Annexure. The only verified facts are the titles above.

Table layout changes across years: not seen (needs the files).

Parsed freight rows and checks against printed totals: none. `aai_freight_by_airport.csv` was not created, so that nobody mistakes an empty file for data.

### Cold-chain content

- Searched (case-insensitive) for: cold, perishab, pharma, temperature, reefer, refrigerat, commodit, fruit, vegetable, potato, dairy, meat, fish, vaccin, cargo, freight.
- Searched in: the saved listing of all ten years of the Traffic News page, the Hindi listing for 2026, and the text of the pages listed in this report.
- Found: "freight" only, and only as the document title "Annexure-IV-Freight". Every other term: nothing found.
- Not searched: the contents of the 738 Traffic News PDFs (not downloaded). Whether any of them splits freight by commodity, or mentions perishables, pharma or temperature control, is NOT KNOWN from this session.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.aai.aero/en/node/765927 (visible link of "Annexure-IV-Freight", October 2026) | Redirected to https://www.aai.aero/en/user/login?destination=node/765927 ; page title "User account"; shows "Employee Login *", "Password *", "CAPTCHA ... Math question *". Login gate, stopped there. | 1 |
| https://www.aai.aero/en/node/765923 (visible link of "Traffic News Summary", October 2026) | Same redirect to https://www.aai.aero/en/user/login?destination=node/765923 with the same login and CAPTCHA. | 1 |
| The 738 PDF addresses in the inventory CSV | Not tried. They sit behind the name + email + OTP form. Whether each address responds is not known from this session. | 0 |

### Not checked

- Contents of every Traffic News PDF (deliverables 2, 3 and most of 4).
- Whether the 738 addresses respond.
- What the form does after "Submit". Inference from the stylesheet rules only: a class `download-destination-added` is added and the hidden links become visible. I did not submit the form.
- The "-Year" (blank) choice in the year picker.
- Whether older months existed before January 2017 somewhere else on the site. The picker offers nothing before 2017.

### Terms of use (pages opened: https://www.aai.aero/en/terms-and-conditions and https://www.aai.aero/en/disclaimer)

- Disclaimer page, copied exactly: "The copyright in the material contained in this Web Site belongs to and remains with Airports Authority of India (AAI). Your access to it does not imply a licence to reproduce and/or distribute this information and you are not allowed to any such act without the prior approval of AAI."
- Terms and Conditions page, copied exactly: "Though all efforts have been made to ensure the accuracy and currency of the content on this website, the same should not be construed as a statement of law or used for any legal purposes."
- No open-data licence, no API and no stated update schedule were seen on any page opened.

### Leads on other domains

- None. The Traffic News page links to no other domain for this data.

---

## AAI Traffic Survey Result

- Portal link: https://www.aai.aero/en/business-opportunities/traffic-survey-result      Checked: 11 Dec 2026, 15:11 to 15:16 (machine clock)
- Result: opened (browser reported 200). It is about passenger satisfaction scores for airports. It holds no freight or traffic-volume data.

### Pages opened

| URL | What is on it |
|---|---|
| https://www.aai.aero/en/business-opportunities/traffic-survey-result | Two tabs: "Airports Council International - Airport Service Quality (ACI-ASQ) Survey" and "Customer Satisfaction Survey (CSS)". Each tab lists PDF links under year headings, most with a second "Hin" link (both links of a pair pointed to the same file in the three pairs I compared). Plain visible links, no form. First page of the ACI-ASQ tab shows 2026, 2025, 2024; first page of the CSS tab shows 2026 back to 2020. Pager: ACI-ASQ tab pages 1 to 6, CSS tab pages 1 to 3. |
| https://www.aai.aero/en/business-opportunities/traffic-survey-result?page=5 | Last page of both tabs. ACI-ASQ tab: year 2013, "Qtr - II (April - June)", "Qtr - III (July - September)", "Qtr - IV (October - December)". CSS tab: year 2013, "Round - IV (July - December)". |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| ACI-ASQ Survey, "Overall/Total Score and Rank" and "Parameter-wise score", per quarter | Listed on the page above. Sample downloaded: https://www.aai.aero/sites/default/files/traffic_survey_result/%E0%A4%8F%E0%A4%B8%E0%A5%80%E0%A4%86%E0%A4%88%20%E0%A4%8F%E0%A4%8F%E0%A4%B8%E0%A4%95%E0%A5%8D%E0%A4%AF%E0%A5%82%20%E0%A4%B8%E0%A4%B0%E0%A5%8D%E0%A4%B5%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%A3%20%20%E0%A4%A4%E0%A4%BF%E0%A4%AE%E0%A4%BE%E0%A4%B9%E0%A5%80-III%20%20%28%E0%A4%95%E0%A5%81%E0%A4%B2%20%E0%A4%B8%E0%A5%8D%E0%A4%95%E0%A5%8B%E0%A4%B0%20%E0%A4%94%E0%A4%B0%20%E0%A4%B0%E0%A5%88%E0%A4%82%E0%A4%95%29%202026.pdf | PDF, 1 page, bilingual | Per airport, 16 AAI airports in the sample | Listing: Qtr II 2013 (earliest seen) to Quarter-III (July-September) 2026 | Not stated; listing is quarterly | Free, plain link | Downloaded and read with `pdftotext -layout` |
| Customer Satisfaction Survey (CSS), "Overall Score & Rank" and "Parameter-wise Score", per half-year round | Listed on the page above. Sample downloaded: https://www.aai.aero/sites/default/files/traffic_survey_result/%E0%A4%B0%E0%A4%BE%E0%A4%89%E0%A4%82%E0%A4%A1%20I%20%202026%20%28%E0%A4%B8%E0%A5%8D%E0%A4%95%E0%A5%8B%E0%A4%B0%29.pdf | PDF, 1 page, bilingual | Per airport, 63 airports in the sample | Listing: Round IV (July-December) 2013 (earliest seen) to Round I (January-June) 2026 | Not stated; listing is half-yearly | Free, plain link | Downloaded and read with `pdftotext -layout` |

### What is inside

- `downloads/aai-traffic/survey_ACI_ASQ_Q3_2026_total_score_rank.pdf` (97,986 bytes, 1 page). Title on page 1: "ASQ Rating of 16 AAI airports in ACI-ASQ survey for Qtr-3 (Jul-Sep) 2026 over Qtr-2 (Apr-Jun) 2026". Columns: S.No.; Name of the airport; Code; Qtr-3 (Jul-Sep) 2026 ASQ RATING and RANK; Qtr-2 (Apr-June) 2026 ASQ RATING and RANK; Difference of rating Q3 2026 over Q2 2026; Difference in ASQ rating of Qtr 3 2026 over MOU Target. Sample rows, page 1: "PUNE PNQ 4.98 58 4.97 57 0.01 0.30"; "CHENNAI MAA 4.94 66 4.85 87 0.09 0.26"; "Average of AAI airports 4.90 ... 4.88 ... 0.02"; "World average 4.36 ... 4.38 ... -0.02". Footnote: "MOU Targets set for excellent rating for the year 2019-20 which was 4.68 on five points scale are considered."
- `downloads/aai-traffic/survey_CSS_Round1_2026_overall_score_rank.pdf` (732,449 bytes, 1 page). Title on page 1: "Customer Satisfaction Index of Airports for Round-I 2026 vis-a-vis Round-II 2025". Columns: S.NO; Rank; Airport Name; Airport Code; ROUND - I 2026; ROUND - II 2025; Difference between Round- I 2026 and Round- II 2025. 63 numbered rows. Sample rows, page 1: "1 1 KHAJURAHO HJR 4.98 4.99 -0.01"; "60 35 AGATTI AGX 4.06 4.28 -0.22"; "AVERAGE 4.78 4.75 0.03". Footnote: "# Survey could not be conducted due to non-availability of scheduled flights."

### Cold-chain content

- Searched the page text and both PDFs for the same 16 terms as above. Nothing found, including no "cargo" and no "freight".

### Did not open

- Nothing failed on this page.

### Not checked

- Pager pages 2 to 5 of the ACI-ASQ tab and page 2 of the CSS tab, so the listing between 2013 and the first page is not itemised here.
- "Parameter-wise score" files (none downloaded).
- Whether "Hin" links always equal the main link (compared for three pairs only).

### Leads on other domains

- None.

---

## AAI Annual Reports

- Portal link: https://www.aai.aero/en/business-opportunities/investors-annual-reports (menu: Business Info, Annual Reports, AAI)      Checked: 11 Dec 2026, 15:16 (machine clock)
- Result: opened (browser reported 200). 16 plain PDF links, no form. Listed only, not downloaded, as instructed (agent `aai-site` reads them).

### Pages opened

| URL | What is on it |
|---|---|
| https://www.aai.aero/en/business-opportunities/investors-annual-reports | Page title "Investors Annual Reports". A list of 16 annual report links, in the order shown below. |

### Datasets

Listed in page order. Format is PDF by file extension; none was opened, so size, page count and contents are not seen.

| Title on page | Exact URL |
|---|---|
| Annual Report of AAI for FY 2024-25 | https://www.aai.aero/sites/default/files/Final_AAi_Annual%20Report_English_29%20jan.pdf |
| Annual Report of AAI for FY 2023-24 | https://www.aai.aero/sites/default/files/AAI%20AR_2024_ENG_05.12.2024.pdf |
| Annual Report of AAI for FY 2022-23 | https://www.aai.aero/sites/default/files/AAI_AR_2023_ENG_LARGE.pdf |
| Annual Report of AAI for FY 2021-22 | https://www.aai.aero/sites/default/files/AAI_Annual_Report_English_Final.pdf |
| Annual Report of AAI for FY 2020-21 | https://www.aai.aero/sites/default/files/Eng_AAI_Annual_Report_2021_for_web.pdf |
| 25th Annual Report of AAI 2019-20 | https://www.aai.aero/sites/default/files/AAI_Annual_Report_English.pdf |
| Annual Report of AAI 2018-19 | https://www.aai.aero/sites/default/files/annual-report-2018-19.pdf |
| AAI Annual Report 2016-17 | https://www.aai.aero/sites/default/files/AAI%20Annual%20Report%202016-17%20English.pdf |
| 21st Annual Report 2015-2016 | https://www.aai.aero/sites/default/files/ENGLISH-ANNUAL-REPORT15-16-080117.pdf |
| 20th Annual Report 2014-2015 | https://www.aai.aero/sites/default/files/AAI-Annual-Report2014-15English.pdf |
| 19th Annual Report 2013-2014 | https://www.aai.aero/sites/default/files/AAI%20Feedback%20ver%204_0.pdf |
| 18th Annual Report 2012-2013 | https://www.aai.aero/sites/default/files/AR18_English-2012-13-060514.pdf |
| 16th Annual Report 2010-2011 | https://www.aai.aero/sites/default/files/eng_report_2011.pdf |
| 15th Annual Report 2009-2010 | https://www.aai.aero/sites/default/files/Annual_Report_Eng_2009-10.pdf |
| Annual Report of AAI 2007-08 | https://www.aai.aero/sites/default/files/Annual_Report_2007_08_English.pdf |
| 17th Annual Report 2011-2012 | https://www.aai.aero/sites/default/files/AAI_Annual_report_2012_Eng_11jan13.pdf |

- Years not in the list: 2017-18 and 2008-09. Nothing is listed before 2007-08 or after 2024-25.
- The link titled "19th Annual Report 2013-2014" points to a file named `AAI Feedback ver 4_0.pdf`. Not opened, so I cannot say whether it is the report.

### What is inside

- Not seen (not downloaded, by instruction).

### Cold-chain content

- Page text searched for the same 16 terms. Nothing found. The reports themselves were not searched.

### Did not open

- Nothing failed on this page. The 16 PDF links were not tried.

### Not checked

- The 16 report files. The sub-menu "Operational Subsidiaries" (AAI Cargo Logistics & Allied Services Company Limited, Chandigarh International Airport Limited, Deoghar Airport Limited), "MoU between AAI & MoCA" and "Corporate Plan" (https://www.aai.aero/sites/default/files/AAI_CORPORATE_PLAN_2017-26_with_revised_vision_&_mission.pdf) are in the same menu and were left to agent `aai-site`.

### Leads on other domains

- None.

---

## Files produced

- `~/nldsl-digitwin/data-sources/01a-aai-traffic-news.md` (this report)
- `~/nldsl-digitwin/data-sources/aai_traffic_inventory.csv` (738 rows: year, month, document_title, url, form_node_link_on_page, access_as_shown_on_page, downloaded_in_this_session)
- `~/nldsl-digitwin/tools/scratch-aai-traffic/files_still_needed.csv` (the 47 files deliverables 2 and 3 need: 41 freight annexures and the other 6 documents of October 2026)
- `~/nldsl-digitwin/tools/scratch-aai-traffic/year_2017.json` to `year_2026.json` (raw listing per year as read from the page)
- `~/nldsl-digitwin/data-sources/downloads/aai-traffic/` holds only the 2 survey PDFs (about 0.8 MB in total)
- NOT produced: `aai_freight_by_airport.csv`

## Counts

- Page views: 18 (9 different addresses, plus 9 year-picker views of the Traffic News page). Files downloaded: 2.
- Network failures: 0. Redirected to a login page: 2. Addresses not tried because of the form: 738.

## Addendum, 11 Dec 2026 (evening): files obtained after the team lead submitted AAI's form

The team lead filled in and submitted AAI's download form himself (name, email, one-time code, country, organisation, purpose). The page then showed the direct file links. The 47 files in `tools/scratch-aai-traffic/files_still_needed.csv` were downloaded one at a time into `downloads/aai-traffic/`; 46 arrived first time and `Oct2k26Annex4.pdf` on a retry. All 47 are valid PDFs.

- `aai_freight_by_airport.csv`: 13,025 rows from 41 freight annexures (January 2024 to October 2026, plus each March from 2017 to 2023). Columns: year, month, section (international / domestic / total), airport group as printed, airport as printed, freight this month, freight same month previous year, unit as printed (MT), source file, check against printed totals.
- Check of row sums against the totals printed in each PDF: 27 files match exactly; 6 match within rounding (differences of 0.3 to 0.4 tonnes that are in the source); 8 do not match: March 2017, 2018, 2019, 2022, 2023 and January, February, March 2024. These use the older page layout with extra subtotal lines; whether the mismatch is in my check or in the rows is not established, so treat those months as unverified. Nothing was adjusted to fit.
- Ahmedabad appears exactly once per section in all 41 months. October 2026: 10,646.2 t international + 7,106.0 t domestic = 17,752.2 t total, as printed.
- Cold-chain search across the text of all 47 files (perishable, pharma, cold storage, cold chain, reefer, refrigerated, temperature, commodity, vaccine): no match. The freight annexure has no commodity split.
- AAI's disclaimer still applies: no reproduction or distribution without AAI's prior approval.

## Addendum, 12 Dec 2026: re-check of the freight table (replaces the check result in the 11 Dec addendum)

Two parser faults were fixed: in the older layout the combined table ("TOTAL(INTL+DOM) FREIGHT") had been filed under "domestic", and in March 2018 two subtotal lines had been counted as airports. The table now has 13,012 rows from 41 files. The check is now: sum of airport rows per section against the grand total printed in the same PDF.

- 15 files: exact.
- 21 files: within 1 tonne (rows are printed to 0.1 t, about 340 rows per section).
- January, February, March 2024, international section: rows are 95, 103 and 186 t below the printed grand total. In these PDFs the international table prints only a subtotal for the domestic and state-government/private airport groups (96 t in January 2024) and lists no airports under them, so those tonnes have no airport row. Domestic and total sections of the same files are within 3 t.
- March 2017, total section: rows are 3 t below the printed grand total. Cause not established.
- July 2026: the grand total line of the combined table could not be read from the text; the international and domestic sections match, and the rows of the combined table sum to exactly international + domestic (372,264.7 t).
