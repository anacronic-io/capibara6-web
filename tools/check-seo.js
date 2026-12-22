'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '..');
const site = 'https://capibara6.com';
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const pages = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(pages).size,16);
assert.equal(pages.length,16);
assert(read('robots.txt').includes('Sitemap: '+site+'/sitemap.xml'));
const videos = new Set();
let videoPages = 0;
for (const url of pages) {
  assert(url.startsWith(site+'/'));
  const html = read(new URL(url).pathname+'index.html');
  assert(html.includes('rel="canonical" href="'+url+'"'),url);
  assert(!/noindex/i.test(html));
  assert.equal((html.match(/<h1[> ]/g)||[]).length,1);
  assert(read('llms.txt').includes('('+url+')'));
  for (const lang of ['es','en','x-default']) {
    const target = html.match(new RegExp('hreflang="'+lang+'" href="([^"]+)"'))[1];
    assert(pages.includes(target));
    assert(read(new URL(target).pathname+'index.html').includes('href="'+url+'"'));
  }
  for(const [,href] of html.matchAll(/href="(\/[^"]*?\/)"/g)) assert(pages.includes(site+href),href);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  if (schema['@type'] === 'TechArticle') {
    assert.equal(schema.url,url);
    assert(html.includes('<table>'));
    assert(read(schema.inLanguage === 'es' ? 'orquestacion-ia/index.html' : 'en/ai-orchestration/index.html').includes('href="'+new URL(url).pathname+'"'));
  }
  const video = schema['@graph']?.find(item => item['@type'] === 'VideoObject') ?? schema.mainEntity;
  if (html.includes('<video')) {
    assert.equal(video?.['@type'], 'VideoObject', url);
    assert.match(video.uploadDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/, url);
    assert(Number.isFinite(Date.parse(video.uploadDate)), url);
    videoPages++;
  }
  if (html.includes('/tour/demo-') && !schema['@graph']) {
    const v = schema.mainEntity;
    assert.equal(v['@type'],'VideoObject');
    assert.equal(v.duration,'PT30S');
    for (const asset of [v.contentUrl,v.thumbnailUrl]) {
      const file = new URL(asset).pathname;
      assert(html.includes('="'+file+'"'));
      assert(fs.statSync(path.join(root,file)).size>10000);
    }
    videos.add(v.contentUrl);
  }
}
assert.equal(videoPages,12);
assert.equal(videos.size,5);
console.log('SEO OK: 16 pages, 5 guide videos, 12 video pages');
