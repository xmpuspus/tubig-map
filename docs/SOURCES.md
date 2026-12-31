# Sources and provenance

Every number the site shows, where it comes from, and how much to trust it.
Fuller research files: the three-scale fact-check this project grew out of
(global/US/PH evidence, 2026-07-19) lives outside the repo; the PH-relevant
subset is restated here with links.

## Golf layer

- Polygons: OpenStreetMap, `leisure=golf_course` inside the PH admin boundary,
  fetched via Overpass (`pipeline/fetch_golf.py`, re-runnable). 138 features,
  108 named, ~6,700 ha total. OSM is crowd-sourced and incomplete: Valley Golf
  and Country Club (Cainta/Antipolo) is missing entirely, so the DENR-13 render
  as 12 mapped courses plus one named gap. Course counts elsewhere range 75-175
  (IBON/NWRB 2010: 75 major courses; Wikipedia list: ~150; directory scrape:
  175). No government census of golf facilities exists.
- Area sanity check: 138 OSM polygons average 48.6 ha; the 2010 NWRB figure
  implies 50 ha per course (3,750 ha / 75 courses). Independent sources, same
  ballpark.
- DENR-13: the 13 courses ordered to conserve water, DENR directive, May 2024.
  Source: GMA News, 2024-05-07 (verified 2026-07-20):
  https://www.gmanetwork.com/news/topstories/metro/905945/denr-golf-courses-el-nino/story/
  Names: Camp Aguinaldo, Veterans, Army-Kagitingan, Villamor, Club Intramuros,
  Philippine Navy, Wack-Wack, Manila Golf, Valley, Sun Valley, Alabang,
  Foresthills, Eastridge.

## Golf water rates (both shown, neither endorsed)

- NWRB estimate as cited by IBON Foundation, April 2010: 51.84 m3/hectare/day
  (75 courses, 3,750 ha, 194,400 m3/day nationwide).
  https://www.ibon.org/as-el-nino-threatens-irrigation-supply-water-used-by-golf-courses-can-supply-1500-has-of-rice-paddies-per-day/
- MWSS deputy administrator Jose Dorado Jr., April 2023: 700-1,400 m3/month
  per course from deep wells or piped supply.
  https://www.philstar.com/headlines/2023/04/28/2262290/mwss-regulate-water-use-carwash-pools-golf-courses
- These conflict by 1-2 orders of magnitude (the 2010 rate implies ~2,600
  m3/day for a 50 ha course; the 2023 figure is 23-47 m3/day per course). No
  source reconciles them. The site presents both and labels the conflict.

## Data center layer

- Sites: hand-curated from operator press and reporting (see per-site `source`
  property in `data/data_centers.geojson`); coordinates geocoded via Nominatim
  with per-site precision labels, except two OSM-mapped buildings (VITRO
  Paranaque, DITO CO64). OSM's telecom=data_center tag in the PH is otherwise
  mistagged ISP shops and was not used.
- Capacity contradiction, disclosed not smoothed: "current" PH data center
  capacity claims in 2025-2026 range from ~48-89 MW (PCIJ) through 73 MW
  operational (Cushman & Wakefield) to ~150-500 MW (DCPH industry association,
  via Philstar Feb 2026). MW figures on the map carry their source.
- In this 14-site snapshot, `dc_disclosures` counts records containing WUE.
  Only NARRA1 qualifies. The two STT GDC entries mention rainwater harvesting
  without volumes. Eleven blank entries mean unknown water use. These are
  snapshot counts, not an inventory of current operator disclosures.
- The [original record source](https://datacentremagazine.com/company-reports/digital-edge-data-centre-sustainability-front-and-centre)
  is retained for provenance. WUE expresses liters of water per kWh of IT energy.
  Digital Edge [expected 1.355 L/kWh at optimal operating temperature](https://resources.digitaledgedc.com/news/digital-edge-announces-availability-of-its-first-data-center-in-the-philippines)
  on December 7, 2022. Its [November 6, 2026 article](https://resources.digitaledgedc.com/blog/water-usage-effectiveness-and-ai-water-use)
  lists a design WUE of 1.082 L/kWh. This later context does not replace the
  snapshot value. The two specifications cannot establish actual withdrawals,
  a measured change in water use or savings.

## Moratorium and water-stress context

- NWRB deep-well restriction areas. CORRECTED 2026-07-20. Until that date this
  project drew Metro Manila, Bulacan, Cavite, Rizal and Laguna as whole
  provinces, sourced from legal commentary
  (https://www.lawyer-philippines.com/articles/moratorium-on-deep-wells-in-the-philippines).
  That article says only that restrictions apply "especially in Metro Manila and
  nearby provinces (e.g., Bulacan, Cavite, Rizal, Laguna)", cites no resolution
  number, and claims no province-wide coverage. Hardening it into five province
  polygons roughly doubled every co-location count on the site.
  The best available primary evidence is the Supreme Court's quotation of NWRB
  Resolution No. 001-0904 in First Mega Holdings Corp. v. Guiguinto Water
  District, G.R. No. 208383, 8 June 2016 (786 Phil. 746):
  https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/4/62095
  "the NWRB had imposed a total ban on deep water drilling in Metro Manila, as
  well as Guiguinto, Bocaue, Marilao, and Meycauayan in Bulacan, and Dasmarinas
  in Cavite to prevent over-extraction of ground water."
  CORRECTED AGAIN 2026-07-20 after obtaining the primary PDF: 001-0904 is titled
  "Policy Recommendations for Metro Manila Critical Areas" and is not a ban but a
  permit-processing policy, and it names eight sub-city critical areas, not Metro
  Manila entire. The layer carries the sixteen designated LGUs with status
  "designated", plus Metro Manila entire and Rizal with status "reported" as the
  wider extent later coverage describes. Laguna is dropped: no source names it. nwrb.gov.ph returns 403 to automated fetches, but the Internet
  Archive holds the full NWRB board-resolution set. The two resolutions this
  map relies on are committed as PDFs in docs/sources/:
  Res. 001-0904 (2004, the critical-area designation) and Res. 003-0109 (2009,
  the golf-specific water-permit regime).
- NWRB Resolution 05-0925 (Sept 2025): telemetered meters required for
  industrial/municipal permits >= 10 L/s. The dataset that would settle this
  map's question, not yet published.
- The [2009 NWRB resolution](sources/NWRB_Res_003-0109_golf_2009.pdf)
  (003-0109, January 21) addressed golf courses in critical areas. It set
  turfgrass water allocations and deep-well metering and reporting rules,
  restricted new wells and provided for closure in specified cases. Its
  current status has not been verified.
- The count comes solely from May 2024 DENR Bulletin No. 4 as reported by
  [The Philippine Star, May 8](<https://www.philstar.com/nation/2024/05/08/2353436/save-water-13-golf-courses-metro-manila-told/amp>).
  Its list covers 13 golf courses and 0 data centers. The two golf records
  cannot establish a nationwide count of water directives. The
  [PCIJ article](https://pcij.org/2026/01/11/data-centers-raise-concerns/)
  describes power concerns and cannot establish the scope of water oversight.
- DENR-EMB CALABARZON issued [ECC-R4A-2024-07-0083, page 3](https://eiais.emb.gov.ph/internal/Secured/Uploads/ECC/0d0cd1da-72b8-4b47-8019-4a9688e8c3cf.pdf#page=3)
  on January 3, 2025 for ePLDT’s VITRO Sta. Rosa data center expansion.
  The certificate is a planning tool. [Condition 3, page 5](https://eiais.emb.gov.ph/internal/Secured/Uploads/ECC/0d0cd1da-72b8-4b47-8019-4a9688e8c3cf.pdf#page=5)
  requires a drainage system and a wastewater treatment facility for effluents.
  This facility-specific condition is separate from a drought directive.
  The certificate grants no groundwater permit and establishes neither
  actual withdrawals nor compliance.

## Stay-green measurement (this project's own computation)

- Sentinel-2 L2A harmonized, Cloud Score+ mask (cs_cdf >= 0.65), NDVI medians
  at 10 m, Feb-Apr windows: 2019-2023 pooled baseline, Feb-Apr 2024 and
  Feb-Apr 2026. For each course, subtract the 30-300 m ring median
  (excluding all golf land) from the interior median (20 m inward buffer).
  Subtract the baseline gap from each window’s gap. The legacy field
  `irrigation_signal` stores relative greenness change for 2024. It cannot
  identify irrigation. Method and thresholds: `pipeline/ndvi_anomaly.py`.

## July 2026 water shortage

The Angat readings provide historical context only. The Feb-Apr 2024 and
Feb-Apr 2026 satellite windows both predate the July events described here.

- [Philstar, July 20, 2026](https://www.philstar.com/nation/2026/07/20/2543243/mwss-water-allocation-reduced-anew)
  reported the previous day’s Angat level (152.85 m on July 19, 2026) and the
  NWRB cut in the MWSS allocation from 48 to 46 cubic meters per second for
  July 16 to 30, 2026.
- [Metro Pacific Water](https://metropacificwater.com/newsroom/sjdm-lgu-races-against-time-to-cushion-el-nino-impact-as-angat-dam-hits-historic-low-of-152-19-meters)
  quoted an MWSS official citing a lower level of 152.19 m on July 21, 2026.
- PAGASA publishes [dam levels](https://www.pagasa.dost.gov.ph/flood) and dated
  [El Niño and La Niña advisories](https://www.pagasa.dost.gov.ph/climate/el-nino-la-nina/advisories).
  These links are for updates. The map does not fetch these reports.
- NWRB Resolution 05-0925 telemetry deadline was 2025-12-31. No compliance
  data, audit or dataset published as of 2026-07-20. Confirmed by search, a
  negative result rather than a citation.

## Statistical method for the group comparisons

Findings 11 to 15 in docs/FINDINGS.md use permutation tests, not parametric
t-tests, because the signal distribution is skewed and several groups are
small (n = 2 for Bulacan, n = 6 for Rizal, n = 11 vs 5 for the within-Metro
Manila comparison). 20,000 resamples, seed 20260720. Paired comparisons use
sign-flip permutation on the differences; two-group comparisons shuffle the
labels. Scripts committed as `analysis/ndvi_cuts.py` and `analysis/verify_confounders.py`.
No scipy dependency was added.

The Feb-Apr 2026 columns were already produced by `pipeline/ndvi_anomaly.py`
and sat unused. `pipeline/build_summary.py` derives `gap_latest` and
`signal_2026` from them arithmetically, so the 2026 comparison required no new
Earth Engine call.

Confounder checked and cleared: if the control rings had browned or urbanised
between the 2019-2023 base and 2026, the 2026 signal would rise with no change
in irrigation. Rings moved -0.0007 (p = 0.85) and courses +0.0039 (p = 0.47),
so neither shifted materially.

## Comparisons withdrawn after checking

- Named versus unnamed Metro Manila courses on `gap_base` (+0.3436 vs +0.2306,
  p = 0.023) was drafted as a location control for finding 12 and then pulled.
  The five unnamed Metro Manila polygons measure 0, 1, 2, 4 and 27 hectares, so
  four of the five are driving ranges or slivers whose NDVI is mostly edge
  pixels. There is no usable within-Metro-Manila control group at n = 8 vs 1
  once the size filter is applied. Check: `analysis/check_sliver_sensitivity.py`.
- What `gap_base` cannot do: separate "conspicuously green because heavily
  irrigated" from "conspicuously green because the surroundings are concrete".
  Both produce a large persistent gap. Any statement that the DENR-named
  courses are or are not heavier water users would be a volume claim, and per
  docs/DECISIONS.md the volume comparison stays uncomputable.
- In 2024, the gap fell by at least 0.03 NDVI for 46 courses and rose by
  at least 0.03 for 28 across all 138. Among 85 courses of at least 20
  hectares, the counts were 28 and 19.

## Data center pin precision, and what it forbids

11 of the 14 tracked sites are geocoded to city, district or campus level;
three are building-precision (VITRO Paranaque, Reliance IT Center, DITO CO64).
An earlier version of this file said "exactly one", which came from matching
the precision field exactly against "building" while the actual values read
"building (OSM way 553651276)". The same error reached two other documents. A nearest-neighbour
computation therefore returns physically meaningless results, including 0.00 km
between Equinix MN3 and Club Intramuros because a city centroid happens to fall
inside that polygon. No claim about physical adjacency between data centers and
golf courses appears on the site. Co-location is asserted only at the level of
the five moratorium areas, which are large enough that centroid error cannot
flip the answer.

## Known systematics in the Sentinel-2 series

- **Processing baseline discontinuity.** ESA changed the L2A processing
  baseline on 2022-01-25, adding a radiometric offset to reflectance. The
  2019-2023 pooled baseline window straddles that change while the 2024 and
  2026 windows sit wholly after it, so the baseline mixes two calibrations and
  the comparison windows do not. NDVI is a normalised ratio and cancels much of
  a uniform offset, but not all of it, and this is not corrected here. It is a
  systematic that pushes on the baseline, which is one more reason the
  single-season contrast against that baseline is not trustworthy per course.
- **Edge-only polygons.** A 20 m inward buffer is applied to keep boundary
  pixels out. On five polygons under about 0.2 ha it removes the whole shape and
  the pipeline falls back to the raw polygon, so those rows are measured
  entirely on mixed edge pixels. They are flagged with `edge_only` in
  data/ndvi_anomaly.csv, and they are already excluded from the published table
  by the 20 ha floor.
- **The ring changes the comparison.** Differencing reduces the spread of the
  2024 measure by about 1.5 percent. In 45 of 138 rings greenness increased
  relative to baseline. Course interiors are 61% grass while rings are 52%
  tree cover and 23% built-up, so land cover can affect both the gap and its change.
- **No asset version pin.** Earth Engine reprocesses collections. This project
  records the run date of each pipeline output in data/PROVENANCE.json but does
  not pin an immutable asset version, so a re-run can legitimately differ from
  the committed CSVs.

## Uncertainty and comparison windows

- Observation counts. pipeline/ndvi_quality.py records, per course and per
  control ring, the per-pixel count of unmasked Sentinel-2 observations and the
  temporal NDVI spread behind every median, using the same geometries and the
  same Cloud Score+ mask as the main pipeline (it imports them, so they cannot
  drift). Median 15.9 valid observations per pixel for Feb-Apr 2024 against
  54.2 for the pooled 2019-2023 baseline; 32 courses under ten; minimum 5.6.
- Intervals. analysis/uncertainty.py turns those into a standard error per
  median (1.2533 * sd / sqrt(n)) and propagates four of them into the signal.
  Two modelling choices are stated in that file's docstring and they push in
  opposite directions: the four medians are treated as independent, which
  widens the interval, and each course is treated as one effective spatial unit
  rather than thousands of pixels, which also widens it. The result is an upper
  bound on uncertainty from temporal sampling only. It does not cover
  geolocation, BRDF, atmospheric correction residual, or the control ring's
  land-cover mismatch.
- PAGASA’s [March 9, 2026 final La Niña advisory](https://www.pagasa.dost.gov.ph/press-release/201)
  announced a return to ENSO-neutral levels during the imagery window.
  Its [April assessment, page 1](https://pubfiles.pagasa.dost.gov.ph/pagasaweb/files/climate/monthlyclimateassessment/MCAO_ENAlert_05072026_OS.pdf#page=1)
  reported meteorological drought in 15 Luzon provinces despite neutral
  Pacific conditions. The regional index and provincial assessments do not
  establish course-level drought or irrigation.
- The same threshold was crossed by 20.3% in Feb-Apr 2024 and 29.0% in
  Feb-Apr 2026. The historical field names in `analysis/empirical_null.py`
  and the summary describe a comparison, without a verified negative sample.

## Disclaimer

All data sourced from public records and public satellite imagery (OSM, DENR
and MWSS statements as reported, operator disclosures, Copernicus Sentinel-2).
This tool computes statistical indicators only. Patterns may have legitimate
explanations. Specific claims about any facility require independent
verification.
