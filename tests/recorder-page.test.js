import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const read = name => fs.readFileSync(fileURLToPath(new URL("../" + name, import.meta.url)), "utf8");
test("the recorder has a public route, footer entry and privacy policy", () => {
  const page = read("app/santos-recorder/page.js");
  assert.match(page, /href="\/santos-recorder\/privacy"/);
  assert.match(read("app/santos-recorder/privacy/page.js"), /Santos Recorder Privacy Policy/);
  assert.match(read("app/sitemap.js"), /"\/santos-recorder",/);
  assert.match(read("app/components/SiteChrome.js"), /"Santos Recorder for Mac", "\/santos-recorder"/);
});
test("early access is opt-in by email only, with no checkout or camera capture", () => {
  const page = read("app/santos-recorder/page.js");
  assert.match(page, /mailto:info@santosautomation\.com\?subject=/);
  assert.match(page, /No payment today/);
  assert.doesNotMatch(page, /getDisplayMedia|getUserMedia|stripe\.com|paddle\.com|href="[^"]+\.(dmg|pkg|zip)"/);
});
