(() => {
  "use strict";
  const controls=document.querySelector("#publication-controls"),grid=document.querySelector("#publication-grid");
  if(!controls||!grid)return;
  const cards=[...grid.querySelectorAll(".publication-card")],tabs=[...controls.querySelectorAll("[data-filter-platform]")];
  const search=document.querySelector("#publication-search"),topic=document.querySelector("#publication-topic"),type=document.querySelector("#publication-type"),language=document.querySelector("#publication-language"),count=document.querySelector("#publication-count"),empty=document.querySelector("#publication-empty"),copy=document.querySelector("#publication-empty-copy");
  const p=new URLSearchParams(location.search);
  let platform=tabs.some(b=>b.dataset.filterPlatform===p.get("platform"))?p.get("platform"):"all";
  let collection=["ai-memory","lateral-thinking"].includes(p.get("collection"))?p.get("collection"):"";
  for(const [el,key] of [[topic,"topic"],[type,"type"],[language,"language"]])if([...el.options].some(o=>o.value===p.get(key)))el.value=p.get(key);
  search.value=p.get("q")||"";
  const norm=s=>s.normalize("NFKC").toLocaleLowerCase();
  function render(update=false){
    const terms=norm(search.value).trim().split(/\s+/).filter(Boolean),grouped=platform==="all"&&topic.value==="all"&&type.value==="all"&&language.value==="all"&&!terms.length;
    let n=0;
    cards.forEach(c=>{const d=c.dataset,match=(platform==="all"||d.platform===platform)&&(topic.value==="all"||d.topics.split("|").includes(topic.value))&&(type.value==="all"||d.type===type.value)&&(language.value==="all"||d.language===language.value)&&(!collection||d.collection===collection)&&terms.every(t=>norm(d.search).includes(t))&&(!grouped||d.variant!=="true");c.hidden=!match;if(match)n++;});
    tabs.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filterPlatform===platform)));
    count.textContent=n+" "+(n===1?"entry":"entries")+(collection?" · "+(collection==="ai-memory"?"AI Memory":"Lateral Thinking"):"");empty.hidden=n>0;
    copy.textContent=platform==="zenn"?"No Zenn publications are listed yet. Visit Zenn in the channel directory below.":"Try another filter or visit a channel directly below.";
    if(update){const q=new URLSearchParams();for(const [k,v] of [["platform",platform],["topic",topic.value],["type",type.value],["language",language.value],["collection",collection],["q",search.value.trim()]])if(v&&v!=="all")q.set(k,v);history.replaceState(null,"",location.pathname+(q.size?"?"+q:"")+location.hash);}
  }
  function reset(){platform="all";collection="";search.value="";topic.value=type.value=language.value="all";render(true);}
  tabs.forEach(b=>b.addEventListener("click",()=>{platform=b.dataset.filterPlatform;collection="";render(true);}));
  search.addEventListener("input",()=>render(true));[topic,type,language].forEach(s=>s.addEventListener("change",()=>render(true)));
  document.querySelector("#publication-reset").addEventListener("click",reset);
  document.querySelector("#publication-empty-reset").addEventListener("click",()=>{reset();tabs[0].focus();});
  controls.hidden=false;render();
})();
