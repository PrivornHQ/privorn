#!/usr/bin/env node
/**
 * Submit canonical URLs from the production sitemap to IndexNow.
 *
 * Intended to run ONLY via manual GitHub Actions trigger (workflow_dispatch)
 * after confirming a successful production deployment. Never run on ordinary page requests.
 *
 * Env:
 *   INDEXNOW_KEY        (required) - IndexNow key; must match public/<key>.txt
 *   INDEXNOW_HOST       (optional) - default: privorn.com
 *   INDEXNOW_SITEMAP    (optional) - default: https://<host>/sitemap.xml
 *   INDEXNOW_ENDPOINT   (optional) - default: https://api.indexnow.org/indexnow
 *   INDEXNOW_DRY_RUN    (optional) - "1" to print payload without submitting
 */
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const HOST = process.env.INDEXNOW_HOST || "privorn.com";
const SITEMAP_URL = process.env.INDEXNOW_SITEMAP || `https://${HOST}/sitemap.xml`;
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || "https://api.indexnow.org/indexnow";
const DRY_RUN = process.env.INDEXNOW_DRY_RUN === "1";

function fail(msg) {
  console.error(`[indexnow] ERROR: ${msg}`);
  process.exit(1);
}

function readKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  // Fallback: read the single key file from public/ (key is public by IndexNow design)
  const pub = resolve("public");
  let files = [];
  try {
    const marker = readFileSync(resolve(pub, ".indexnow-key-name"), "utf8").trim();
    if (marker) files = [marker];
  } catch {
    // no marker file; discover *.txt that looks like an indexnow key
  }
  if (files.length === 0) {
    try {
      files = readdirSync(pub).filter((f) => /^[a-f0-9]{32,128}\.txt$/i.test(f));
    } catch {
      /* ignore */
    }
  }
  if (files.length !== 1) {
    fail(
      `INDEXNOW_KEY not set and could not uniquely identify a key file in public/ (found ${files.length}). Set INDEXNOW_KEY.`,
    );
  }
  const name = files[0].replace(/\.txt$/, "");
  const content = readFileSync(resolve(pub, files[0]), "utf8").trim();
  if (content !== name) fail(`Key file public/${files[0]} content does not match filename`);
  return content;
}

async function fetchSitemapUrls() {
  console.log(`[indexnow] Fetching sitemap: ${SITEMAP_URL}`);
  const res = await fetch(SITEMAP_URL, {
    headers: { "user-agent": "privorn-indexnow/1.0" },
  });
  if (!res.ok) fail(`Sitemap fetch failed: HTTP ${res.status} ${res.statusText}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) fail("No <loc> URLs found in sitemap");
  const bad = urls.filter((u) => {
    try {
      const p = new URL(u);
      return p.protocol !== "https:" || p.hostname !== HOST;
    } catch {
      return true;
    }
  });
  if (bad.length) fail(`Sitemap contains non-canonical URLs for host ${HOST}: ${bad.join(", ")}`);
  return [...new Set(urls)];
}

async function verifyLiveSite() {
  const origin = `https://${HOST}`;
  console.log(`[indexnow] Verifying production site: ${origin}`);
  const res = await fetch(origin, {
    headers: { "user-agent": "privorn-indexnow/1.0" },
    redirect: "follow",
  });
  console.log(`[indexnow] Site check: HTTP ${res.status} ${res.statusText} (${origin})`);
  if (res.status !== 200) fail(`Production site not ready: HTTP ${res.status} ${res.statusText} at ${origin}`);
}

async function verifyKeyFile(key) {
  const keyLocation = `https://${HOST}/${key}.txt`;
  console.log(`[indexnow] Verifying key file: ${keyLocation}`);
  const keyRes = await fetch(keyLocation, { headers: { "user-agent": "privorn-indexnow/1.0" } });
  const keyBody = (await keyRes.text()).trim();
  console.log(`[indexnow] Key file check: HTTP ${keyRes.status} ${keyRes.statusText} (${keyLocation})`);
  if (!keyRes.ok) fail(`Key file not reachable: HTTP ${keyRes.status} at ${keyLocation}`);
  if (keyBody !== key) fail(`Key file content mismatch at ${keyLocation}`);
  console.log("[indexnow] Key file content: OK (matches expected key).");
  return keyLocation;
}

async function submit(urls, key) {
  const keyLocation = `https://${HOST}/${key}.txt`;
  const body = { host: HOST, key, keyLocation, urlList: urls };
  console.log(`[indexnow] Endpoint: ${ENDPOINT}`);
  console.log(`[indexnow] Host: ${HOST}`);
  console.log(`[indexnow] Key file: ${keyLocation}`);
  console.log(`[indexnow] URLs (${urls.length}):`);
  for (const u of urls) console.log(`  - ${u}`);

  await verifyLiveSite();
  await verifyKeyFile(key);

  if (DRY_RUN) {
    console.log("[indexnow] DRY RUN - not submitting.");
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = await res.text().catch(() => "");
  console.log(`[indexnow] Response: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(`[indexnow] Body: ${text.slice(0, 500)}`);

  // IndexNow: 200 = ok, 202 = accepted (validation pending) are success.
  if (res.status === 200 || res.status === 202) {
    console.log("[indexnow] Submission accepted.");
    return;
  }
  fail(`Submission failed: HTTP ${res.status} ${res.statusText}${text ? ` - ${text.slice(0, 200)}` : ""}`);
}

const key = readKey();
const urls = await fetchSitemapUrls();
await submit(urls, key);