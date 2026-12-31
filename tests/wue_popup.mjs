// Run with node tests/wue_popup.mjs. Exercise the site's click handler offline.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const read = path => readFileSync(new URL("../site/" + path, import.meta.url), "utf8");
const html = read("index.html");
const rows = JSON.parse(read("data/data_centers.geojson")).features;
const summary = JSON.parse(read("data/summary.json"));
const note = html.match(/<p id="narra-wue">([\s\S]*?)<\/p>/)?.[1];
let click, output;
const map = {on(event, layer, fn) {
  assert.equal(event, "click");
  assert.equal(layer, "dc-pt");
  click = fn;
}};
const popup = {
  setLngLat() { return this; },
  setHTML(value) { output = value; return this; },
  addTo(target) { assert.equal(target, map); }
};
runInNewContext([
  html.match(/const esc = .*;/)[0],
  html.match(/const num = .*?;/)[0],
  html.match(/function showDC\([\s\S]*?\n  }/)[0],
  html.match(/map\.on\("click", "dc-pt".*?;/)[0]
].join("\n"), {map, popup, document: {getElementById(id) {
  assert.equal(id, "narra-wue");
  return {innerHTML: note};
}}});
function open(feature) {
  output = undefined;
  click({features: [feature], lngLat: feature.geometry.coordinates});
  return output.replace(/\s+/g, " ");
}
function checkNote(text) {
  assert.ok(text.includes("https://resources.digitaledgedc.com/news/digital-edge-announces-availability-of-its-first-data-center-in-the-philippines"));
  assert.ok(text.includes("https://resources.digitaledgedc.com/blog/water-usage-effectiveness-and-ai-water-use"));
  assert.match(text, /December 7, 2022.*1\.355 L\/kWh.*optimal operating temperature/);
  assert.match(text, /November 6, 2026.*1\.082 L\/kWh/);
  assert.match(text, /neither measured water use nor savings/i);
  assert.doesNotMatch(text, /annualized|water use fell|reduced water use/i);
}
const groups = [0, 0, 0];
for (const row of rows) {
  const text = open(row);
  const p = row.properties;
  if (p.name === "NARRA1") {
    groups[0]++;
    checkNote(text);
  } else {
    assert.doesNotMatch(text, /1\.355|1\.082|Digital Edge|0 L\/kWh/);
    if (p.water_disclosure) {
      groups[1]++;
      assert.match(text, /rainwater harvesting, unquantified/);
    } else {
      groups[2]++;
      assert.match(text, /unknown.*does not mean zero/i);
      assert.equal(open({...row, properties: {...p, water_disclosure:"null"}}), text);
    }
  }
}
assert.deepEqual(groups, [1, 2, 11]);
assert.equal(groups[0], summary.dc_disclosures);
assert.equal(rows.length, summary.dc_sites);
checkNote(note.replace(/\s+/g, " "));
const visible = html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
assert.match(visible, /snapshot of 14 data centers, 1 record includes water usage effectiveness/);
assert.match(visible, /Two mention rainwater harvesting without volumes\. The other 11 have no water information recorded/);
assert.doesNotMatch(html, /publish(?:es|ed)? (?:any |a )water metric|no site-level metric found/i);
console.log("PASS 14 simulated map clicks: 1 dated WUE, 2 qualitative notes, 11 unknowns and string-null handling");
