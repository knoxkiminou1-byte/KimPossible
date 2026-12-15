import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const repoRoot = process.cwd();
const distRoot = path.join(repoRoot, "artifacts", "kiminou", "dist", "public");
const templatePath = path.join(distRoot, "index.html");
const routeManifestPath = path.join(distRoot, "seo-routes.json");

if (!fs.existsSync(templatePath)) {
  throw new Error(`[prerender] Missing build output: ${templatePath}`);
}

if (!fs.existsSync(routeManifestPath)) {
  throw new Error(`[prerender] Missing route manifest: ${routeManifestPath}`);
}

const template = fs.readFileSync(templatePath, "utf8");
const manifest = JSON.parse(fs.readFileSync(routeManifestPath, "utf8"));
const authorProfile = JSON.parse(fs.readFileSync(path.join(repoRoot, "artifacts/kiminou/src/content/author-profile.json"), "utf8"));
const routeMap = new Map(manifest.routes.map(r => [r.loc, r]));
assert.equal(routeMap.size, manifest.routes.length, "Duplicate SEO routes");
const routeLink = r => `<li><a href="${escapeAttr(r.loc)}">${escapeHtml(r.sections?.[0]?.heading || r.title)}</a><p>${escapeHtml(r.description)}</p></li>`;
const publicPublications = (authorProfile.publications || []).filter(p => p.url && /^https:\/\//.test(p.url) && !/forthcoming|accepted/i.test(p.type || ""));

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function safeJson(value) {
  return JSON.stringify(value).replace(/<\/script/gi, "<\\/script");
}

function routePathname(route) {
  return route === "/" ? "" : route.replace(/^\/+/, "").replace(/\/+$/, "");
}

function stripManagedHead(head) {
  const managed = [
    /<title[\s>]/i,
    /<meta\s+name=["']description["']/i,
    /<meta\s+name=["']robots["']/i,
    /<meta\s+name=["']theme-color["']/i,
    /<meta\s+(?:property|name)=["']og:/i,
    /<meta\s+property=["']article:/i,
    /<meta\s+(?:property|name)=["']twitter:/i,
    /<link\s+rel=["']canonical["']/i,
    /<link\s+rel=["']alternate["']/i,
    /<link\s+rel=["']manifest["']/i,
  ];

  return head
    .split("\n")
    .filter((line) => !managed.some((pattern) => pattern.test(line)))
    .join("\n")
    .trimEnd();
}

function pageSchemas(route) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${manifest.site.url}/#person`,
    name: manifest.site.name,
    alternateName: "Kiminou",
    url: manifest.site.url,
    image:
      manifest.site.personImageObject ||
      manifest.site.personImage ||
      `${manifest.site.url}/photos/kiminou-knox/kiminou-knox-official-author-headshot-2026.jpg`,
    jobTitle: ["Author", "Poet", "Podcast host"],
    affiliation: { "@type": "Organization", "@id": "https://www.aafcbuilders.org/#organization", name: "Artists and Athletes for Change", url: "https://www.aafcbuilders.org/" },
    description: manifest.site.description,
    sameAs: manifest.site.sameAs,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${manifest.site.url}/#website`,
    url: manifest.site.url,
    name: manifest.site.name,
    description: manifest.site.description,
    inLanguage: "en",
    publisher: { "@id": `${manifest.site.url}/#person` },
  };

  const schemas = (route.schemas || []).map(schema => schema["@type"] === "ProfilePage" ? { ...schema, mainEntity: { "@id": `${manifest.site.url}/#person` } } : schema);
  const segments = route.loc.split("/").filter(Boolean);
  const parent = segments.length > 1 ? manifest.routes.find(r => r.loc === "/" + segments.slice(0, -1).join("/")) : undefined;
  const crumbs = route.loc === "/" ? [] : [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: manifest.site.url + "/" }, ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.sections?.[0]?.heading || parent.title, item: parent.url }] : []), { "@type": "ListItem", position: parent ? 3 : 2, name: route.sections?.[0]?.heading || route.title, item: route.url }] }];
  return [personSchema, websiteSchema, ...schemas, ...crumbs];
}

function renderHead(route) {

  const canonical = route.url;
  const image = route.ogImage || route.image || manifest.site.image;
  const imageWidth = route.ogImage ? route.ogImageWidth : route.imageWidth;
  const imageHeight = route.ogImage ? route.ogImageHeight : route.imageHeight;
  const imageType = /\.png(?:$|\?)/i.test(image) ? "image/png" : /\.jpe?g(?:$|\?)/i.test(image) ? "image/jpeg" : /\.webp(?:$|\?)/i.test(image) ? "image/webp" : /\.svg(?:$|\?)/i.test(image) ? "image/svg+xml" : undefined;
  const ogType = route.loc.startsWith("/blog/") ? "article" : route.loc.startsWith("/books/") && route.loc !== "/books/universe" ? "book" : "website";
  const article = (route.schemas || []).find(s => s["@type"] === "BlogPosting");

  return `    <title data-seo-static>${escapeHtml(route.title)}</title>
    <meta data-seo-static name="description" content="${escapeAttr(route.description)}">
    <meta data-seo-static name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
    <meta data-seo-static name="theme-color" content="#090705">
    <link data-seo-static rel="canonical" href="${escapeAttr(canonical)}">
    <link data-seo-static rel="alternate" type="application/rss+xml" title="Kiminou Knox Journal RSS" href="${manifest.site.url}/rss.xml">
    <link data-seo-static rel="alternate" type="application/atom+xml" title="Kiminou Knox Journal Atom" href="${manifest.site.url}/feed.xml">
    <link data-seo-static rel="manifest" href="/manifest.webmanifest">
    <meta data-seo-static property="og:site_name" content="${escapeAttr(manifest.site.name)}">
    <meta data-seo-static property="og:locale" content="en_US">
    <meta data-seo-static property="og:type" content="${ogType}">
    ${article?.datePublished ? `<meta data-seo-static property="article:published_time" content="${escapeAttr(article.datePublished)}">` : ""}
    ${article?.dateModified ? `<meta data-seo-static property="article:modified_time" content="${escapeAttr(article.dateModified)}">` : ""}
    <meta data-seo-static property="og:url" content="${escapeAttr(canonical)}">
    <meta data-seo-static property="og:title" content="${escapeAttr(route.title)}">
    <meta data-seo-static property="og:description" content="${escapeAttr(route.description)}">
    <meta data-seo-static property="og:image" content="${escapeAttr(image)}">
    <meta data-seo-static property="og:image:secure_url" content="${escapeAttr(image)}">
    ${article ? `<meta data-seo-static property="article:author" content="${manifest.site.url}/author">` : ""}
    ${imageType ? `<meta data-seo-static property="og:image:type" content="${escapeAttr(imageType)}">` : ""}
    ${imageWidth ? `<meta data-seo-static property="og:image:width" content="${escapeAttr(imageWidth)}">` : ""}
    ${imageHeight ? `<meta data-seo-static property="og:image:height" content="${escapeAttr(imageHeight)}">` : ""}
    <meta data-seo-static property="og:image:alt" content="${escapeAttr(route.imageAlt || route.title)}">
    <meta data-seo-static name="twitter:site" content="@KnoxKiminou">
    <meta data-seo-static name="twitter:card" content="summary_large_image">
    <meta data-seo-static name="twitter:url" content="${escapeAttr(canonical)}">
    <meta data-seo-static name="twitter:title" content="${escapeAttr(route.title)}">
    <meta data-seo-static name="twitter:description" content="${escapeAttr(route.description)}">
    <meta data-seo-static name="twitter:image" content="${escapeAttr(image)}">
    ${route.imageAlt ? `<meta data-seo-static name="twitter:image:alt" content="${escapeAttr(route.imageAlt)}">` : ""}
    <style data-seo-static>
      .seo-prerender{min-height:100vh;background:#050505;color:#f6f0df;font-family:Inter,system-ui,sans-serif;padding:40px 24px}
      .seo-prerender a{color:#f5c542}.seo-prerender__wrap{max-width:920px;margin:0 auto}
      .seo-prerender h1{font-family:"Cormorant Garamond",serif;font-size:clamp(42px,8vw,92px);font-weight:400;line-height:.95;margin:48px 0 24px}
      .seo-prerender h2{font-family:"Cormorant Garamond",serif;font-size:32px;font-weight:400;margin:36px 0 10px}
      .seo-prerender p{font-size:18px;line-height:1.75;color:rgba(246,240,223,.78)}
      .seo-prerender nav{display:flex;flex-wrap:wrap;gap:16px;text-transform:uppercase;letter-spacing:.16em;font-size:12px}
    </style>
${pageSchemas(route)
  .map((schema) => `    <script data-seo-static type="application/ld+json">${safeJson(schema)}</script>`)
  .join("\n")}`;
}

function renderBody(route) {
  const heading = route.sections?.[0]?.heading || route.title;
  const links = [
    ["/", "Home"],
    ["/start-here", "Start here"],
    ["/books", "Books"],
    ["/author", "Author"],
    ["/sports", "Sports"],
    ["/speaking", "Speaking"],
    ["/blog", "Blog"],
    ["/contact", "Contact"],
    ["/podcast", "KimYaps podcast"],
    ["/poetry", "Poetry"],
    ["/press", "Press and publications"],
    ["/media", "Photo gallery"],
  ];

  const prefix = ["/books", "/blog", "/poetry", "/quotes"].includes(route.loc) ? route.loc + "/" : null;
  const childRoutes = prefix ? manifest.routes.filter(r => r.loc.startsWith(prefix) && !r.loc.slice(prefix.length).includes("/")) : [];
  const directory = childRoutes.length ? `<section aria-label="Browse ${escapeAttr(heading)}"><h2>Browse ${escapeHtml(heading)}</h2><ul>${childRoutes.map(routeLink).join("")}</ul></section>` : "";
  const allRoutes = route.loc === "/start-here" ? `<section><h2>Explore the website</h2><ul>${manifest.routes.filter(r => r.loc !== route.loc).map(routeLink).join("")}</ul></section>` : "";
  const publications = ["/author", "/press"].includes(route.loc) ? `<section><h2>Selected published work and press</h2><ul>${publicPublications.map(p => `<li><a href="${escapeAttr(p.url)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.venue)}</li>`).join("")}</ul></section>` : "";
  const byline = route.loc.startsWith("/blog/") || (route.loc.startsWith("/books/") && route.loc !== "/books/universe") ? '<p>By <a href="/author">Kiminou Knox</a></p>' : "";
  const related = route.loc.startsWith("/books/") ? ["/books", "/author", "/reading-list", "/poetry"] : route.loc.startsWith("/blog/") || route.loc.startsWith("/poetry/") ? ["/blog", "/poetry", "/books", "/author"] : route.loc.startsWith("/sports") ? ["/sports", "/sports/recruiting", "/about"] : ["/author", "/works", "/podcast", "/press"];
  const relatedRoutes = related.filter(loc => loc !== route.loc).map(loc => manifest.routes.find(r => r.loc === loc)).filter(Boolean);
  const relatedHtml = relatedRoutes.map(r => `<li><a href="${escapeAttr(r.loc)}">${escapeHtml(r.title)}</a></li>`).join("");
  const organizationLink = ["/", "/about", "/author", "/portfolio", "/press"].includes(route.loc) ? '<p>Explore <a href="https://www.aafcbuilders.org/">Artists and Athletes for Change</a> and the <a href="https://www.aafcbuilders.org/portfolio">AAFC website design portfolio</a>.</p>' : "";
  return `
      <div class="seo-prerender" data-seo-prerender>
        <div class="seo-prerender__wrap">
          <nav aria-label="Primary">
            ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("\n            ")}
          </nav>
          <main id="main-content">
            <article>
              <h1>${escapeHtml(heading)}</h1>
              ${route.imagePath && route.imageAlt ? `<img src="${escapeAttr(route.imagePath)}" alt="${escapeAttr(route.imageAlt)}" width="${route.imageWidth}" height="${route.imageHeight}" loading="eager" decoding="async" style="display:block;width:min(100%,320px);height:auto;margin:0 0 24px">` : ""}
              <p>${escapeHtml(route.description)}</p>
              ${byline}
              ${route.sections?.[0]?.text && route.sections[0].text !== route.description ? `<p>${escapeHtml(route.sections[0].text)}</p>` : ""}
              ${(route.sections || [])
                .slice(1)
                .map(
                  (section) => `<section>
                <h2>${escapeHtml(section.heading)}</h2>
                <p>${escapeHtml(section.text)}</p>
              </section>`,
                )
                .join("\n              ")}
              ${organizationLink}
              ${directory}
              ${allRoutes}
              ${publications}
              <section aria-label="Related pages"><h2>Explore related work</h2><ul>${relatedHtml}</ul></section>
            </article>
          </main>
        </div>
      </div>`;
}

function renderHtml(route) {
  const htmlWithHead = template.replace(/<head>([\s\S]*?)<\/head>/i, (_match, head) => {
    return `<head>
${stripManagedHead(head)}
${renderHead(route)}
  </head>`;
  });

  return htmlWithHead.replace('<div id="root"></div>', `<div id="root">${renderBody(route)}\n    </div>`);
}

let written = 0;

for (const route of manifest.routes) {
  const pathname = routePathname(route.loc);
  const outputPath = pathname ? path.join(distRoot, pathname, "index.html") : templatePath;
  const cleanUrlOutputPath = pathname ? path.join(distRoot, `${pathname}.html`) : "";
  const html = renderHtml(route);
  assert.equal((html.match(/<link\b[^>]*rel="canonical"/gi) || []).length, 1, `Expected one canonical: ${route.loc}`);
  assert(html.includes(`href="${escapeAttr(route.url)}"`), `Canonical mismatch: ${route.loc}`);
  assert(route.title && route.description, `Missing metadata: ${route.loc}`);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, "utf8");
  written += 1;

  if (cleanUrlOutputPath) {
    fs.mkdirSync(path.dirname(cleanUrlOutputPath), { recursive: true });
    fs.writeFileSync(cleanUrlOutputPath, html, "utf8");
    written += 1;
  }
}

// Utility routes intentionally excluded from the indexable SEO manifest still
// need their own HTML entrypoints; the CDN serves a 404 for unknown paths.
for (const [loc,title,robots] of [
  ["search","Search | Kiminou Knox","noindex,follow"],
  ["press/print","Official media kit | Kiminou Knox","noindex,follow"],
  ["admin/owner","Owner portal | Kiminou Knox","noindex,nofollow"],
  ["splash","Kiminou Knox","noindex,follow"]
]) {
  const html=template.replace(/<head>([\s\S]*?)<\/head>/i,(_match,head)=>"<head>\n"+stripManagedHead(head)+"\n<title>"+escapeHtml(title)+"</title>\n<meta name=\"robots\" content=\""+robots+"\">\n</head>");
  for(const file of [path.join(distRoot,loc+".html"),path.join(distRoot,loc,"index.html")]){
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,html,"utf8");
    assert(html.includes('name="robots" content="noindex'),"Utility route must not be indexed");
  }
}
console.log(`[prerender] Wrote ${written} static SEO HTML files for ${manifest.routes.length} routes and four utility entrypoints.`);

 // Guard against orphaned sitemap entries and indexing regressions.
 const urls = [...fs.readFileSync(path.join(distRoot,"sitemap.xml"),"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
 assert.equal(new Set(urls).size,urls.length,"Duplicate sitemap URLs");
 const reachable = new Set();
 const pending = ["/"];
 while(pending.length){
   const loc=pending.pop();
   if(reachable.has(loc)||!routeMap.has(loc))continue;
   reachable.add(loc);
   const filename=loc==="/" ? "index.html" : loc.slice(1)+".html";
   const html=fs.readFileSync(path.join(distRoot,filename),"utf8");
   for(const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)){
     const target=m[1].replace(/\/+$/,"")||"/";
     if(routeMap.has(target)&&!reachable.has(target))pending.push(target);
   }
 }
 for(const url of urls){
   assert(routeMap.has(url),"Sitemap points to non-prerendered route: "+url);
   assert(reachable.has(url),"Orphaned sitemap route: "+url);
 }
 console.log("[seo-audit] "+urls.length+" unique sitemap routes reachable by HTML anchors from home");

 // Validate the actual generated assets, not only the source manifest.
 const imageXml = fs.readFileSync(path.join(distRoot,"image-sitemap.xml"),"utf8");
 const sitemapImages = [...imageXml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>new URL(m[1].replaceAll("&amp;","&")));
 assert(sitemapImages.length>0,"Empty image sitemap");
 for(const image of sitemapImages){
   assert.equal(image.origin,new URL(manifest.site.url).origin,"Unexpected image origin");
   assert(fs.existsSync(path.join(distRoot,decodeURIComponent(image.pathname.slice(1)))),"Missing indexed image: "+image.pathname);
 }
 assert(!/<image:(caption|geo_location|title|license)>/.test(imageXml),"Deprecated image sitemap tags");
 const titles=new Set(), descriptions=new Set();
 for(const loc of urls){
   const html=fs.readFileSync(path.join(distRoot,loc==="/"?"index.html":loc.slice(1)+".html"),"utf8");
   const title=[...html.matchAll(/<title\b[^>]*>([^<]+)<\/title>/gi)];
   const description=[...html.matchAll(/<meta\b[^>]*name="description"[^>]*content="([^"]+)"/gi)];
   const canonical=[...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)];
   assert.equal(title.length,1,"Duplicate or missing title: "+loc);
   assert.equal(description.length,1,"Duplicate or missing description: "+loc);
   assert.equal(canonical.length,1,"Duplicate or missing canonical: "+loc);
   assert.equal(canonical[0][1],routeMap.get(loc).url,"Canonical differs from manifest: "+loc);
   assert(!/<meta\b[^>]*name="robots"[^>]*content="noindex/i.test(html),"Unexpected noindex: "+loc);
   for(const block of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi))JSON.parse(block[1]);
   if(titles.has(title[0][1]))console.warn("[seo-audit] Repeated title: "+loc);
   if(descriptions.has(description[0][1]))console.warn("[seo-audit] Repeated description: "+loc);
   titles.add(title[0][1]);descriptions.add(description[0][1]);
 }
 console.log("[seo-audit] "+urls.length+" routes checked for metadata and JSON-LD; "+sitemapImages.length+" image references verified on disk");

 // Social-card URLs must resolve to actual published assets, with accurate MIME metadata.
 let socialChecked=0;
 for(const route of manifest.routes){
   const html=fs.readFileSync(path.join(distRoot,route.loc==="/"?"index.html":route.loc.slice(1)+".html"),"utf8");
   const image=html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/i)?.[1];
   assert(image,"Missing social image: "+route.loc);
   const uri=new URL(image.replaceAll("&amp;","&"));
   if(uri.origin===new URL(manifest.site.url).origin){
     const file=path.join(distRoot,decodeURIComponent(uri.pathname.slice(1)));
     assert(fs.existsSync(file)&&fs.statSync(file).size>0,"Missing social asset: "+uri.pathname);
     socialChecked++;
   }
   assert.equal((html.match(/<meta\b[^>]*property="og:url"[^>]*>/gi)||[]).length,1,"Missing/duplicate og:url: "+route.loc);
 }
 console.log("[seo-audit] "+socialChecked+" first-party social image references verified across "+manifest.routes.length+" routes");
