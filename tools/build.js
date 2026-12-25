#!/usr/bin/env node
// Genera el SEO de la landing a partir de index.html (fuente en español):
//
//   * rellena el bloque <!-- seo:start --> … <!-- seo:end --> de index.html
//     (title, description, canonical, hreflang, Open Graph, JSON-LD);
//   * escribe en/index.html: la misma página traducida con tools/i18n-en.js,
//     con su propio head;
//   * escribe sitemap.xml con las dos versiones enlazadas y las capturas.
//
// Sin dependencias: node tools/build.js   (después de editar index.html o los
// textos en inglés). Falla si falta una traducción o queda texto en español.

'use strict';

const fs = require('fs');
const path = require('path');
const { en, meta } = require('./i18n-en.js');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://capibara6.com';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), s);
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// ── Elementos con data-i18n: reemplazo de su contenido ─────────────────────
// Busca la etiqueta de cierre que corresponde, contando anidadas del mismo tipo.
function replaceInner(html, key, value) {
  const attr = `data-i18n="${key}"`;
  let out = '';
  let from = 0;
  let count = 0;
  for (;;) {
    const at = html.indexOf(attr, from);
    if (at < 0) break;
    const open = html.lastIndexOf('<', at);
    const tag = /^<([a-zA-Z0-9]+)/.exec(html.slice(open))[1];
    const startInner = html.indexOf('>', at) + 1;
    const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    re.lastIndex = startInner;
    let depth = 1;
    let m;
    while ((m = re.exec(html))) {
      depth += m[1] ? -1 : 1;
      if (depth === 0) break;
    }
    if (!m) throw new Error(`sin cierre para ${key}`);
    out += html.slice(from, startInner) + value;
    from = m.index;
    count++;
  }
  return { html: out + html.slice(from), count };
}

function setAttr(tagHtml, name, value) {
  const re = new RegExp(`\\s${name}="[^"]*"`);
  return re.test(tagHtml)
    ? tagHtml.replace(re, ` ${name}="${esc(value)}"`)
    : tagHtml.replace(/\s*\/?>$/, (end) => ` ${name}="${esc(value)}"${end}`);
}

function translate(html) {
  const keys = [...new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]))];
  const missing = keys.filter((k) => en[k] === undefined);
  if (missing.length) throw new Error(`faltan traducciones: ${missing.join(', ')}`);
  for (const k of keys) html = replaceInner(html, k, en[k]).html;

  // alt de imágenes (y aria-label del enlace que las envuelve) + aria-label.
  html = html.replace(/<a\b[^>]*>\s*(?:<picture>\s*(?:<source\b[^>]*>\s*)*)?<img\b[^>]*data-i18n-alt="([^"]+)"[^>]*>/g, (block, k) => {
    if (en[k] === undefined) throw new Error(`falta alt: ${k}`);
    return block
      .replace(/<a\b[^>]*>/, (a) => (/aria-label=/.test(a) ? setAttr(a, 'aria-label', en[k]) : a))
      .replace(/<img\b[^>]*>/, (img) => setAttr(img, 'alt', en[k]));
  });
  html = html.replace(/<img\b[^>]*data-i18n-alt="([^"]+)"[^>]*>/g, (img, k) => setAttr(img, 'alt', en[k]));
  html = html.replace(/<[a-z]+\b[^>]*data-i18n-aria="([^"]+)"[^>]*>/g, (tag, k) => {
    if (en[k] === undefined) throw new Error(`falta aria: ${k}`);
    return setAttr(tag, 'aria-label', en[k]);
  });
  return html;
}

// ── Head de cada idioma ─────────────────────────────────────────────────────
function faq(html) {
  const out = [];
  for (const m of html.matchAll(/<summary data-i18n="(q\d+)">([\s\S]*?)<\/summary><p data-i18n="(a\d+)">([\s\S]*?)<\/p>/g)) {
    out.push({ q: text(m[2]), a: text(m[4]) });
  }
  return out;
}

function head(lang, html) {
  const m = meta[lang];
  const url = SITE + m.path;
  const other = lang === 'es' ? meta.en : meta.es;
  const shots = ['inicio', 'respuesta-plan', 'tareas'].map((n) => `${SITE}/tour/${n}.jpg`);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Anachroni', url: 'https://anachroni.co',
        email: 'info@anachroni.co', logo: `${SITE}/icon-512.png` },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Capibara6', url: `${SITE}/`,
        inLanguage: ['es', 'en'], publisher: { '@id': `${SITE}/#org` } },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: m.title, description: m.description,
        inLanguage: m.lang, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#app` },
        primaryImageOfPage: `${SITE}/og-image.png` },
      { '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: 'Capibara6', url,
        applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Linux (on-premise)',
        description: m.appDescription, featureList: m.features, screenshot: shots,
        image: `${SITE}/icon-512.png`, publisher: { '@id': `${SITE}/#org` } },
      { '@type': 'VideoObject', '@id': `${url}#demo`, name: lang === 'es' ? 'Capibara6 en acción' : 'Capibara6 in action',
        description: lang === 'es' ? 'Dos peticiones en paralelo con su progreso en directo, la respuesta y el plan verificable.'
          : 'Two requests running in parallel with live progress, the answer and the verifiable plan.',
        thumbnailUrl: `${SITE}/tour/demo-poster.jpg`, contentUrl: `${SITE}/tour/demo.mp4`,
        uploadDate: '2026-12-06T12:38:05Z', duration: 'PT18S', inLanguage: m.lang },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: m.lang,
        mainEntity: faq(html).map((x) => ({ '@type': 'Question', name: x.q,
          acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
    ],
  };
  const json = JSON.stringify(graph, null, 2).replace(/</g, '\\u003c').split('\n').join('\n  ');
  return `<!-- seo:start (lo genera tools/build.js; no editar a mano) -->
  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="es" href="${SITE}${meta.es.path}" />
  <link rel="alternate" hreflang="en" href="${SITE}${meta.en.path}" />
  <link rel="alternate" hreflang="x-default" href="${SITE}${meta.es.path}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="Capibara6" />
  <meta property="og:title" content="${esc(m.title)}" />
  <meta property="og:description" content="${esc(m.ogDescription)}" />
  <meta property="og:locale" content="${m.locale}" />
  <meta property="og:locale:alternate" content="${other.locale}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(m.title)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(m.title)}" />
  <meta name="twitter:description" content="${esc(m.ogDescription)}" />
  <meta name="twitter:image" content="${SITE}/og-image.png" />
  <script type="application/ld+json">
  ${json}
  </script>
  <!-- seo:end -->`;
}

const withHead = (lang, html) =>
  html.replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, head(lang, html));

// ── Páginas ────────────────────────────────────────────────────────────────
const {menus,maps} = require('./guides.js')({SITE, read, write, esc});
const menuBlock = /<!-- guides:start -->[\s\S]*?<!-- guides:end -->/;
const menu = i => '<!-- guides:start -->'+menus[i]+'<!-- guides:end -->';
const es = read('index.html').replace(menuBlock,menu(1));
if (!es.includes('<!-- seo:start')) throw new Error('index.html sin bloque seo');
write('index.html', withHead('es', es));

let enHtml = translate(es).replace(menuBlock,menu(2))
  .replace('<html lang="es">', '<html lang="en">')
  .replace(/<a class="lang" id="lang-switch"[^>]*>[^<]*<\/a>/,
    `<a class="lang" id="lang-switch" href="${meta.es.path}" hreflang="es" lang="es" aria-label="${esc(meta.en.switchLabel)}">${meta.en.switchText}</a>`)
  .replace(/(<a class="btn btn-primary" id="demo-mail" href=")[^"]*"/, `$1${meta.en.mail.replace(/&/g, '&amp;')}"`);
enHtml = withHead('en', enHtml);

// Nada de español fuera del head (marcas y nombres propios aparte).
const body = enHtml.slice(enHtml.indexOf('<body'));
const leftovers = text(body.replace(/<script[\s\S]*?<\/script>/g, ''))
  .match(/[^\s]*[áéíóúñ¿¡][^\s]*/gi) || [];
const allowed = /^(Anachroni|VeriFactu|Gómez|Martínez|García)/;
const bad = leftovers.filter((w) => !allowed.test(w));
if (bad.length) throw new Error(`texto en español en /en/: ${[...new Set(bad)].slice(0, 15).join(' ')}`);
write('en/index.html', enHtml);

// ── Sitemap ────────────────────────────────────────────────────────────────
const lastmod = '2026-12-25';
const images = [...es.matchAll(/<img src="(\/tour\/[^"]+)"[^>]*alt="([^"]*)"/g)];
const alt = (lang) => ['es', 'en'].map((l) =>
  `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${meta[l].path}" />`).join('\n')
  + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${meta.es.path}" />`;
const imgs = images.map(([, src]) => `    <image:image><image:loc>${SITE}${src}</image:loc></image:image>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${['es', 'en'].map((l) => `  <url>
    <loc>${SITE}${meta[l].path}</loc>
    <lastmod>${lastmod}</lastmod>
${alt(l)}
${imgs}
  </url>`).join('\n')}
${maps.join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);
console.log(`ok: index.html, en/index.html, sitemap.xml (${images.length} imágenes)`);
