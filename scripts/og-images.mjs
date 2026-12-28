/**
 * Share images for the tool pages: public/og/<slug>.png, all from the one
 * template below. Run it after adding a tool or changing a tool's H1:
 *
 *   npm run dev                              (in another terminal)
 *   node scripts/og-images.mjs               all tools
 *   node scripts/og-images.mjs merge split   only these
 *
 * Needs Chrome or Edge; set CHROME_PATH if it is not found. Not done with
 * next/og because its Node build crashes on Windows in Next 14 ("Invalid URL"),
 * which would break `npm run build` there.
 */
import { execFile } from "child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { promisify } from "util";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "og");
const asset = (path) => pathToFileURL(join(ROOT, "public", path)).href;

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

/** `heading` is HTML taken from the page's own H1, so it is already escaped. */
const template = (heading) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Inter; font-weight: 700; src: url("${asset("fonts/Inter-Bold.ttf")}"); }
@font-face { font-family: Inter; font-weight: 500; src: url("${asset("fonts/Inter-Medium.ttf")}"); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; padding: 72px 80px; display: flex;
  flex-direction: column; justify-content: space-between; color: #fff;
  font: 500 34px Inter; background: linear-gradient(135deg, #ea580c, #dc2626); }
header { display: flex; align-items: center; gap: 24px; font-size: 48px; font-weight: 700; }
h1 { max-width: 1000px; font-size: 84px; line-height: 1.1; letter-spacing: -2px; text-wrap: balance; }
</style>
<header><img src="${asset("logo-mark.png")}" width="88" height="88" alt="">PdfEdit+</header>
<h1>${heading}</h1>
<p>Free · No signup · Your files stay on your device</p>`;

function toolSlugs() {
  const source = readFileSync(join(ROOT, "src/lib/constants.ts"), "utf8");
  return [...source.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((match) => match[1]);
}

const requested = process.argv.slice(2);
const slugs = requested.length ? requested : toolSlugs();
const temp = mkdtempSync(join(tmpdir(), "og-"));
mkdirSync(OUT, { recursive: true });

try {
  for (const slug of slugs) {
    const response = await fetch(`${BASE}/${slug}`);
    const heading = (await response.text()).match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
    if (!response.ok || !heading) throw new Error(`No H1 at ${BASE}/${slug} (${response.status})`);
    const page = join(temp, `${slug}.html`);
    writeFileSync(page, template(heading));
    await promisify(execFile)(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      `--user-data-dir=${join(temp, "profile")}`,
      "--window-size=1200,630",
      `--screenshot=${join(OUT, `${slug}.png`)}`,
      pathToFileURL(page).href,
    ]);
    console.log(`public/og/${slug}.png  ${heading}`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
