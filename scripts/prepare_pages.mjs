import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "_site");
const repository = process.env.GITHUB_REPOSITORY ?? "";
const [owner, repo, ...extra] = repository.split("/");
if (!owner || !repo || extra.length) {
  throw new Error("GITHUB_REPOSITORY must have the form owner/repository.");
}

const customDomain = (process.env.CUSTOM_DOMAIN ?? "").trim().replace(/\.$/, "").toLowerCase();
if (customDomain) {
  const labels = customDomain.split(".");
  const validLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  if (customDomain.length > 253 || labels.length < 2 || labels.some(label => !validLabel.test(label))) {
    throw new Error("CUSTOM_DOMAIN must be a valid domain name without https:// or a path.");
  }
}

const baseUrl = customDomain
  ? `https://${customDomain}`
  : `https://${owner}.github.io${repo.toLowerCase() === `${owner}.github.io`.toLowerCase() ? "" : `/${repo}`}`;

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const entries = ["index.html", "privacy.html", "favicon.svg", "site.webmanifest", "robots.txt", "sitemap.xml", "app"];
for (const name of entries) {
  const source = path.join(root, name);
  const target = path.join(out, name);
  if (name === "app") {
    await cp(source, target, { recursive: true });
  } else {
    await copyFile(source, target);
  }
}
await writeFile(path.join(out, ".nojekyll"), "");
if (customDomain) await writeFile(path.join(out, "CNAME"), `${customDomain}\n`);

for (const name of ["index.html", "privacy.html", "sitemap.xml", "robots.txt"]) {
  const file = path.join(out, name);
  const content = (await readFile(file, "utf8")).replaceAll("__OZS_SITE_URL__", baseUrl);
  await writeFile(file, content, "utf8");
}

const escapeHtml = value => value.replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[ch]);

const index = path.join(out, "index.html");
let html = await readFile(index, "utf8");
const verification = (process.env.GOOGLE_SITE_VERIFICATION ?? "").trim();
if (verification) {
  html = html.replace(
    "<!-- OZS_GOOGLE_VERIFICATION -->",
    `<meta name="google-site-verification" content="${escapeHtml(verification)}">`
  );
}

const publisher = (process.env.ADSENSE_PUBLISHER_ID ?? "").trim();
const publisherMatch = /^ca-pub-(\d{10,20})$/.exec(publisher);
const slot = (process.env.ADSENSE_SLOT_ID ?? "").trim();
const adsEnabled = (process.env.ADSENSE_ENABLED ?? "").trim().toLowerCase() === "true";
const slotValid = /^\d{6,20}$/.test(slot);
if (publisherMatch) {
  html = html.replace(
    "<!-- OZS_ADSENSE_HEAD -->",
    `<meta name="google-adsense-account" content="${publisher}">\n` +
    (adsEnabled && slotValid ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}" crossorigin="anonymous"></script>` : "")
  );
  await writeFile(path.join(out, "ads.txt"), `google.com, pub-${publisherMatch[1]}, DIRECT, f08c47fec0942fa0\n`, "utf8");
} else {
  html = html.replace("<!-- OZS_ADSENSE_HEAD -->", "");
}
if (adsEnabled && publisherMatch && slotValid) {
  html = html.replace("<!-- OZS_ADSENSE_SLOT -->", `<aside class="ad-unit" aria-label="Advertisement"><span>Advertisement</span><ins class="adsbygoogle" style="display:block" data-ad-client="${publisher}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins></aside><script>(window.adsbygoogle=window.adsbygoogle||[]).push({});</script>`);
} else {
  html = html.replace("<!-- OZS_ADSENSE_SLOT -->", "");
}
await writeFile(index, html, "utf8");

const appIndex = path.join(out, "app", "index.html");
let appHtml = await readFile(appIndex, "utf8");
const oauthClientId = (process.env.GOOGLE_OAUTH_CLIENT_ID ?? "").trim();
if (/^\d+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(oauthClientId)) {
  appHtml = appHtml.replace("<!-- OZS_GOOGLE_OAUTH -->", `<meta name="google-oauth-client-id" content="${escapeHtml(oauthClientId)}"><script src="https://accounts.google.com/gsi/client" async defer></script>`);
} else {
  appHtml = appHtml.replace("<!-- OZS_GOOGLE_OAUTH -->", "");
}
await writeFile(appIndex, appHtml, "utf8");
console.log(`Prepared ${baseUrl} in ${out}`);
