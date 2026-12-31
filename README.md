# TUBIG-MAP

Who competes for Metro Manila's groundwater. Philippine golf courses and data
centers mapped over the areas NWRB designated critical for groundwater.
Sentinel-2 imagery shows differences in greenness. It cannot tell us
which courses irrigated or how much water they used.

![tubig-map flythrough](docs/hero.gif)

Explore the groundwater case study at https://tubig-map.vercel.app

## Why this exists

"Data centers use a lot of water, but golf courses use way more" went viral in
2025-2026. Checked properly it holds at the US and global scale, but the real gap is about
4-6x once you count the water the same way on both sides, well below the 25-30x
in the posts, and it is closing fast with the AI buildout.

The Philippine records here focus on golf. NWRB Resolution 003-0109 (2009)
addresses golf courses in critical areas. In May 2024, DENR Bulletin No. 4
covered 13 golf courses and 0 data centers. Those counts apply only to that
bulletin. The two official golf water figures differ by one to two orders
of magnitude, so a comparison of total water use remains out of reach.

So this project maps both industries on the restricted ground they share, and
measures the part that can be measured from orbit.

## Findings

The full set with sources is in [docs/FINDINGS.md](docs/FINDINGS.md). The
adversarial review that produced most of them is in
[docs/DOUBT-LOOP.md](docs/DOUBT-LOOP.md). The short version.

- **What crossed the threshold?** Among 138 courses, the course-minus-ring
  greenness gap rose by at least 0.03 NDVI from the pooled 2019-2023 baseline
  for 20.3% in Feb-Apr 2024 and 29.0% in Feb-Apr 2026. These percentages
  describe imagery. We withdrew the course rankings.
- **Weather varied locally.** PAGASA [announced the end of La Niña](https://www.pagasa.dost.gov.ph/press-release/201)
  on March 9, 2026. Its [April assessment](https://pubfiles.pagasa.dost.gov.ph/pagasaweb/files/climate/monthlyclimateassessment/MCAO_ENAlert_05072026_OS.pdf#page=1)
  reported meteorological drought in 15 Luzon provinces despite ENSO-neutral
  conditions in the tropical Pacific. Neither report establishes drought or
  irrigation at a particular course.
- **The comparison depends on land cover.** Courses are 61% grass, while
  their 30-300 m rings are 52% tree cover and 23% buildings. Comparing turf
  with nearby grassland instead gives a between-window shift of -0.0005 NDVI
  (cluster p = 0.95). Across 115 courses the baseline gap is about +0.080.
  A gap also appears in the monsoon. Species, mowing, fertiliser and watering
  could all contribute.
- **The DENR-named courses look greener mostly because of where they sit.** They
  stand out against their surroundings more than other courses (+0.280 against
  +0.058), but their surroundings are 58% built-up against 19% for the rest.
  Account for the concrete and the gap shrinks to +0.073.
- **The map's water-restriction areas were wrong, and are now right after three
  tries.** NWRB Resolution 001-0904 covers eight critical areas in sixteen towns
  and cities. That is far smaller than the five whole provinces, or all of Metro
  Manila, that earlier versions drew. Inside the real areas sit 14 golf courses and 4 of the
  14 data centers, against 45 and 11 when the map drew whole provinces.
- **1 of 14 data center records includes WUE.** The snapshot has one
  NARRA1 specification, two unquantified rainwater harvesting notes and
  11 records without water information. Missing values do not mean zero use.
  [Digital Edge’s dated specifications](docs/SOURCES.md#data-center-layer)
  cannot establish actual volumes or savings. Separately, the
  [VITRO Sta. Rosa expansion certificate](https://eiais.emb.gov.ph/internal/Secured/Uploads/ECC/0d0cd1da-72b8-4b47-8019-4a9688e8c3cf.pdf#page=5)
  requires drainage and a wastewater treatment facility. It establishes
  neither actual withdrawals nor compliance. See [sources](docs/SOURCES.md).

## July 2026 water shortage

The Feb-Apr 2024 and Feb-Apr 2026 images show vegetation greenness. Neither
window covers the July shortage. The map does not track live water conditions.

[Philstar reported](https://www.philstar.com/nation/2026/07/20/2543243/mwss-water-allocation-reduced-anew)
that Angat Dam’s water level was 152.85 m on July 19, 2026. The NWRB reduced
the MWSS allocation from 48 to 46 cubic meters per second for July 16 to 30, 2026.
For updates, see PAGASA’s [dam levels](https://www.pagasa.dost.gov.ph/flood) and
[El Niño and La Niña advisories](https://www.pagasa.dost.gov.ph/climate/el-nino-la-nina/advisories).

## What the measurement is (and is not)

For each window, subtract the surrounding ring’s median NDVI from the
course’s median NDVI, then subtract the corresponding pooled baseline gap.
A positive result can arise even when the course browns, if the ring browns
more. Five designs explored greenness, moisture, temperature, seasonal
trajectory and grass matching. None has course-level validation against
rainfall and irrigation records. See [findings 8–14](docs/FINDINGS.md).

## Data

| Layer | Source | Notes |
|---|---|---|
| Golf courses (138) | OSM `leisure=golf_course` via Overpass | ~6,700 ha, and Valley Golf, one of the DENR-13, is missing from OSM |
| Data centers (14) | Compiled by hand from operator press | Per-site source URL and pin-precision label |
| Restriction areas (18) | OSM admin boundaries | 16 LGUs designated in NWRB Res. 001-0904, plus Metro Manila entire and Rizal as reported extents |
| NDVI gap change | Sentinel-2 L2A + Cloud Score+ | `pipeline/ndvi_anomaly.py`, descriptive comparison |
| Moisture, thermal, trajectory | Sentinel-2 B8A/B11, Landsat ST_B10 | `ndmi_anomaly.py`, `lst_anomaly.py`, `ndvi_subseasonal.py` |
| Ring land cover | ESA WorldCover v200 | `pipeline/ring_landcover.py`, why the ring is not a control |
| Grass-matched control | WorldCover grass + Sentinel-2 | `pipeline/matched_control.py`, the one surviving result |
| Observation counts | Sentinel-2 scene counts per polygon | `pipeline/ndvi_quality.py` |

Provenance for every number is in [docs/SOURCES.md](docs/SOURCES.md).

## Reproduce

```bash
python3.12 -m venv .venv && .venv/bin/pip install -r requirements.txt
make data      # OSM golf + curated data centers + restriction areas
make ndvi      # Earth Engine measurement (needs an EE account or SA key)
make quality   # per-course observation counts
make summary   # site/data/summary.json + layer copies
make e2e       # offline checks plus a claims-verify pass, both must pass
make serve     # local map at http://localhost:8737
```

For Earth Engine auth, place a service-account JSON at `.ee-key.json` (gitignored)
or run `earthengine authenticate`.

## Disclaimer

All data sourced from public records and public satellite imagery
(OpenStreetMap, DENR and MWSS statements as reported, operator disclosures,
Copernicus Sentinel-2). This tool computes statistical indicators only.
Patterns may have legitimate explanations. Specific claims about any facility
require independent verification.

Basemap by CARTO and OpenStreetMap contributors. Contains modified Copernicus
Sentinel data (2019-2026).
