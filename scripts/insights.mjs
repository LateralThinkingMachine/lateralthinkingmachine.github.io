// Public publication registry; feed fields are escaped during rendering.
const channels=[
  [
    "research",
    "Research",
    "Website — Research",
    "Original research, methodologies, visualizations and evidence-backed investigations.",
    "Researchers, engineers and enterprise decision-makers",
    "/research/"
  ],
  [
    "x",
    "X",
    "X — Ideas & Conversations",
    "Emerging observations, research findings, diagrams, development updates and conversations.",
    "AI community, founders, researchers and early adopters",
    "https://x.com/atoposdb"
  ],
  [
    "zenn",
    "Zenn",
    "Zenn — Engineering & Technology",
    "Technical deep dives, implementation patterns, database architecture, Rust and AI engineering.",
    "Japanese developers and technical professionals",
    "https://zenn.dev/atopos"
  ],
  [
    "note",
    "note",
    "note — Humans, Technology & Philosophy",
    "Lateral thinking, human-computer interaction, intelligence, memory, creativity and our relationship with technology.",
    "Japanese general and non-technical readers",
    "https://note.com/atoposdb"
  ],
  [
    "medium",
    "Medium",
    "Medium — Essays & Thought Leadership",
    "English-language essays, accessible interpretations of research and industry perspectives.",
    "International technology and business communities",
    "https://lateralthinkingmachines.medium.com/"
  ]
];
const localeLabels={
  "en": [
    "Insights",
    "Latest publications",
    "Explore all insights"
  ],
  "ja": [
    "インサイト",
    "最新の投稿",
    "すべてのインサイトを見る"
  ],
  "zh-Hans": [
    "洞察",
    "最新发布",
    "查看全部洞察"
  ],
  "ko": [
    "인사이트",
    "최신 게시물",
    "모든 인사이트 보기"
  ],
  "es": [
    "Perspectivas",
    "Últimas publicaciones",
    "Explorar todas las perspectivas"
  ],
  "fr": [
    "Publications",
    "Dernières publications",
    "Explorer toutes les publications"
  ],
  "de": [
    "Einblicke",
    "Neueste Beiträge",
    "Alle Einblicke entdecken"
  ],
  "pt-BR": [
    "Perspectivas",
    "Publicações recentes",
    "Explorar todas as perspectivas"
  ]
};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function dec(v){return String(v).replace(/&(?:amp|lt|gt|quot|apos|#39);/g,m=>({"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&apos;":"'","&#39;":"'"}[m]));}

function researchEntries(html){const rows=[];for(const m of html.matchAll(/<article class="research-card"[^>]*>([\s\S]*?)<\/article>/g)){const pick=p=>dec((m[1].match(p)||[])[1]||"").trim(),url=pick(/<a class="research-card-link" href="([^"]+)"/),title=pick(/<h3[^>]*>([^<]+)<\/h3>/),description=pick(/<p class="research-card-description">([^<]+)<\/p>/),publishedAt=pick(/<time datetime="([^"]+)"/),topic=pick(/<p class="research-card-topic">([^<]+)<\/p>/);if(!url.startsWith("/research/")||!title||!description||!publishedAt)throw Error("Malformed research card");rows.push({platform:"research",title,description,url,publishedAt,lang:"en",type:"Research",topics:["AI Memory",topic,...(topic==="Landscape"?["Graph Databases","AI Agents"]:[])],collection:"ai-memory",work:url.split("/").filter(Boolean).pop()});}if(!rows.length)throw Error("No research articles");return rows;}

function validUrl(e){return ({research:/^\/research\/[a-z0-9-]+\/$/,x:/^https:\/\/x\.com\/atoposdb\/status\/\d+$/i,note:/^https:\/\/note\.com\/atoposdb\/n\/[a-z0-9]+$/i,zenn:/^https:\/\/zenn\.dev\/atopos\/articles\/[a-z0-9-]+$/i,medium:/^https:\/\/(?:medium\.com\/(?:atoposdb|lateral-thinking-machines)\/|lateralthinkingmachines\.medium\.com\/)[a-z0-9-]+$/i}[e.platform]||/^$/).test(e.url);}

function registry(html,external){const seen=new Set();return [...researchEntries(html),...external].filter(e=>{if(!validUrl(e)||!e.title||!["en","ja","und"].includes(e.lang)||!e.type||!Array.isArray(e.topics)||!Number.isFinite(Date.parse(e.publishedAt)))throw Error("Invalid publication: "+e.url);if(seen.has(e.url.toLowerCase()))return false;seen.add(e.url.toLowerCase());return true;}).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)||a.url.localeCompare(b.url));}

function channel(e){return channels.find(c=>c[0]===e.platform)[1];}

function work(e){return e.work||e.url;}

function primary(rows,e){return rows.find(r=>work(r)===work(e)&&r.platform==="research")||rows.find(r=>work(r)===work(e));}

function grouped(rows){return rows.filter(e=>primary(rows,e)===e);}

function navLabel(locale){return (localeLabels[locale]||localeLabels.en)[0];}

function addNav(html,locale="en"){return html.replace(/^([ \t]*)<a href="\/research\/" hreflang="en"([^>]*)>([^<]*)<\/a>(?!\n[ \t]*<a href="\/insights\/")/gm,(m,indent)=>m+'\n'+indent+'<a href="/insights/" hreflang="en">'+esc(navLabel(locale))+'</a>');}

function icon(id,research){if(id==="research")return '<span class="pub-icon pub-icon-research" aria-hidden="true"><img src="/favicon-layered-l.png" alt="" width="24" height="24"></span>';const footer=research.slice(research.indexOf('<footer class="site-footer'));const svg=footer.match(new RegExp('<a[^>]*data-external-service="'+id+'"[^>]*>([\\s\\S]*?)<\\/a>'))?.[1].match(/<svg[\s\S]*?<\/svg>/)?.[0];if(!svg)throw Error("Missing icon "+id);return '<span class="pub-icon pub-icon-'+id+'" aria-hidden="true">'+svg+'</span>';}

function renderLatest(rows,locale="en"){const [,title,more]=localeLabels[locale]||localeLabels.en;return '\n      <section class="publication-preview wrap section-rule" aria-labelledby="latest-publications-title">\n        <div class="section-heading"><h2 id="latest-publications-title">'+esc(title)+'</h2></div>\n        <div class="publication-preview-grid">\n'+grouped(rows).filter(e=>!(e.platform==='x'&&rows.some(r=>r.platform==='research'&&r.title===e.title))).slice(0,3).map(e=>'          <article class="publication-preview-card"><a href="'+esc(e.url)+'"'+(e.lang!=="und"?' hreflang="'+e.lang+'"':'')+'><span class="publication-preview-meta" lang="en">'+esc(channel(e))+' · <time datetime="'+esc(e.publishedAt)+'">'+esc(e.publishedAt.slice(0,10))+'</time></span><h3'+(e.lang!=="und"?' lang="'+e.lang+'"':'')+'>'+esc(e.title)+'</h3></a></article>').join("\n")+'\n        </div>\n        <a class="text-link publication-preview-more" href="/insights/" hreflang="en">'+esc(more)+'</a>\n      </section>\n';}

function renderInsights(rows,research){const f=rows.find(e=>e.platform==="research"),ic=id=>icon(id,research),opts=values=>'<option value="all">All</option>'+values.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join("");
const cards=rows.map((e,i)=>{const variants=rows.filter(x=>x!==e&&work(x)===work(e)),hide=primary(rows,e)!==e;return '<article class="publication-card" data-platform="'+e.platform+'" data-language="'+e.lang+'" data-type="'+esc(e.type)+'" data-topics="'+esc(e.topics.join("|"))+'" data-collection="'+esc(e.collection||"")+'" data-variant="'+hide+'" data-search="'+esc([e.title,e.description,channel(e),e.type,...e.topics].join(" "))+'"'+(hide?' hidden':'')+'><div class="publication-meta">'+ic(e.platform)+'<span>'+esc(channel(e))+' · '+esc(e.type)+'</span><span class="publication-language">'+(e.lang==="ja"?"JA":e.lang==="en"?"EN":"—")+'</span></div><a class="publication-main" href="'+esc(e.url)+'"'+(e.lang!=="und"?' hreflang="'+e.lang+'"':'')+' aria-labelledby="publication-'+i+'"><h3 id="publication-'+i+'"'+(e.lang!=="und"?' lang="'+e.lang+'"':'')+'>'+esc(e.title)+'</h3><p'+(e.lang!=="und"?' lang="'+e.lang+'"':'')+'>'+esc(e.description||"")+'</p><span class="publication-bottom"><time datetime="'+esc(e.publishedAt)+'">'+esc(e.publishedAt.slice(0,10))+'</time><span class="publication-action">'+(e.platform==="research"?"Read article":"Read on "+channel(e)+' ↗')+'</span></span></a>'+(variants.length?'<div class="publication-variants">Also on '+variants.map(x=>'<a href="'+esc(x.url)+'">'+esc(channel(x))+' ↗</a>').join(" · ")+'</div>':'')+'</article>';}).join("\n");
const header=addNav(research.slice(research.indexOf('<body'),research.indexOf('<main id="main"'))).replace(/<body[^>]*>/,'<body id="top" class="insights-page">').replace('href="/research/" hreflang="en" aria-current="page"','href="/research/" hreflang="en"').replace('href="/insights/" hreflang="en"','href="/insights/" hreflang="en" aria-current="page"').replace('Research is available in English.','Insights includes English and Japanese publications.').replace(' aria-current="true"','').replace(/<span class="language-current" lang="en">Current language<\/span>/,'');
const footer=addNav(research.slice(research.indexOf('<footer class="site-footer')));
const directory=channels.map(c=>'<article class="channel-card">'+ic(c[0])+'<div><h3>'+esc(c[2])+'</h3><p>'+esc(c[3])+'</p><p class="channel-audience">Audience: '+esc(c[4])+'</p><a href="'+esc(c[5])+'">'+(c[0]==="research"?"Research library":"Visit "+esc(c[1])+" ↗")+'</a>'+(c[0]==="medium"?'<p class="medium-publications"><a href="https://medium.com/lateral-thinking-machines">Lateral Thinking Machines ↗</a> · <a href="https://medium.com/atoposdb">AtoposDB ↗</a></p>':'')+'</div></article>').join("\n");
const data=JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage",name:"Insights — Lateral Thinking Machines",url:"https://lateralthinkingmachines.ai/insights/",mainEntity:{"@type":"ItemList",itemListElement:rows.map((e,i)=>({"@type":"ListItem",position:i+1,url:e.url.startsWith("/")?"https://lateralthinkingmachines.ai"+e.url:e.url,name:e.title}))}}).replace(/</g,"\\u003c");
return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff"><title>Insights — Lateral Thinking Machines</title><meta name="description" content="Research, engineering, and perspectives on how humans and machines think, remember, and learn. Explore selected publications across five channels."><link rel="canonical" href="https://lateralthinkingmachines.ai/insights/"><meta property="og:type" content="website"><meta property="og:site_name" content="Lateral Thinking Machines"><meta property="og:title" content="Insights — Thinking beyond the obvious."><meta property="og:description" content="Five channels. One connected body of knowledge."><meta property="og:url" content="https://lateralthinkingmachines.ai/insights/"><meta property="og:image" content="https://lateralthinkingmachines.ai/assets/ltm-banner-6000x2000.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/png" href="/favicon-layered-l.png"><link rel="stylesheet" href="/styles.css?v=20261202-insights"><link rel="stylesheet" href="/insights/index.css?v=1"><script src="/navigation.js?v=20261201-state-1" defer></script><script src="/insights/index.js?v=1" defer></script><script type="application/ld+json">'+data+'</script></head>\n'+header+'<main id="main" class="wrap insights-content">\n<section class="insights-intro" aria-labelledby="insights-title"><p class="eyebrow">Lateral Thinking Machines / Insights</p><h1 id="insights-title">Thinking beyond the obvious.</h1><p class="insights-lede">Research, engineering, and perspectives on how humans and machines think, remember, and learn.</p><nav class="channel-strip" aria-label="Publishing channels">'+channels.map(c=>'<a href="'+esc(c[5])+'">'+ic(c[0])+'<span>'+esc(c[1])+'</span></a>').join("")+'</nav><p class="insights-tagline">Five channels. One connected body of knowledge.</p></section>\n<section class="insights-feature" aria-labelledby="featured-heading"><p class="eyebrow" id="featured-heading">Featured research</p><a class="featured-link" href="'+esc(f.url)+'"><div><p class="publication-preview-meta">'+esc(f.topics[1]||"Research")+' · <time datetime="'+esc(f.publishedAt)+'">'+esc(f.publishedAt.slice(0,10))+'</time></p><h2>'+esc(f.title)+'</h2><p>'+esc(f.description)+'</p><span class="publication-action">Read the research →</span></div><div class="feature-art" aria-hidden="true"><svg viewBox="0 0 320 210" fill="none"><path d="M34 160 96 65l80 68 97-82M34 160l142-27 96 36M96 65l176 104M96 65l177-14" stroke="#a6afc0" stroke-width="1.5"/><circle cx="34" cy="160" r="12" fill="#e6eafe" stroke="#2457d6"/><circle cx="96" cy="65" r="16" fill="#2457d6"/><circle cx="176" cy="133" r="22" fill="#fff" stroke="#2457d6" stroke-width="2"/><circle cx="273" cy="51" r="12" fill="#111827"/><circle cx="272" cy="169" r="10" fill="#fff" stroke="#a6afc0"/></svg></div></a></section>\n<section class="insights-library" aria-labelledby="library-title"><div class="library-heading"><div><h2 id="library-title">Latest publications</h2><p>Explore selected posts and articles. Related editions are linked together.</p></div><p id="publication-count" role="status" aria-live="polite">'+grouped(rows).length+' entries</p></div><div id="publication-controls" hidden><div class="publication-tabs" role="group" aria-label="Filter by platform"><button type="button" data-filter-platform="all" aria-pressed="true">All</button>'+channels.map(c=>'<button type="button" data-filter-platform="'+c[0]+'" aria-pressed="false">'+ic(c[0])+esc(c[1])+'</button>').join("")+'</div><div class="publication-filters"><label class="search-label">Search<input type="search" id="publication-search" placeholder="Search publications…" autocomplete="off"></label><label>Topic<select id="publication-topic">'+opts([...new Set(rows.flatMap(e=>e.topics))].sort())+'</select></label><label>Type<select id="publication-type">'+opts([...new Set(rows.map(e=>e.type))].sort())+'</select></label><label>Language<select id="publication-language"><option value="all">All</option><option value="en">English</option><option value="ja">日本語</option><option value="und">Other / unspecified</option></select></label></div><button type="button" class="publication-reset" id="publication-reset">Reset filters</button></div><div id="publication-grid" class="publication-grid">'+cards+'</div><div class="publication-empty" id="publication-empty" hidden><h3>No matching publications.</h3><p id="publication-empty-copy">Try another filter or visit a channel directly below.</p><button type="button" class="publication-reset" id="publication-empty-reset">Show all publications</button></div></section>\n<section class="insights-collections" aria-labelledby="collections-title"><p class="eyebrow">Connected knowledge</p><h2 id="collections-title">Explore a different perspective.</h2><p>Follow ideas across our research, engineering articles and essays.</p><div class="collection-grid"><a href="?collection=ai-memory#library-title"><h3>AI Memory</h3><p>Research, agent memory and the economics of reusable knowledge.</p><span>Explore collection →</span></a><a href="?collection=lateral-thinking#library-title"><h3>Lateral Thinking</h3><p>Human-computer interaction, creativity and new perspectives.</p><span>Explore collection →</span></a></div></section>\n<section class="insights-channels" aria-labelledby="channels-title"><p class="eyebrow">Where we publish</p><h2 id="channels-title">Five channels. Different perspectives.</h2><p>Choose the format and language that suit you. Visit the original platforms for their complete archives.</p><div class="channel-directory">'+directory+'</div></section></main>\n'+footer;}
export {registry,renderLatest,renderInsights,navLabel,addNav};
