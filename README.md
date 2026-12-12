# NLDSL DigiTwin Grand Challenge: data source research (private)

Research notes on the public logistics data sources listed for the NLDSL DigiTwin Grand Challenge 2026, with what each source actually returned when opened (December 2026).

- `data-sources/INDEX.md`: start here. One table of every source, what opened, what did not.
- `data-sources/01a` to `07`: detailed notes per source group. `02-ulip-and-ldb.md` describes ULIP API documents that NLDSL marks proprietary.
- `data-sources/aai_traffic_inventory.csv`: list of AAI monthly traffic documents (links only).
- `data-sources/aai_freight_by_airport.csv`: freight by airport and month, merged from 41 AAI monthly freight annexures (January 2024 to October 2026, plus each March from 2017 to 2023). Tonnes, as printed. Each row names its source PDF and how the file checked against its printed grand totals.
- `stage2-form-questions.md`: the Stage 2 form questions and word limits.
- `tools/`: helper scripts used for the browsing and for parsing AAI freight annexures.

Keep this repository private. AAI asks for its approval before its data is reused or redistributed, and the ULIP documents are marked proprietary.

Not included: the downloaded third-party files (about 284 MB, kept on the local machine).

Rule followed throughout: nothing is assumed. A link that did not open is listed as not opened.
