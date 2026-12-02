const {test}=require("node:test");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
test("Insights uses the real research index and external registry, with grouped editions and all five channels",async()=>{
  const {registry,renderInsights,renderLatest}=await import("../scripts/insights.mjs");
  const research=read("research/index.html"),ext=JSON.parse(read("scripts/publications.json")),rows=registry(research,ext),html=read("insights/index.html");
  assert.equal(html,renderInsights(rows,research));
  assert.equal(new Set(rows.map(e=>e.url.toLowerCase())).size,rows.length);
  assert.ok(rows.filter(e=>e.platform==="research").length>=3);
  for(const e of rows) assert.ok(html.includes(e.url.replace(/&/g,"&amp;")),e.url);
  for(const id of ["research","x","zenn","note","medium"])assert.ok(html.includes('data-filter-platform="'+id+'"'));
  assert.ok(html.includes('href="/insights/" hreflang="en" aria-current="page"'));
  assert.ok(html.includes('data-variant="true" hidden'));
  assert.doesNotMatch(html,/Illustrative entry|Placeholder publication/);
  for(const [file,lang] of [["index.html","en"],["ja/index.html","ja"],["zh-hans/index.html","zh-Hans"],["ko/index.html","ko"],["es/index.html","es"],["fr/index.html","fr"],["de/index.html","de"],["pt-br/index.html","pt-BR"]]){
    assert.ok(read(file).includes(renderLatest(rows,lang)),file);
  }
  assert.throws(()=>registry(research,[{...ext[0],url:"javascript:alert(1)"}]),/Invalid publication/);
  const hostile=registry(research,[{...ext[0],url:"https://x.com/AtoposDB/status/1",title:"<img src=x onerror=alert(1)>"}]);
  assert.doesNotMatch(renderInsights(hostile,research),/<img src=x onerror/);
});
