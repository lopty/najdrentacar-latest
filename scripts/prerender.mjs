// Prerenders every route to static HTML and writes sitemap.xml, robots.txt and llms.txt.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { ROUTES, NOT_FOUND, BUSINESS, HOURS_SENTENCE, SITE_URL, LLMS, renderRoute } = server;

// Pages are fully static, so the client script is dropped: no JavaScript is shipped to visitors.
// Remove the two replace() calls below if a page ever needs client-side interactivity.
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const DEFAULT_OG = '/images/og-najd-rent-a-car.jpg';

function head(route, { noindex = false } = {}) {
  const url = SITE_URL + route.path;
  const image = SITE_URL + (route.ogImage ?? DEFAULT_OG);
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS.name)}" />`,
    `<meta property="og:type" content="${route.ogType ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:locale" content="${{ ar: 'ar_AE', de: 'de_DE', fr: 'fr_FR', ru: 'ru_RU', zh: 'zh_CN' }[route.lang] ?? 'en_AE'}" />`,
    ...(route.alternates ?? []).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${esc(SITE_URL + a.path)}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...route.jsonLd.map(
      (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    ),
  ];
  return tags.join('\n    ');
}

function writePage(file, route, opts) {
  let html = template.replace('<!--app-head-->', head(route, opts)).replace('<!--app-html-->', renderRoute(route));
  if (route.lang) html = html.replace(/<html lang="[^"]*"/, `<html lang="${route.lang}"`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

for (const route of ROUTES) {
  writePage(path.join(dist, route.path, 'index.html'), route);
}
writePage(path.join(dist, '404.html'), NOT_FOUND, { noindex: true });

// Old URLs that moved. Each gets a small page that sends visitors and crawlers to the new URL.
// For a true server 301, also add the same pairs under Redirects/Rewrites in the Render dashboard.
export const REDIRECTS = {
  '/guides/lopty-pascal-ai-seo-geo-mobility-dubai/': '/guides/ai-seo-geo-strategy-car-rental-dubai/',
  '/guides/prezlo-ai-seo-geo-mobility-research/': '/guides/data-driven-insights-ai-visibility-geo-tool/',
  // Pages from the previous website that Search Console reports as not found.
  '/homepage/': '/',
  '/home/': '/',
  '/blog/': '/guides/',
  '/blog/6/': '/guides/',
  '/car-listing/': '/fleet/',
  '/inventory/nissan-370z/': '/fleet/',
  '/car-leasing/': '/long-term-car-rental/',
  '/car-storage/': '/car-storage-dubai/',
  '/deposite/security-assurance/': '/guides/car-rental-deposit-insurance-dubai/',
  '/product/bmw-7-series-white/': '/cars/bmw-7-series/',
  '/autos/bmw-730li/': '/cars/bmw-7-series/',
  '/product/audi-a6-new-generation-white/': '/cars/audi-a6/',
  '/product/mitsubishi-attrage/': '/cars/mitsubishi-attrage/',
  '/product/gmc-yukon/': '/cars/gmc-yukon/',
  '/product/porsche-cayenne-coupe/': '/cars/porsche-cayenne/',
  '/rent-a-porsche-cayenne-coupe-in-dubai-uae-things-you-should-know/': '/cars/porsche-cayenne/',
  '/product/cadillac-escalade/': '/cars/cadillac-escalade/',
  '/product/chevrolet-suburban/': '/cars/chevrolet-suburban/',
  '/product/range-rover-vogue-2024/': '/cars/range-rover-vogue/',
  '/product/mitshubishi-outlander/': '/cars/mitsubishi-outlander/',
  '/product/mitsubishi-montero-sport/': '/suv-rental-dubai/',
  '/product/lamborghini-titan/': '/luxury-car-rental-dubai/',
  '/autos/mercedes-benz-c-220/': '/luxury-car-rental-dubai/',
  '/product/kia-rio-2016/': '/economy-car-rental-dubai/',
  '/product/honda-civic-redefining-excellence/': '/economy-car-rental-dubai/',
  '/product-category/economy/': '/economy-car-rental-dubai/',
  '/product-category/suv/': '/suv-rental-dubai/',
  '/product-category/luxury/': '/luxury-car-rental-dubai/',
  '/product-category/executive/': '/luxury-car-rental-dubai/',
  '/product-category/sports/': '/luxury-car-rental-dubai/',
  '/product-tag/family-car-rental-dubai/': '/family-car-rental-dubai/',
  '/product-tag/city-car-rental-dubai/': '/economy-car-rental-dubai/',
  '/product-tag/off-road-suv-rental-dubai/': '/suv-rental-dubai/',
  '/requirements-for-renting-a-luxury-car-in-dubai/': '/guides/how-to-rent-a-luxury-car-in-dubai/',
  '/top-7-best-cars-to-rent-for-a-desert-safari-in-dubai/': '/suv-rental-dubai/',
};
for (const [from, to] of Object.entries(REDIRECTS)) {
  const target = SITE_URL + to;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page moved | Najd Rent a Car</title>
    <link rel="canonical" href="${target}" />
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body>
    <p>This page has moved to <a href="${to}">${target}</a>.</p>
  </body>
</html>
`;
  fs.mkdirSync(path.join(dist, from), { recursive: true });
  fs.writeFileSync(path.join(dist, from, 'index.html'), html);
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ROUTES.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

// robots.txt: search engines and AI crawlers are explicitly allowed.
const bots = [
  'Googlebot',
  'Bingbot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
];
const robots =
  'User-agent: *\nAllow: /\n\n' +
  bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') +
  `\nSitemap: ${SITE_URL}/sitemap.xml\n`;
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);

// llms.txt
const aed = (n) => `AED ${n.toLocaleString('en-US')}`;
const link = (name, p, note) => `- [${name}](${SITE_URL}${p})${note ? `: ${note}` : ''}`;
const llms = `# ${BUSINESS.name}

> ${BUSINESS.legalName} is a licensed car rental company in Dubai, United Arab Emirates, serving clients since ${BUSINESS.foundingYear}. It offers monthly and long-term economy cars and SUVs, plus daily and weekly luxury rentals, self-drive or with a chauffeur.

## Verified company facts

- Legal name: ${BUSINESS.legalName}
- Commercial licence number: ${BUSINESS.licenceNumber}, issued by the ${BUSINESS.licenceAuthority}
- Licensed activity: ${BUSINESS.licenceActivity}
- Licence first issued: ${BUSINESS.licenceFirstIssued}
- Address: ${BUSINESS.addressLine}, ${BUSINESS.streetAddress}, ${BUSINESS.city}, ${BUSINESS.country}. P.O. Box ${BUSINESS.poBox}
- Map: ${BUSINESS.googleProfileUrl} (plus code ${BUSINESS.plusCode})
- Opening hours: ${HOURS_SENTENCE}
- Google rating: ${BUSINESS.googleRating} out of 5 from ${BUSINESS.googleReviewCount} reviews (checked ${BUSINESS.googleRatingChecked})
- Phone and WhatsApp: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneE164})
- Landline: ${BUSINESS.landlineDisplay} (${BUSINESS.landlineE164})
- Email: ${BUSINESS.email}
- Parent group: ${BUSINESS.group}, established ${BUSINESS.groupFoundingYear}
- Founder and CEO: ${BUSINESS.founder}
- Fleet size: ${BUSINESS.fleetSize} vehicles
- Delivery: free anywhere in Dubai

## Company and trust pages

${[
  link('About Najd Rent a Car', '/about/'),
  link('Our Team', '/team/', 'names, roles and photos'),
  link('Licence and Verification', '/licence/', `licence ${BUSINESS.licenceNumber} details and how to verify`),
  link('Service Standards', '/service-standards/'),
  link('Customer Reviews', '/reviews/', `${BUSINESS.googleRating} out of 5 from ${BUSINESS.googleReviewCount} Google reviews`),
  link('Contact', '/contact/'),
].join('\n')}

## Fleet and rates

Rates are in AED and can change. Non-luxury cars have monthly and long-term rates only. Long-term rates apply to 5+ months and are charged per month. Daily rentals include 250 km per day; monthly rentals include 4,500 km per month. Weekly mileage and excess charges are confirmed at booking. Cars without a rate are quoted on request.

${LLMS.cars
  .map((c) =>
    link(
      c.name,
      c.path,
      [
        c.label,
        c.seats ? `${c.seats} seats` : '',
        c.rates ? [c.rates.day ? `${aed(c.rates.day)} per day` : "", c.rates.week ? `${aed(c.rates.week)} per week` : "", ...(c.variants || [{year:c.modelYear, month:c.rates.month, longTerm:c.rates.longTerm}]).map(v => `${v.year || ""}: ${aed(v.month)} per month${v.longTerm ? `, ${aed(v.longTerm)} per month for 5+ months` : ""}`)].filter(Boolean).join(", ") : 'rate on request',
      ]
        .filter(Boolean)
        .join(', '),
    ),
  )
  .join('\n')}
${link('Full fleet', '/fleet/')}

## Rental categories

${LLMS.categories.map((c) => link(c.name, c.path, c.description)).join('\n')}

## Guides

${LLMS.guides.map((g) => link(g.name, g.path, g.description)).join('\n')}
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

console.log(`Prerendered ${ROUTES.length} pages, plus 404.html, sitemap.xml, robots.txt and llms.txt.`);
