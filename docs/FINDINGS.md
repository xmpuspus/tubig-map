# Findings

Every number here is computed by the pipeline or carries a source in
docs/SOURCES.md. Bases are stated because basis-mixing is how this debate
usually goes wrong.

## The meme, corrected

1. Golf really does out-drink data centers, but the honest multiplier is
   4-6x, not the 25-30x that circulates. On a matched consumption basis
   (direct plus electricity-embedded water on the data center side, consumptive
   fraction on the golf side), US golf uses roughly 4-6x the water of all US
   data centers, and the global ratio lands in the same band. The viral 25-30x
   compares golf's full irrigation withdrawal against data centers' on-site
   cooling only. Sources: GCSAA/USGA 2024 survey; LBNL 2024; IEA 2025;
   Construction Physics re-derivation.
2. The gap is closing. US data center water demand is growing on the order of
   20 percent a year with the AI buildout while golf's has fallen 31 percent
   since 2005. One analysis projects a US crossover around 2026-2028; it is a
   single source and methodology-dependent, but the direction is corroborated
   everywhere.
3. The evidence quality points the other way from the outrage. The data center
   numbers are fresh and transparently derived. Golf's global headline figure
   is a roughly 20-year-old estimate with no recoverable methodology that
   nobody has re-measured. The louder conversation sits on the better data.
4. On drinking water specifically, the meme understates data centers. Golf
   irrigates substantially from recycled and effluent water; data centers
   mostly draw treated potable supply, concentrated on single utility
   connections (Loudoun County data centers take nearly 10 percent of county
   water as drinking-quality supply).

## Philippine water records

5. NWRB Resolution 003-0109 (2009) addressed golf courses in critical areas.
   In May 2024, DENR Bulletin No. 4 covered 13 golf courses and 0 data centers.
   The count describes that bulletin alone. Separately, the VITRO Sta. Rosa
   expansion certificate requires drainage and a wastewater treatment facility.
   This project condition provides no measure of withdrawals or compliance.
   See [the records and their limits](SOURCES.md).
6. The volume comparison is uncomputable here. The two official golf rates
   conflict by one to two orders of magnitude (NWRB-cited 2010 vs MWSS 2023),
   and the 14-site snapshot contains one WUE figure, two unquantified rainwater
   harvesting notes and 11 unknowns. [NARRA1’s expected and design values](SOURCES.md#data-center-layer)
   do not establish measured water use or savings.
7. Both industries sit on the same restricted ground, though far less of each
   than this project first claimed. NWRB Resolution 001-0904 designates eight
   critical areas covering sixteen LGUs in Bulacan, Metro Manila and Cavite.
   Inside them: 14 mapped golf courses (891 ha) and 4 of 14 tracked data center
   sites. Counting the wider extent later reporting describes, all of Metro
   Manila plus Rizal, gives 21 courses and 7 sites. This layer was corrected
   three times on 2026-07-20, from five whole provinces to Metro Manila entire to
   the designated LGUs, and got smaller each time: the counts started at 45
   courses and 11 sites. See the geography findings below.

## Satellite comparisons and their limits

Sentinel-2 NDVI inside each course minus NDVI in its 30-300 m ring,
relative to the pooled Feb-Apr 2019-2023 gap. The ring is 52% tree cover
and 23% built-up while the interior is 61% grass. Land cover can affect
the contrast even when water use is unknown.

8. The 0.03 NDVI threshold was crossed by 28 of 138 courses (20.3%) in
   Feb-Apr 2024 and 40 (29.0%) in Feb-Apr 2026. Standard deviations were
   0.0658 and 0.0639 respectively. The original site highlighted 28 and
   omitted 40. Neither window provides verified course-level drought or
   irrigation observations (see finding 21). We withdraw the course ranking
   and the interpretation of 28 as courses that stayed green and 13 as
   courses that subsequently reverted.
   Script: analysis/empirical_null.py.

9. NDMI uses Sentinel-2 B8A and B11 with the same geometries, mask,
   windows and threshold. The shares were 15.9% in 2024 and 21.0% in
   2026 (-5.1 percentage points, compared with -8.7 for NDVI). The indices
   correlate at +0.88 and share 12 of their 15 highest values by course.
   Agreement between indices cannot validate water use. Pipeline:
   pipeline/ndmi_anomaly.py, comparison: analysis/index_shootout.py.

10. Landsat Collection 2 surface temperature showed extra relative cooling
    for 29.9% of courses in 2024 and 32.1% in 2026 (-2.2 percentage points).
    Pipeline: pipeline/lst_anomaly.py.

11. The slope of the course-minus-ring gap across February, March and April
    composites gives differences of -4.4 to -7.4 percentage points (2024
    minus 2026) across the thresholds tested. Its correlation with the
    seasonal median statistic is +0.03.
    Pipeline: pipeline/ndvi_subseasonal.py, test: analysis/subseasonal_test.py.

12. The grass comparison uses ESA WorldCover grassland pixels in a 1 km
    ring excluding golf land. It covers 115 courses. Soil, rainfall and
    management may still differ.

    - The pooled baseline gap is +0.0801 NDVI (cluster p below 0.0001).
      This comparison cannot separate irrigation from other management.
    - Threshold shares were 33.0% in 2024 and 38.3% in 2026, a difference
      of -5.3 percentage points using the displayed rates.
    - The between-window shift was -0.0005, cluster
      p = 0.95, against -0.0194 and p = 0.024 on the old annulus. The population interpretation
      remains withdrawn.

    Pipeline: pipeline/matched_control.py, test: analysis/matched_test.py.

13. WITHDRAWN by findings 11 and 12. The thermal channel was published as
    independent corroboration of the population result: courses 0.046 K cooler
    than their surroundings in the pooled baseline and 0.068 K warmer in 2024.
    The 2024 minus 2026 comparison gave +0.343 K (cluster p = 0.022), with the per-course thermal and
    NDVI signals correlating -0.610. Every one of those numbers is differenced
    against the same 300 m ring, which is 52 percent tree and 23 percent
    built-up, so the thermal result inherits the same land-cover confound:
    rooftops heat differently from grass. Measured from the pooled baseline
    instead, the move is 0.114 K and not significant (cluster p = 0.35). Retained
    here rather than deleted, because it was published on the site and readers
    saw it.

14. WITHDRAWN by findings 11 and 12. This was the project's surviving
    population result: across 138 courses the mean signal was -0.0148 in
    2024 against +0.0046 in 2026, a paired shift of -0.0194,
    published at cluster p = 0.0231 after a 12.8-fold spatial-independence
    penalty. It replicated in the independent 2019 El Nino season, and the
    baseline choice could not move it.

    It does not survive the ring's land cover. Restricting to courses whose ring
    is at least 70 percent vegetation the shift falls to -0.0104 (cluster
    p = 0.35), and rebuilding the control from grassland pixels only gives
    -0.0005 (cluster p = 0.95). The 2019 comparison also used the mixed
    ring. Finding 12 describes a baseline greenness gap, whose magnitude
    depends on the choice of comparison land.

## Group comparisons (2026-07-20)

Computed from the same committed table, no new Earth Engine call: the
Feb-Apr 2026 columns were already in `data/ndvi_anomaly.csv` and unused.
Group differences are permutation-tested (20,000 resamples, seed 20260720)
rather than assumed. Three corrections applied after the 2026-07-20 doubt round:

- **Multiplicity.** This project computes 21 tests across its scripts. At that
  family size the uncorrected family-wise error rate is 0.66 and a Bonferroni
  threshold is p = 0.0024. Each finding below states whether it clears it.
- **Spatial independence.** Courses cluster: single-linkage at 10 km gives 60
  groups for a nominal n of 138, and Moran's I on the signal is +0.17
  (p = 0.016) at 10 km, +0.57 on inverse distance (p = 0.0008). The honest
  effective sample size is 60 to 99, not 138. Group tests that matter are
  re-run shuffling whole clusters.
- **Resolution floor.** 20,000 permutations cannot resolve below about 5 in
  100,000, so anything smaller is reported as a bound rather than a value. Scripts: `analysis/ndvi_cuts.py`, `analysis/verify_confounders.py`.

15. Across all 138 measured courses the mean 2024 change in the NDVI gap
    was -0.0148 and the median -0.0079, with 40.6 percent positive.
    The gap decreased by at least 0.03 for 46 courses and increased by
    that margin for 28. Among 85 courses of at least 20 hectares the counts
    were 28 and 19. The direction holds in both groups, with a caveat:
    a block bootstrap over the 60 spatial clusters puts P(browned <= stayed) at 0.111 for the >= 20 ha
    subset against 0.031 for all 138. The full-population version is the one to
    quote.

16. In the pooled baseline the DENR-named courses stand out
    against their surroundings by an NDVI gap of +0.2797, against +0.0581 for
    every other mapped course (permutation p < 0.0001). Much of that is
    location: Metro Manila courses average +0.3083 against +0.0507 elsewhere.
    The 2024 change in the gap did not differ significantly between named
    and unnamed courses (p = 0.70).

    What this does not support: any claim that the named courses use less water
    than unnamed ones, or that the selection was unjustified. A persistent
    greenness contrast is equally consistent with heavier year-round irrigation
    and with simply being green land in a dense city, and gap_base cannot
    separate those two. The volume comparison remains uncomputable.

    An earlier draft of this finding controlled for location by comparing named
    against unnamed Metro Manila courses (+0.3436 vs +0.2306, p = 0.023). That
    comparison was withdrawn: the five unnamed Metro Manila polygons are 0, 1,
    2, 4 and 27 hectares, so four of the five are driving ranges or slivers and
    the group is not a usable control. See analysis/check_sliver_sensitivity.py.

17. WITHDRAWN by finding 8. Of the 28 courses above the 2024 threshold,
    13 fell below it in 2026 and 15 remained above. The group mean fell
    from +0.0675 to +0.0439 (paired permutation p = 0.0044). Selecting
    extreme 2024 values makes regression toward the mean a concern.
    The average ring change from baseline to 2026 was -0.0007 (p = 0.85).

18. WITHDRAWN by findings 8 and 22. The area rollup was computed over five
    whole provinces that are not the restricted geography, and it ranked areas
    by an unvalidated per-course statistic, on groups as small as
    n = 2. Nothing in it survives both corrections. The one part that does
    survive is the null it was published with: being inside a restricted area
    does not predict the signal (inside -0.0123 vs outside -0.0160, p = 0.76).

19. WEAKENED to the point of withdrawal. Larger courses show a stronger signal,
    Spearman r = 0.246 between hectares and 2024 signal (permutation p = 0.0030,
    n = 138). That p clears a Bonferroni threshold for a 10-test family but not
    for the full 21-test family this project ran (threshold 0.0024), the
    correlation explains 6 percent of rank variance, and the underlying
    per-course signal lacks ground truth (finding 8). Not published on the
    site.

Not published, and why: a naive nearest-neighbour computation puts one data
center 0.00 km from a golf course, inside the polygon. That site has a
city-level geocode. 11 of 14 data center pins are city, district or campus
centroids and three are building-precision (VITRO Paranaque, Reliance IT
Center, DITO CO64), so no claim about physical
adjacency between the two industries is supportable from this data. Only
co-location at the level of the restricted area is stated.

## July 2026 context and the earlier imagery

20. Angat Dam’s level was 152.85 m on July 19, 2026. The NWRB cut the
    MWSS allocation from 48 to 46 cubic meters per second for July 16 to 30,
    2026. Neither imagery window covers July. See [sources](SOURCES.md).
21. On [March 9, 2026](https://www.pagasa.dost.gov.ph/press-release/201) PAGASA announced
    the end of La Niña. Its [April assessment](https://pubfiles.pagasa.dost.gov.ph/pagasaweb/files/climate/monthlyclimateassessment/MCAO_ENAlert_05072026_OS.pdf#page=1)
    reported meteorological drought in 15 Luzon provinces alongside
    ENSO-neutral conditions in the tropical Pacific. The transition fell
    within Feb-Apr 2026. Regional ENSO status cannot establish rainfall
    or irrigation at individual courses.
22. NWRB Resolution 05-0925 required telemetered meters on industrial and
    municipal permits at or above 10 L/s by 2025-12-31. No compliance data,
    audit or dataset has been published as of July 2026. The measurement on
    this map exists because that one does not.

## Geography corrected (2026-07-20)

23. The restriction layer was wrong. v1 drew Metro Manila, Bulacan, Cavite,
    Rizal and Laguna as whole provinces labelled "NWRB deep-well moratorium
    areas", sourced from a law firm article that says restrictions apply
    "especially in Metro Manila and nearby provinces (e.g., Bulacan, Cavite,
    Rizal, Laguna)". That wording is hedged and illustrative, names no
    resolution, and asserts no province-wide coverage. The Supreme Court,
    quoting NWRB Resolution No. 001-0904 in First Mega Holdings Corp. v.
    Guiguinto Water District, G.R. No. 208383 (8 June 2016), states the ban
    covers "Metro Manila, as well as Guiguinto, Bocaue, Marilao, and Meycauayan
    in Bulacan, and Dasmarinas in Cavite". Laguna appears in no primary source
    found and is dropped. Rizal is reported to have been added by a later
    amendment but the amending resolution could not be located, so it is
    carried and labelled separately rather than counted as confirmed.

24. Five OSM polygons lie wholly inside another mapped course, three of them
    inside Eastridge, and three course names carry multiple polygons (Camp
    Aguinaldo has three, two of them under 2.5 ha). Each was scored, badged and
    counted independently, double counting 6.7 ha. Nested polygons are now
    flagged, excluded from totals and from the table, and left visible on the
    map. Totals count 133 standalone polygons.

25. Three data center sites carry building-precision pins, not one. The earlier
    count came from matching the precision field exactly against "building"
    while the values read "building (OSM way 553651276)". The error appeared in
    three documents at once. The defensible statement is that 11 of 14 pins are
    city, district or campus centroids.

## Perspective

26. Agriculture dwarfs both industries: US irrigation runs about 73 billion
    gallons per day, orders of magnitude beyond either. Any golf-vs-data-center
    argument is a fight over rounding errors in the water budget, which is
    itself the finding: the debate is about visibility and consent, not volume.
    Finding 16 describes a larger baseline contrast for the named courses.
    Whether they were the right courses to name is a question about
    volume, and volume is exactly what nobody can currently compute.
