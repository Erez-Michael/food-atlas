// The atlas UI: an imperative module ported from the design prototype, mounted once by
// components/Atlas.tsx. Addresses are real paths (see lib/route.ts); the shell markup it
// drives is in components/atlas/shell.ts.
import { feature } from "topojson-client";
import { parseRoute, routePath, routeKey } from "@/lib/route";
import { lede, shortName as short } from "@/lib/text";
import { textOn } from "@/lib/journey";

let started = false;

export function startAtlas({ foods, categories }) {
if (started) return;
started = true;
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow=()=>innerWidth<900;
const LAND="rgba(236,232,220,.94)",STEP=5600,SPEEDS=[.5,1,1.5,2];
let speed=1;try{const v=+localStorage.getItem("atlas-speed");if(SPEEDS.includes(v))speed=v}catch(e){}
const I={
  grid:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
  prev:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  play:'<svg viewBox="0 0 24 24" class="fill"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" class="fill"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  replay:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5"/></svg>',
  list:'<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg>',
  info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01" stroke-width="2.4"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19"/></svg>',
  paper:'<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/></svg>',
  ext:'<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3.5M13 9.5c1-2 2-2.5 4-2.5h3M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>'
};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};

let PT={},FOODS=[],CATS=[],CATALOG={cats:[]},ITEMS=[],BYID={},MORE={},CONT_OF={},item=null,vsel=-1,nav={tab:"cat",cat:null,sub:null,cont:null,place:null},food=null,stops=[],pos=-1,timer=null,world=null,sheet=null,userScroll=null;
const n=()=>stops.length;
const cur=()=>Math.min(pos,n()-1);

function fitChip(){
  const c=$("foodchip");if(c.hidden)return;c.classList.remove("f1","f2","f3");
  for(const k of ["f1","f2","f3"]){if(c.scrollWidth<=c.clientWidth+1)break;c.classList.add(k)}
}
function setColor(c){const r=document.documentElement.style;r.setProperty("--c",c);r.setProperty("--on-c",textOn(c))}

/* ---------- rendering ---------- */
function renderDock(){
  const d=$("dock");
  if(item){
    d.innerHTML=`<button id="dFoods" aria-label="Explore foods">${I.grid}<span class="lbl">Explore</span></button>${item.journey||hasTour(item)?`<button class="main" id="dPlayI">${I.play}<span>${item.journey?"Journey":"Tour"}</span></button><button id="dInfo" aria-label="Read more">${I.info}<span class="lbl">Read more</span></button>`:`<button class="main" id="dInfo">${I.info}<span>Read more</span></button>`}<button id="dSurprise" aria-label="Surprise me">${I.shuffle}<span class="lbl">Surprise me</span></button>`;
    $("dFoods").onclick=()=>openSheet("picker");$("dInfo").onclick=()=>openInfo("item");if($("dPlayI"))$("dPlayI").onclick=()=>playItem(item);$("dSurprise").onclick=surpriseItem;return;
  }
  if(!food){
    d.innerHTML=`<button id="dFoods" aria-label="Explore foods">${I.grid}<span>Explore</span></button><button class="main" id="dSurprise">${I.shuffle}<span>Surprise me</span></button>`;
    $("dFoods").onclick=()=>openSheet("picker");$("dSurprise").onclick=surprise;return;
  }
  const end=pos>=n(),playing=!!timer;
  d.innerHTML=`<button id="dFoods" aria-label="Explore foods">${I.grid}<span class="lbl">Explore</span></button>
   <button id="dPrev" aria-label="Previous stop" ${pos<=0?"disabled":""}>${I.prev}</button>
   <button class="main" id="dPlay" aria-label="${playing?"Pause":end?"Replay":"Play"}">${playing?I.pause:end?I.replay:I.play}<span class="lbl">${playing?"Pause":end?"Replay":"Play"}</span></button>
   <button id="dNext" aria-label="Next stop" ${end?"disabled":""}>${I.next}</button>
   <button id="dList" aria-label="Timeline">${I.list}<span class="lbl">Timeline</span></button>
`;
  $("dFoods").onclick=()=>openSheet("picker");
  $("dPrev").onclick=()=>{pause();go(pos-1)};
  $("dNext").onclick=()=>{pause();go(pos+1)};
  $("dPlay").onclick=togglePlay;
  $("dList").onclick=()=>openSheet("timeline");
}
/* ---------- explorer ---------- */
const CONTS=["Africa","Asia","Europe","North America","South America","Oceania"];
const norm=t=>String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const plural=(k,w)=>`${k} ${w}${k===1?"":"s"}`;
const display=c=>({"United States of America":"United States","Dem. Rep. Congo":"DR Congo","Central African Rep.":"Central African Republic","Dominican Rep.":"Dominican Republic","Bosnia and Herz.":"Bosnia and Herzegovina","S. Sudan":"South Sudan","Eq. Guinea":"Equatorial Guinea","Macedonia":"North Macedonia","Solomon Is.":"Solomon Islands","W. Sahara":"Western Sahara"})[c]||c;
function itemRow(it,vi){
  const v=vi!=null?it.varieties[vi]:null,nv=(it.varieties||[]).length;
  const sub=v?`Variety of ${it.name} · ${v.place}`:`${it.sci?it.sci+" · ":""}from ${it.origin.place}`;
  const tag=v?"":`${it.journey?"<em>Journey</em>":""}${nv?plural(nv,"variety").replace("varietys","varieties"):""}`;
  return `<button class="irow" style="--fc:${it.color}" data-item="${it.id}"${v?` data-var="${vi}"`:""}><i></i><b>${esc(v?v.name:it.name)}</b><small>${esc(sub)}</small><span class="tag">${tag}</span></button>`;
}
const vcount=list=>list.reduce((a,i)=>a+(i.varieties||[]).length,0);
const varPlural=k=>`${k} ${k===1?"variety":"varieties"}`;
function setHead(title,back){$("pTitle").textContent=title;$("pBack").hidden=!back}
function hitsFor(test){
  const native=[],used=[];
  for(const it of ITEMS){
    const vs=(it.varieties||[]).map((v,i)=>test(v)?i:-1).filter(i=>i>=0);
    if(test(it.origin)||vs.length)native.push([it,vs]);
    else if(it.uses.some(u=>test({country:u,continent:CONT_OF[u]})))used.push(it);
  }
  return {native,used};
}
function placeList(title,test){
  const {native,used}=hitsFor(test);
  let h="";
  if(native.length)h+=`<div class="grp"><h3>Comes from here · ${native.length}</h3><div class="list">${native.map(([it,vs])=>test(it.origin)?itemRow(it):vs.map(i=>itemRow(it,i)).join("")).join("")}</div></div>`;
  if(used.length)h+=`<div class="grp"><h3>A defining ingredient here · ${used.length}</h3><div class="list">${used.map(it=>itemRow(it)).join("")}</div></div>`;
  return h||`<p class="empty">Nothing in the atlas is from ${esc(title)} yet.</p>`;
}
function renderExplore(){
  document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===nav.tab));
  const q=norm($("search").value.trim());
  if(q)return renderSearch(q);
  let h="";
  if(nav.tab==="cat"){
    if(!nav.cat){
      setHead("Explore",false);
      h=`<div class="tiles">${CATALOG.cats.map(c=>{const l=ITEMS.filter(i=>i.cat===c.id);return `<button class="tile" style="--fc:${c.color}" data-cat="${c.id}"><span class="tt"><b>${esc(c.label)}</b></span><small>${plural(l.length,"food")} · ${varPlural(vcount(l))}</small><small>${esc(c.subs.slice(0,3).join(", "))}</small></button>`}).join("")}</div>`;
    }else{
      const c=CATALOG.cats.find(c=>c.id===nav.cat);setHead(c.label,true);
      h=`<div class="subs" role="group" aria-label="Subcategories"><button data-sub="" aria-pressed="${!nav.sub}">All</button>${c.subs.map(s=>`<button data-sub="${esc(s)}" aria-pressed="${nav.sub===s}">${esc(s)}</button>`).join("")}</div>`;
      h+=(nav.sub?[nav.sub]:c.subs).map(s=>{const l=ITEMS.filter(i=>i.cat===c.id&&i.sub===s);return `<div class="grp"><h3>${esc(s)} · ${l.length}</h3><div class="list">${l.map(it=>itemRow(it)).join("")}</div></div>`}).join("");
    }
  }else{
    if(!nav.cont){
      setHead("Explore",false);
      h=`<div class="tiles">${CONTS.map(k=>{const {native,used}=hitsFor(o=>o.continent===k);return `<button class="tile" style="--fc:var(--c)" data-cont="${k}"><span class="tt"><b>${k}</b></span><small>${native.length} from here</small><small>${used.length} more cooked here</small></button>`}).join("")}</div>`;
    }else if(!nav.place){
      setHead(nav.cont,true);
      const regions={},countries={};
      for(const it of ITEMS)for(const o of [it.origin,...(it.varieties||[])])if(o.continent===nav.cont){regions[o.region]=(regions[o.region]||0)+1;countries[o.country]=(countries[o.country]||0)+1}
      for(const it of ITEMS)for(const u of it.uses)if(CONT_OF[u]===nav.cont)countries[u]=(countries[u]||0)+1;
      const sort=o=>Object.entries(o).filter(([k])=>k&&k!=="undefined").sort((a,b)=>b[1]-a[1]);
      h=`<div class="grp"><h3>Regions</h3><div class="pills">${sort(regions).map(([r,k])=>`<button data-region="${esc(r)}">${esc(r)} · ${k}</button>`).join("")}</div></div>`;
      h+=`<div class="grp"><h3>Countries</h3><div class="cgrid">${sort(countries).sort((a,b)=>display(a[0]).localeCompare(display(b[0]))).map(([c,k])=>`<button class="cbtn" data-country="${esc(c)}">${esc(display(c))}<span>${k}</span></button>`).join("")}</div></div>`;
    }else{
      const [kind,name]=nav.place;setHead(display(name),true);
      h=`<p class="crumb">${esc(nav.cont)} › ${kind==="region"?"region":"country"}</p>`+placeList(display(name),kind==="region"?o=>o.region===name:o=>o.country===name);
    }
  }
  $("groups").innerHTML=h;
}
function renderSearch(q){
  setHead("Search",false);
  const words=q.split(/\s+/);
  const hay=(...xs)=>norm(xs.join(" "));
  const ok=s=>words.every(w=>s.includes(w));
  const places=new Map();
  for(const it of ITEMS)for(const o of [it.origin,...(it.varieties||[])]){
    if(o.country&&ok(norm(display(o.country)+" "+o.country)))places.set("c:"+o.country,["country",o.country,o.continent]);
    if(o.region&&ok(norm(o.region)))places.set("r:"+o.region,["region",o.region,o.continent]);
  }
  for(const k of CONTS)if(ok(norm(k)))places.set("k:"+k,["continent",k,k]);
  const items=[],vars=[];
  for(const it of ITEMS){
    if(ok(hay(it.name,it.sci,it.sub,it.origin.place,it.origin.country,display(it.origin.country),it.origin.region,(it.dishes||[]).join(" "))))items.push(it);
    (it.varieties||[]).forEach((v,i)=>{if(ok(hay(v.name,v.place,v.country,display(v.country),v.region,it.name)))vars.push([it,i])});
  }
  let h="";
  if(places.size)h+=`<div class="grp"><h3>Places</h3><div class="pills">${[...places.values()].slice(0,12).map(([k,n,c])=>`<button data-go-place="${k}" data-name="${esc(n)}" data-cont="${esc(c)}">${esc(display(n))} <small style="color:var(--mute);margin-left:6px">${k}</small></button>`).join("")}</div></div>`;
  if(items.length)h+=`<div class="grp"><h3>Foods · ${items.length}</h3><div class="list">${items.slice(0,80).map(it=>itemRow(it)).join("")}</div></div>`;
  if(vars.length)h+=`<div class="grp"><h3>Varieties · ${vars.length}</h3><div class="list">${vars.slice(0,80).map(([it,i])=>itemRow(it,i)).join("")}</div></div>`;
  $("groups").innerHTML=h||`<p class="empty">Nothing matches "${esc($("search").value)}". Try a food, a variety, a country or a region like "Andes".</p>`;
}
function renderPicker(){renderExplore()}
function renderJourney(){
  $("rail").innerHTML=stops.map((s,i)=>`<article class="card glass" data-i="${i}"><button class="ibtn" data-info="${i}" aria-label="Read more about this stop">${I.info}</button><div class="inner"><div class="yr"><i></i>${esc(s.y)} · ${esc(s.place)}</div><h3>${esc(s.title)}</h3><p><span class="t">${esc(s.text)}</span><span class="l">${esc(lede(s.text))}</span></p>${s.dish?`<div class="dish">${food.tour?"Think of":"Became"}: <b>${esc(s.dish)}</b></div>`:""}</div></article>`).join("")+
   `<article class="card glass end" data-i="${n()}"><div class="inner done"><h3>${food.tour?"Tour complete":"Journey complete"}</h3><p>${esc(short(food.name))}: ${n()} stops, from ${esc(stops[0].place)} to ${esc(stops[n()-1].place)}.</p><div class="row"><button class="btn" id="eReplay">${I.replay}Replay</button><button class="btn primary" id="eNext">Next: ${esc(nextFood().name.replace(/ \(.*\)$/,""))}</button></div></div></article>`;
  $("eReplay").onclick=()=>{go(0,true);play()};
  $("eNext").onclick=()=>open(nextFood().tour?"t/"+nextFood().id:nextFood().id);
  $("tlTitle").textContent=food.name;
  $("tl").innerHTML=stops.map((s,i)=>`<li data-i="${i}"><button data-stop="${i}"><span class="dot"></span><span><span class="y">${esc(s.y)}</span><h3>${esc(s.title)}</h3><small>${esc(s.place)}${s.dish?" · "+esc(s.dish):""}</small></span></button></li>`).join("");
}
const fade=el=>el.classList.toggle("done",el.scrollTop+el.clientHeight>=el.scrollHeight-6);
const fadeAll=()=>document.querySelectorAll(".card .inner").forEach(fade);
const STEPS=["s1","s2","s3","s4","s5"];
function fitCards(){document.querySelectorAll("#rail .card .inner").forEach(el=>{el.classList.remove(...STEPS);for(const k of STEPS){if(el.scrollHeight<=el.clientHeight+1)break;el.classList.add(k)}fade(el)})}
$("icard").addEventListener("scroll",e=>fade(e.target),true);
function placeArrows(){const c=document.querySelector(".card.on")||document.querySelector(".card");if(!c)return;const r=c.getBoundingClientRect(),top=r.top+r.height/2-$("aPrev").offsetHeight/2;$("aPrev").style.top=$("aNext").style.top=top+"px"}
function renderStep(){
  document.querySelectorAll(".card").forEach(c=>c.classList.toggle("on",+c.dataset.i===pos));
  document.querySelectorAll("#tl li").forEach(li=>{const i=+li.dataset.i;li.classList.toggle("seen",i<=pos);li.classList.toggle("on",i===cur())});
  $("fstep").textContent=pos>=n()?"Done":`${pos+1}/${n()}`;fitChip();
  $("bprog").style.width=`${Math.max(0,Math.min(1,(pos+1)/n()))*100}%`;
  $("aPrev").disabled=pos<=0;$("aNext").disabled=pos>=n();
  placeArrows();
  renderDock();
  paintGlobe();
}
/* ---------- catalogue item ---------- */
function renderItem(){
  const it=item,v=vsel>=0?it.varieties[vsel]:null,vs=it.varieties||[];
  let h=`<button class="ibtn" data-info="item" aria-label="Read more about ${esc(it.name)}">${I.info}</button><div class="inner">`;
  const chips=vs.length?`<div class="vars"><h4>${varPlural(vs.length)}</h4><div class="vchips">${vs.map((x,i)=>`<button class="vchip${i===vsel?" on":""}" data-var="${i}" aria-pressed="${i===vsel}">${esc(x.name)}</button>`).join("")}</div></div>`:"";
  if(v)h+=`<div class="yr"><i></i>Variety · ${esc(v.place)}${v.country&&!v.place.includes(display(v.country))?", "+esc(display(v.country)):""}</div><h3>${esc(v.name)}</h3>${chips}<p class="lede"><span class="t">${esc(lede(v.text))} </span><button class="linkbtn" data-var="-1">Back to ${esc(it.name.replace(/ \(.*\)$/,""))}</button></p>`;
  else h+=`<div class="yr"><i></i>From ${esc(narrow()&&it.origin.country?display(it.origin.country):it.origin.place)}</div><h3>${esc(it.name)}</h3>${it.sci?`<p class="sci">${esc(it.sci)}</p>`:""}${it.journey||hasTour(it)?`<button class="btn primary go" data-play="${it.id}">${I.play}${playLabel(it)}</button>`:""}${chips}<p class="lede"><span class="t">${esc(lede(it.text))} </span><button class="linkbtn" data-info="item">Read more</button></p>`;
  $("icard").innerHTML=h+"</div>";
  const el=$("icard").querySelector(".inner");el.scrollTop=0;
  const fit=()=>{el.classList.remove("s1","s2","s3","s4","s5");for(const c of ["s1","s2","s3","s4","s5"]){if(el.scrollHeight<=el.clientHeight+1)break;el.classList.add(c)}};
  fit();requestAnimationFrame(fit);document.fonts?.ready.then(fit);
}
function selectVar(i){
  if(!item)return;vsel=i;
  history.replaceState(history.state,"",routePath({kind:"item",id:item.id,variety:i}));
  renderItem();paintGlobe();
}
function openItem(id,vi){closeSheet();navTo(routePath({kind:"item",id,variety:vi}))}
function surpriseItem(){let it;do it=ITEMS[Math.floor(Math.random()*ITEMS.length)];while(it===item&&ITEMS.length>1);openItem(it.id,-1)}

/* ---------- reading modal ---------- */
let modalFrom=null;
const refLink=r=>r.doi?`https://doi.org/${r.doi}`:`https://search.worldcat.org/search?q=${encodeURIComponent(r.title+" "+(r.by||""))}`;
function refHtml(r){
  const meta=[r.by,r.year,r.kind==="paper"?r.journal:r.pub].filter(Boolean).map(esc).join(" · ");
  return `<li><a href="${esc(refLink(r))}" target="_blank" rel="noopener"><span class="kind">${r.kind==="paper"?I.paper:I.book}</span><span><b>${esc(r.title)}</b><small>${meta}</small>${r.note?`<small class="note">${esc(r.note)}</small>`:""}<span class="via">${r.doi?"Read the paper at the publisher":"Find it in a library near you (WorldCat)"} ${I.ext}</span></span></a></li>`;
}
function openInfo(which){
  pause();closeSheet();
  const isItem=which==="item",it=isItem?item:BYID[food.id],m=isItem?MORE[item.id]:MORE[food.id];
  const name=isItem?it.name:food.name,sci=isItem?it.sci:food.sci;
  const cat=it&&CATALOG.cats.find(c=>c.id===it.cat);
  $("mKick").querySelector("span").textContent=isItem?[cat?.label,it.sub].filter(Boolean).join(" · "):`${food.tour?"Tour":"Journey"} · stop ${Math.min(which,n()-1)+1} of ${n()}`;
  $("mTitle").textContent=name;$("mSci").textContent=sci||"";
  const pit=isItem?item:null;$("mPlay").hidden=!(pit&&(pit.journey||hasTour(pit)));
  if(pit)$("mPlay").innerHTML=`${I.play}${playLabel(pit)}`;
  let h="";
  if(!isItem&&which<n()){const s=stops[which];h+=`<section class="stopbox"><span class="y">${esc(s.y)} · ${esc(s.place)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><p class="d">Became: <b>${esc(s.dish)}</b></p></section>`}
  if(isItem&&vsel>=0){const v=it.varieties[vsel];h+=`<section class="stopbox"><span class="y">Variety · ${esc(v.place)}</span><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p></section>`}
  const about=m?.about||[isItem?it.text:food.intro].concat(it&&!isItem?[]:[]);
  h+=`<section><h4>The story</h4>${about.map(p=>`<p>${esc(p)}</p>`).join("")}${!m&&!isItem&&it?`<p>${esc(it.text)}</p>`:""}</section>`;
  const facts=m?.facts||(it?[{k:"First grown or used",v:`${it.origin.place}${it.origin.country&&!it.origin.place.includes(display(it.origin.country))?", "+display(it.origin.country):""}`},it.since&&{k:"Since",v:it.since},{k:"Region",v:it.origin.region}].filter(Boolean):[]);
  if(facts.length)h+=`<section><h4>Key facts</h4><dl class="facts">${facts.map(f=>`<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("")}</dl></section>`;
  if(m?.debates)h+=`<section><h4>Still debated</h4><p class="debate">${esc(m.debates)}</p></section>`;
  if(it?.uses?.length)h+=`<section><h4>A defining ingredient in</h4><div class="pills">${it.uses.map(c=>`<button data-country="${esc(c)}">${esc(display(c))}</button>`).join("")}</div></section>`;
  if(it?.dishes?.length)h+=`<section><h4>Dishes</h4><div class="pills">${it.dishes.map(d=>`<span>${esc(d)}</span>`).join("")}</div></section>`;
  if(it?.varieties?.length)h+=`<section><h4>${varPlural(it.varieties.length)}</h4><div class="vlist">${it.varieties.map(v=>`<div><b>${esc(v.name)}</b><small>${esc(v.place)}</small><p>${esc(v.text)}</p></div>`).join("")}</div></section>`;
  const seen=new Set(),refs=[...(m?.refs||[]),...(it?.refs||[])].filter(r=>{const k=norm(r.title);if(seen.has(k))return false;seen.add(k);return true});
  const books=refs.filter(r=>r.kind!=="paper"),papers=refs.filter(r=>r.kind==="paper");
  if(refs.length){h+=`<section><h4>Further reading</h4>`;if(books.length)h+=`<p class="datanote" style="margin-bottom:6px">Books</p><ul class="refs">${books.map(refHtml).join("")}</ul>`;if(papers.length)h+=`<p class="datanote" style="margin:14px 0 6px">Research</p><ul class="refs">${papers.map(refHtml).join("")}</ul>`;h+=`</section>`}
  h+=`<section><h4>About this information</h4><p class="datanote">These notes are written for Food Atlas from the books and papers above and the wider research on domestication and food history. Dates are approximate, and some origins are still argued over; where scholars disagree we say so. Research links open the publisher's page through the paper's DOI. Book links search WorldCat, the worldwide library catalogue, so you can find a copy near you. Country shapes from Natural Earth.</p></section>`;
  $("mBody").innerHTML=h;$("mBody").scrollTop=0;
  modalFrom=document.activeElement;
  $("modal").classList.add("on");$("mscrim").classList.add("on");$("modal").inert=false;
  $("mClose").focus({preventScroll:true});
}
function closeInfo(){if(!$("modal").classList.contains("on"))return false;$("modal").classList.remove("on");$("mscrim").classList.remove("on");$("modal").inert=true;modalFrom?.focus?.({preventScroll:true});return true}

function layoutGlobe(){
  const el=$("globe");
  if(!narrow()){el.style.top=el.style.bottom="";return}
  const over=[$("hero"),$("rail"),$("icard")].filter(x=>!x.classList.contains("off")&&!x.classList.contains("hide"));
  const top=document.querySelector(".top").getBoundingClientRect().bottom+6;
  let low=innerHeight-($("dock").getBoundingClientRect().height+20);
  for(const x of over){const r=(x===$("rail")?(x.querySelector(".card")||x):x).getBoundingClientRect();if(r.height)low=Math.min(low,r.top)}
  el.style.top=(top-14)+"px";el.style.bottom=Math.max(0,innerHeight-low-8)+"px";
  if(world)world.width(el.clientWidth).height(el.clientHeight);
}
function fitAlt(){const el=$("globe"),H=el.clientHeight||1,W=el.clientWidth||1,f=Math.min(.84,.9*W/H),th=Math.atan(f*Math.tan(25*Math.PI/180));return 1/Math.sin(th)-1}
let userAlt=null;
function view(lat,lng,deskAlt,deskOff,ms){
  if(narrow())world.pointOfView({lat,lng,altitude:userAlt??fitAlt()},reduce?0:ms);
  else world.pointOfView({lat:lat-deskOff,lng,altitude:userAlt??deskAlt},reduce?0:ms);
}
function paintGlobe(){
  if(!world)return;
  layoutGlobe();
  if(item){
    const it=item,c=it.color,o={...it.origin,kind:"origin",lbl:it.origin.place};
    const vp=(it.varieties||[]).map((x,i)=>({...x,vi:i,kind:"var",lbl:x.name}));
    const focus=vsel>=0?vp[vsel]:o,uses=new Set(it.uses);
    world.arcsData(vp.filter(x=>Math.abs(x.lat-o.lat)+Math.abs(x.lng-o.lng)>4).map(x=>({a:o,b:x,live:x===focus})))
      .arcColor(d=>d.live?["#fff3e8",c]:[rgba(c,.55),rgba(c,.55)])
      .pointsData([o,...vp]).pointColor(d=>d===focus||d.kind==="origin"?"#fff":c).pointRadius(d=>d.kind==="origin"?.6:.42)
      .labelsData([focus]).ringsData([focus]).ringColor(()=>t=>rgba(c,1-t))
      .polygonCapColor(f=>{const k=f.properties.name;return k===focus.country?rgba(c,.92):uses.has(k)?rgba(c,.5):LAND});
    world.controls().autoRotate=false;
    view(focus.lat,focus.lng,1.8,6,1300);
    return;
  }
  if(!food){
    world.arcsData([]).labelsData([]).ringsData([])
      .pointsData(FOODS.map(f=>({...f.stops[0],food:f}))).pointColor(d=>d.food.color).pointRadius(.75)
      .polygonCapColor(()=>LAND);
    world.controls().autoRotate=!reduce;
    view(12,20,1.9,0,1400);
    return;
  }
  const c=food.color,i=cur(),here=stops[i];
  const seen=stops.slice(0,i+1),visited=new Set(seen.map(s=>s.country).filter(Boolean));
  const arcs=[];for(let k=1;k<=i;k++){const s=stops[k];if(s.from!==null)arcs.push({a:stops[s.from],b:s,live:k===i&&pos<n()})}
  world.arcsData(arcs).arcColor(d=>d.live?["#fff3e8",c]:[c,c])
    .pointsData(seen).pointColor(()=>"#fff").pointRadius(.45)
    .labelsData(seen).ringsData(here&&pos<n()?[here]:[]).ringColor(()=>t=>rgba(c,1-t))
    .polygonCapColor(f=>f.properties.name===here?.country?rgba(c,.9):visited.has(f.properties.name)?rgba(c,.5):LAND);
  world.controls().autoRotate=false;
  if(here)view(here.lat,here.lng,1.75,6,Math.max(700,1700/speed));
}

/* ---------- flow ---------- */
function go(i,instant){
  pos=Math.max(0,Math.min(n(),i));
  const card=document.querySelector(`.card[data-i="${pos}"]`),rail=$("rail");
  if(card)rail.scrollTo({left:card.offsetLeft-(rail.clientWidth-card.offsetWidth)/2,behavior:reduce||instant?"auto":"smooth"});
  if(pos>=n())pause();
  renderStep();
}
function play(){if(timer)return;if(pos>=n())go(0,true);timer=setInterval(()=>{if(pos>=n())return pause();go(pos+1)},STEP/speed);renderDock()}
function pause(){clearInterval(timer);timer=null;if(food)renderDock()}
function togglePlay(){if(timer)return pause();if(pos>=n()){go(0,true)}play();if(pos<0)go(0)}
const nextFood=()=>{if(!food.tour)return FOODS[(FOODS.indexOf(food)+1)%FOODS.length];const it=BYID[food.id],l=ITEMS.filter(i=>i.cat===it.cat&&hasTour(i));return tourOf(l[(l.indexOf(it)+1)%l.length])};
const usesStops=it=>(it.uses||[]).filter(c=>PT[c]&&c!==it.origin.country).slice(0,8);
const hasTour=it=>!it.journey&&((it.varieties||[]).length>0||usesStops(it).length>0);
function tourOf(it){
  const o=it.origin;
  const st=[{y:it.since||"Where it began",place:o.place,country:o.country,lat:o.lat,lng:o.lng,title:"Where it began",text:it.text,dish:(it.dishes||[]).join(" · "),from:null}];
  for(const v of it.varieties||[])st.push({y:"Variety",place:v.place,country:v.country,lat:v.lat,lng:v.lng,title:v.name,text:v.text,dish:"",from:0});
  const nm=it.name.replace(/ \(.*\)$/,"");
  for(const c of usesStops(it)){
    const d=display(c),ds=(it.dishes||[]).filter(x=>x.includes(c)||x.includes(d)).map(x=>x.replace(/\s*\([^)]*\)\s*$/,""));
    st.push({y:"Today",place:d,country:c,lat:PT[c].lat,lng:PT[c].lng,title:`${nm} in ${d}`,text:`${nm} is one of the defining ingredients of ${d}'s kitchen.`,dish:ds.join(" · "),from:0});
  }
  return {id:it.id,name:it.name,sci:it.sci,color:it.color,intro:it.text,stops:st,tour:true};
}
const playLabel=it=>it.journey?"Follow its journey":"Play the tour";
function playItem(it){closeInfo();open(it.journey?it.id:"t/"+it.id)}
function surprise(){let f;do f=FOODS[Math.floor(Math.random()*FOODS.length)];while(f===food&&FOODS.length>1);open(f.id)}
function open(id){closeSheet();navTo(id.startsWith("t/")?routePath({kind:"tour",id:id.slice(2)}):routePath({kind:"journey",id}))}
function navTo(p){if(location.pathname+location.search!==p)history.pushState(null,"",p);route()}

function route(){
  pause();closeSheet();
  closeInfo();
  const id=routeKey(parseRoute(location.pathname,location.search));
  $("icard").classList.add("off");item=null;vsel=-1;
  if(id.startsWith("i/")){
    const [,iid,v]=id.split("/"),it=BYID[iid];
    if(it){
      food=null;stops=[];pos=-1;item=it;vsel=v&&it.varieties?.[+v.slice(1)]?+v.slice(1):-1;
      setColor(it.color);document.body.className="item";
      $("hero").classList.add("hide");$("rail").classList.add("off");$("rail").innerHTML="";$("icard").classList.remove("off");
      $("brand").hidden=$("speed").hidden=true;$("foodchip").hidden=$("close").hidden=false;$("fname").textContent=short(it.name);
      $("fstep").textContent=CATALOG.cats.find(c=>c.id===it.cat)?.label||"";fitChip();
      document.title=`${it.name} · Food Atlas`;
      renderItem();renderDock();paintGlobe();return;
    }
  }
  food=FOODS.find(f=>f.id===id)||null;
  if(!food&&id.startsWith("t/")&&BYID[id.slice(2)]&&hasTour(BYID[id.slice(2)]))food=tourOf(BYID[id.slice(2)]);
  if(!food){
    stops=[];pos=-1;setColor("#d8402b");document.body.className="home";
    $("hero").classList.remove("hide");$("rail").classList.add("off");$("rail").innerHTML="";
    $("foodchip").hidden=$("close").hidden=$("speed").hidden=true;$("brand").hidden=false;
    document.title="Food Atlas";renderDock();paintGlobe();return;
  }
  stops=food.stops.map((s,i)=>({...s,from:s.from===undefined?(i?i-1:null):s.from}));
  setColor(food.color);document.body.className="trip";
  $("hero").classList.add("hide");$("rail").classList.remove("off");
  $("brand").hidden=true;$("foodchip").hidden=$("close").hidden=$("speed").hidden=false;$("fname").textContent=short(food.name);
  document.title=`${food.name} · Food Atlas`;
  renderJourney();pos=-1;go(0,true);play();
  requestAnimationFrame(()=>{fitCards();fadeAll();placeArrows();layoutGlobe()});document.fonts?.ready.then(()=>{fitCards();fadeAll();placeArrows();layoutGlobe()});
}

/* ---------- sheets ---------- */
function openSheet(id){pause();closeSheet();if(id==="picker")renderExplore();sheet=id;$(id).classList.add("on");$("scrim").classList.add("on");if(id==="picker"&&!narrow())$("search").focus();if(id==="timeline")document.querySelector("#tl li.on")?.scrollIntoView({block:"center"})}
function closeSheet(){if(!sheet)return;$(sheet).classList.remove("on");$("scrim").classList.remove("on");sheet=null}

/* ---------- events ---------- */
$("brand").onclick=()=>navTo("/");
$("close").onclick=()=>navTo("/");
$("aPrev").onclick=()=>{pause();go(pos-1)};
$("aNext").onclick=()=>{pause();go(pos+1)};
function showSpeed(){$("speedLbl").textContent=`${speed}×`;$("speed").setAttribute("aria-label",`Playback speed ${speed}×, tap to change`)}
$("speed").onclick=()=>{speed=SPEEDS[(SPEEDS.indexOf(speed)+1)%SPEEDS.length];try{localStorage.setItem("atlas-speed",speed)}catch(e){}showSpeed();if(timer){pause();play()}};
showSpeed();
$("rail").addEventListener("scroll",e=>{if(e.target!==$("rail"))fade(e.target)},true);
addEventListener("resize",()=>{fitChip();fitCards();fadeAll();placeArrows();if(world){layoutGlobe();paintGlobe()}});
{let sx=0,sy=0,sl=0;const r=$("rail");
 r.addEventListener("touchstart",e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sl=r.scrollLeft},{passive:true});
 r.addEventListener("touchend",e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
   if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.3)return;
   setTimeout(()=>{if(Math.abs(r.scrollLeft-sl)<8){pause();go(pos+(dx<0?1:-1))}},260)},{passive:true});}
$("scrim").onclick=closeSheet;
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeSheet);
$("search").oninput=()=>{renderExplore();$("pbody").scrollTop=0};
$("mClose").onclick=closeInfo;$("mPlay").onclick=()=>item&&playItem(item);$("mscrim").onclick=closeInfo;$("modal").inert=true;
$("pBack").onclick=()=>{if(nav.tab==="cat"){nav.cat=null;nav.sub=null}else if(nav.place)nav.place=null;else nav.cont=null;renderExplore();$("pbody").scrollTop=0};
document.addEventListener("click",e=>{
  const t=e.target;let b;
  if((b=t.closest("[data-tab]"))){nav.tab=b.dataset.tab;$("search").value="";renderExplore();$("pbody").scrollTop=0;return}
  if((b=t.closest("[data-play]"))){playItem(BYID[b.dataset.play]);return}
  if((b=t.closest("[data-item]"))){openItem(b.dataset.item,b.dataset.var!=null?+b.dataset.var:-1);return}
  if((b=t.closest("[data-var]"))){selectVar(+b.dataset.var);return}
  if((b=t.closest("[data-info]"))){openInfo(b.dataset.info==="item"?"item":+b.dataset.info);return}
  if((b=t.closest("[data-go-place]"))){const k=b.dataset.goPlace,nm=b.dataset.name;$("search").value="";nav.tab="place";if(k==="continent"){nav.cont=nm;nav.place=null}else{nav.cont=b.dataset.cont;nav.place=[k,nm]}renderExplore();$("pbody").scrollTop=0;return}
  if((b=t.closest("[data-cat]"))){nav.cat=b.dataset.cat;nav.sub=null;renderExplore();$("pbody").scrollTop=0;return}
  if((b=t.closest("[data-sub]"))){nav.sub=b.dataset.sub||null;renderExplore();return}
  if((b=t.closest("[data-cont]"))){nav.cont=b.dataset.cont;nav.place=null;renderExplore();$("pbody").scrollTop=0;return}
  if((b=t.closest("[data-region]"))){nav.place=["region",b.dataset.region];renderExplore();$("pbody").scrollTop=0;return}
  if((b=t.closest("[data-country]"))){const c=b.dataset.country;closeInfo();$("search").value="";nav.tab="place";nav.cont=CONT_OF[c]||nav.cont;nav.place=["country",c];renderExplore();openSheet("picker");$("pbody").scrollTop=0;return}
  const f=t.closest("[data-food]");if(f){open(f.dataset.food);return}
  const s=e.target.closest("[data-stop]");if(s){closeSheet();pause();go(+s.dataset.stop)}
});
$("rail").addEventListener("scroll",()=>{
  clearTimeout(userScroll);
  userScroll=setTimeout(()=>{
    const r=$("rail"),mid=r.scrollLeft+r.clientWidth/2;let best=0,bd=1e9;
    r.querySelectorAll(".card").forEach(c=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=+c.dataset.i}});
    if(best!==pos){pause();pos=best;renderStep()}
  },140);
},{passive:true});
addEventListener("keydown",e=>{
  if(e.key==="Escape"&&closeInfo())return;
  if($("modal").classList.contains("on"))return;
  if(e.target.closest("input"))return e.key==="Escape"&&closeSheet();
  if(e.key==="Escape"){if(sheet)closeSheet();else if(item||food)navTo("/");return}
  if(!food||sheet)return;
  if(e.key==="ArrowRight"){pause();go(pos+1)}
  if(e.key==="ArrowLeft"){pause();go(pos-1)}
  if(e.key===" "){e.preventDefault();togglePlay()}
});
addEventListener("popstate",route);

/* ---------- boot ---------- */
async function boot(){
  try{
    FOODS=foods;CATS=categories;
  }catch(err){$("loading").textContent="The food data could not load.";return}
  try{CATALOG=await (await fetch("/data/catalog.json")).json();ITEMS=CATALOG.items;CONT_OF=CATALOG.contOf||{};ITEMS.forEach(i=>BYID[i.id]=i)}catch(e){}
  try{MORE=await (await fetch("/data/more.json")).json()}catch(e){}
  $("quick").innerHTML=FOODS.slice(0,12).map(f=>`<button class="qchip" style="--fc:${f.color}" data-food="${f.id}"><i></i>${esc(f.name)}</button>`).join("")+`<button class="qchip" id="qmore">Explore all ${ITEMS.length||FOODS.length} foods</button>`;
  $("qmore").onclick=()=>openSheet("picker");
  renderPicker();
  let countries=[];
  try{
    const topo=await (await fetch("/countries-110m.json")).json();
    countries=feature(topo,topo.objects.countries).features.filter(f=>f.properties.name!=="Antarctica");
    for(const f of countries){
      const polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
      let best=null,ba=-1;
      for(const poly of polys){const r=poly[0];let a=0,x=0,y=0;for(let k=0,j=r.length-1;k<r.length;j=k++){const c=r[j][0]*r[k][1]-r[k][0]*r[j][1];a+=c;x+=(r[j][0]+r[k][0])*c;y+=(r[j][1]+r[k][1])*c}if(Math.abs(a)>ba){ba=Math.abs(a);best=[x/(3*a),y/(3*a)]}}
      if(best)PT[f.properties.name]={lng:best[0],lat:best[1]};
    }
  }catch(e){}
  route();
  try{
    if(!countries.length)throw new Error("no map");
    const el=$("globe");
    const {default:Globe}=await import("globe.gl");
    world=new Globe(el,{animateIn:!reduce})
      .backgroundColor("rgba(0,0,0,0)").showAtmosphere(true).atmosphereColor("#bfe3dc").atmosphereAltitude(.2)
      .polygonsData(countries).polygonAltitude(.008).polygonCapColor(()=>LAND)
      .polygonSideColor(()=>"rgba(0,0,0,.15)").polygonStrokeColor(()=>"rgba(23,67,74,.5)")
      .arcStartLat(d=>d.a.lat).arcStartLng(d=>d.a.lng).arcEndLat(d=>d.b.lat).arcEndLng(d=>d.b.lng)
      .arcStroke(d=>d.live?1.2:.65).arcAltitudeAutoScale(.3)
      .arcDashLength(d=>d.live?.35:1).arcDashGap(d=>d.live?.15:0).arcDashAnimateTime(d=>d.live&&!reduce?1600:0)
      .pointLat("lat").pointLng("lng").pointAltitude(.02)
      .pointLabel(d=>d.food?`<b>${esc(d.food.name)}</b><br>from ${esc(d.place)}`:d.kind==="var"?`<b>${esc(d.name)}</b><br>${esc(d.place)}`:esc(d.place))
      .labelLat("lat").labelLng("lng").labelText(d=>d.lbl||d.place).labelSize(()=>narrow()?1.8:1.1).labelDotRadius(.5)
      .labelColor(()=>"rgba(255,255,255,.95)").labelResolution(3).labelAltitude(.025)
      .ringLat("lat").ringLng("lng").ringMaxRadius(5).ringPropagationSpeed(2.5).ringRepeatPeriod(reduce?0:1100)
      .onPointClick(d=>{if(d.kind)selectVar(d.kind==="var"?d.vi:-1);else if(d.food)open(d.food.id);else{pause();go(stops.indexOf(d))}})
      .onLabelClick(d=>{if(d.kind)return;pause();go(stops.indexOf(d))});
    world.globeMaterial().color.set("#1d5560");
    world.controls().autoRotateSpeed=.35;
    el.addEventListener("pointerdown",()=>{world.controls().autoRotate=false});
    {let a0=null,t=null;
     const begin=()=>{if(a0==null)a0=world.pointOfView().altitude;clearTimeout(t)};
     const settle=()=>{clearTimeout(t);t=setTimeout(()=>{const a=world.pointOfView().altitude;if(a0!=null&&Math.abs(a-a0)/a0>.03)userAlt=a;a0=null},450)};
     el.addEventListener("touchstart",e=>{if(e.touches.length>1)begin()},{passive:true});
     el.addEventListener("touchend",e=>{if(a0!=null&&!e.touches.length)settle()},{passive:true});
     el.addEventListener("wheel",()=>{begin();settle()},{passive:true});}
    const fit=()=>world.width(el.clientWidth).height(el.clientHeight);
    const ro=new ResizeObserver(fit);ro.observe(el);fit();
    $("loading").remove();
    paintGlobe();
  }catch(err){$("loading").textContent="The globe could not load. The stories still work."}
}
boot();
}
