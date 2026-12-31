// Run with node tests/wue_popup.mjs. Run the full inline script with local data and simulated DOM and map APIs.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const read = path => readFileSync(new URL("../site/" + path, import.meta.url), "utf8");
const html = read("index.html");
const rows = JSON.parse(read("data/data_centers.geojson")).features;
const summary = JSON.parse(read("data/summary.json"));
const note = html.match(/<p id="narra-wue">([\s\S]*?)<\/p>/)?.[1];
let output;
async function boot(mode) {
  const nodes = new Map();
  const element = tag => ({
    tag,
    style: {}, children: [], innerHTML: "",
    appendChild(child) { this.children.push(child); },
    addEventListener(event, fn) { this[event] = fn; },
    remove() { nodes.delete(this.id); }
  });
  for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) nodes.set(id, {...element(), id});
  nodes.get("narra-wue").innerHTML = note;
  const document = {
    getElementById: id => nodes.get(id), createElement: element,
    querySelectorAll: () => [], querySelector: element
  };
  const events = {};
  const map = {
    addControl() {}, addSource() {}, addLayer() {},
    setLayoutProperty(...args) { events.visibility = args; },
    on(event, layer, fn) { events[fn ? event + ":" + layer : event] = fn || layer; }
  };
  const maplibregl = {
    Map: class { constructor() {
      if (mode === "throws") throw new Error("WebGL unavailable");
      return map;
    }},
    NavigationControl: class {},
    Popup: class {
      setLngLat() { return this; }
      setHTML(value) { output = value; return this; }
      addTo(target) { assert.equal(target, map); }
    }
  };
  await runInNewContext(html.split("<script>")[1].split("</script>")[0], {
    window: {innerWidth: 360}, document, location: {hash: ""},
    ...(mode === "missing" ? {} : {maplibregl}),
    fetch: async path => ({
      ok: !(mode === "fetch" && path.includes("data_centers")), status: 503,
      json: () => JSON.parse(read(path))
    })
  });
  return {nodes, events};
}

const failed = await boot("fetch");
assert.match(failed.nodes.get("map-status").textContent, /Could not load.*data_centers.*503/);
assert.equal(failed.nodes.get("map-wrap").children.length, 0);
const fallbacks = [];
for (const mode of ["missing", "throws"]) {
  const {nodes} = await boot(mode);
  assert.match(nodes.get("map-status").textContent, /map is unavailable/i);
  for (const id of ["map", "controls", "legend"]) assert.ok(!nodes.has(id));
  for (const id of ["ch-frames", "ch-landcover", "ch-confound", "ch-instruments"])
    assert.match(nodes.get(id).innerHTML, /<svg/);
  const panel = nodes.get("map-wrap").children[0];
  assert.equal(panel.tag, "details");
  assert.ok(!panel.open);
  const list = panel.innerHTML;
  assert.ok(list.startsWith(`<summary>Data centers (${rows.length})</summary>`));
  const entries = [...list.matchAll(/<details><summary>(.*?)<\/summary>([\s\S]*?)<\/details>/g)];
  assert.equal(entries.length, rows.length);
  fallbacks.push(entries);
}
const {events, nodes} = await boot("healthy");
events.load();
assert.ok(!nodes.has("map-status"));
for (const id of ["tg-dc", "tg-denr", "tg-mor", "tg-golf"])
  assert.equal(typeof nodes.get(id).change, "function");
for (const layer of ["golf-dot", "golf-fill", "dc-pt"])
  assert.equal(typeof events["click:" + layer], "function");
assert.ok(nodes.has("legend") && nodes.has("controls") && nodes.has("map"));
assert.equal(nodes.get("map-wrap").children.length, 0);
nodes.get("tg-dc").change({target: {checked: false}});
assert.deepEqual(events.visibility, ["dc-pt", "visibility", "none"]);
const click = events["click:dc-pt"];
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
for (const [index, row] of rows.entries()) {
  const text = open(row);
  const p = row.properties;
  for (const entries of fallbacks) {
    const [, name, details] = entries[index];
    assert.equal(name, p.name);
    assert.equal(text.trim(), `<div class="pop-name">${name}</div>${details}`.replace(/\s+/g, " "));
  }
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
console.log("PASS missing library, constructor exception, data error, map bindings and fallback parity");
console.log("PASS 14 simulated map clicks: 1 dated WUE, 2 qualitative notes, 11 unknowns and string-null handling");
