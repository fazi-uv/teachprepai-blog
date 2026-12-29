// Removed news/non-teacher articles (16 Dec 2026, Faraz instruction).
// Cloudflare Pages _redirects cannot send 410, so this middleware does.
const GONE = new Set([
  "/serbia-explosives-factory-blast-baric-2026",
  "/senate-passes-stopgap-bill-averts-government-shutdown-2026",
  "/milwaukee-islamic-center-shooting-2026",
  "/rakuten-securities-data-breach-2026",
  "/netanyahu-ousted-eisenkot-israel-prime-minister-2026",
  "/uk-eritrea-visa-ban-2026",
  "/changi-airport-data-breach-2026",
  "/north-korea-ballistic-missiles-east-sea-2026",
  "/houthi-drone-khamis-mushait-gas-station-2026",
  "/pentagon-ukraine-aid-halt-europe-troops-shutdown-2026",
  "/uk-universities-going-bust-nao-report-2026",
  "/us-unemployment-systems-ai-cyberattack-2026",
  "/fed-rate-hike-december-2026",
  "/kash-patel-moscow-visit-russia-2026",
  "/houthi-missile-riyadh-kingdom-tower-2026",
  "/nvidia-chips-indictment-megaspeed-china-2026",
  "/free-christmas-gifts-2026",
  "/epstein-files-bill-explained-2026",
  "/princeton-student-ice-release-explained-2026",
  "/ocasio-cortez-senate-run-2028",
  "/afd-saxony-anhalt-siegmund-premier-2026",
  "/qatar-lng-tanker-umm-slal-strait-of-hormuz-2026",
  "/nyc-schools-google-ai-search-2026",
  "/f-16-friendly-fire-strait-of-hormuz-2026",
  "/john-bolton-sentenced-six-months-prison-2026",
  "/nidal-hasan-executed-firing-squad-fort-hood-2026",
  "/evolution-of-seo-history-2026",
  "/epstein-files-update-trump-decision-2026",
  "/how-to-create-muse-ai-account",
  "/sara-duterte-convicted-impeachment-removed-2026",
  "/trump-vetoes-epstein-files-bill-2026",
  "/luigi-mangione-sentenced-35-years-2026",
  "/weather-forecast-snow-storm-christmas-travel-2026"
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  let path = url.pathname.replace(/\/+$/, "") || "/";
  if (path.endsWith(".html")) path = path.slice(0, -5);
  if (GONE.has(path)) {
    return new Response(
      "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Page removed | TeachPrepAI</title><meta name=\"robots\" content=\"noindex\"></head><body style=\"font-family:system-ui,sans-serif;max-width:640px;margin:80px auto;padding:0 20px;text-align:center\"><h1>This page has been removed</h1><p>TeachPrepAI now publishes teacher guides only.</p><p><a href=\"/\">Go to TeachPrepAI homepage</a></p></body></html>",
      { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } }
    );
  }
  if (url.hostname === "www.teachprepai.site") {
    url.hostname = "teachprepai.site";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
