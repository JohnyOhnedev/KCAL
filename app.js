/* KCAL — app logic. All data stays in localStorage on this device.
   Rendering uses string-built HTML + single innerHTML writes so lists
   re-render in one layout pass (cheap on low-end Android GPUs). */
(function(){
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const fmt = n => Math.round(n).toLocaleString("en-IN");
const KEY = "kcal-v1";
const APP_VERSION = "2.0.0";
const isAndroid = /Android/i.test(navigator.userAgent);
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const iso = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const todayISO = () => iso(new Date());
const addDays = (base,n) => { const d=new Date(base); d.setDate(d.getDate()+n); return d; };
const esc = s => String(s||"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* First grapheme cluster — keeps Malayalam conjuncts (പു, ക…) intact in tiles */
const seg = ("Segmenter" in Intl) ? new Intl.Segmenter(undefined,{granularity:"grapheme"}) : null;
function glyphOf(str){
  const s=String(str||"?").trim(); if(!s) return "?";
  if(seg){ for(const part of seg.segment(s)) return part.segment; }
  return s.charAt(0);
}

/* ── State ─────────────────────────────────────────────── */
let state;
try{ state = JSON.parse(localStorage.getItem(KEY)) || null; }catch(e){ state=null; }
if(!state || typeof state!=="object"){
  state = { goal:2000, waterGoal:8, sleepGoalH:8, theme:"dark", name:"", water:{}, logs:{}, custom:[], favs:[], glassMl:250, history:{}, sleep:{}, schemaVersion:2,
    proteinGoal:0, carbGoal:0, fatGoal:0,
    body:{sex:"male", age:24, height:175, weight:70, activity:"1.55", pace:"500", goal:"maintain"},
    weights:{}, fast:null, fastLog:[] };
}
if(!state.history) state.history = {};
if(!state.sleep) state.sleep = {};
/* True-zero reset (v1.1.1): wipe all demo/seeded tracking from earlier builds.
   From now on, only real logs from the present day onward are ever stored. */
if(!state.schemaVersion || state.schemaVersion < 2){
  state.logs={}; state.history={}; state.sleep={}; state.water={};
  state.weights={}; state.fast=null; state.fastLog=[]; state.custom=[]; state.favs=[];
  state.schemaVersion=2;
}
if(!state.sleepGoalH) state.sleepGoalH = 8;
if(!state.body || typeof state.body!=="object") state.body = {sex:"male", age:24, height:175, weight:70, activity:"1.55", pace:"500", goal:"maintain"};
if(!state.weights) state.weights = {};
if(!state.body.targetWeight) state.body.targetWeight = state.body.weight || 70;
if(!state.favs) state.favs = [];
if(!state.glassMl) state.glassMl = 250;
if(!("fast" in state)) state.fast = null;
if(!state.fastLog) state.fastLog = [];
if(!state.fastGoalH) state.fastGoalH = 16;
if(typeof state.proteinGoal!=="number") state.proteinGoal = 0;
if(typeof state.carbGoal!=="number") state.carbGoal = 0;
if(typeof state.fatGoal!=="number") state.fatGoal = 0;
const THEMES = ["dark","light","midnight","forest","ember"];
if(!THEMES.includes(state.theme)) state.theme = "dark";
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} };
/* Boot-proofing: if data.js ever fails to parse, fall back to empty tables
   instead of crashing before the first render (which left Fast/Sleep dead). */
if(!window.KCAL_FOODS) window.KCAL_FOODS = [];
if(!window.KCAL_CATS) window.KCAL_CATS = ["All","Breakfast","Lunch","Snacks","Drinks","Dinner"];
if(!window.KCAL_MEALS) window.KCAL_MEALS = ["Breakfast","Lunch","Evening","Dinner"];
if(!window.KCAL_TONES) window.KCAL_TONES = [{bg:"#E7D9BE",fg:"#6B4F1D"}];
const allFoods = () => window.KCAL_FOODS.concat(state.custom);
const todayLogs = () => state.logs[todayISO()] || [];
/* Macro targets: weight-based plan values after “Use recommended”, else the default calorie split. */
function macroTargets(){
  return {
    p: state.proteinGoal>0 ? state.proteinGoal : Math.round(state.goal*0.18/4),
    c: state.carbGoal>0 ? state.carbGoal : Math.round(state.goal*0.50/4),
    f: state.fatGoal>0 ? state.fatGoal : Math.round(state.goal*0.32/9)
  };
}

/* ── Toast ─────────────────────────────────────────────── */
let userGestured=false;
addEventListener("pointerdown",()=>{ userGestured=true; },{capture:true});
function buzz(ms){ try{ if(userGestured && navigator.vibrate) navigator.vibrate(ms); }catch(e){} }
let toastTimer;
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"), 2200);
}

/* ── Theme ─────────────────────────────────────────────── */
function applyTheme(t){
  state.theme = THEMES.includes(t) ? t : "dark";
  document.documentElement.dataset.theme = state.theme;
  $$("[data-theme-btn]").forEach(b=>b.classList.toggle("sel", b.dataset.themeBtn===state.theme));
  save();
}
$$("[data-theme-btn]").forEach(b=>b.addEventListener("click",()=>{ applyTheme(b.dataset.themeBtn); buzz(8); }));

/* ── Navigation + liquid tab indicator ───────────────────
   The active pill behaves like liquid: it stretches to cover the
   gap between tabs, squashes, then settles — while a droplet arcs
   across. Everything animates via WAAPI transforms (no layout). */
let indState=null, indAnim=null, currentView="today";
function tabGeom(view){
  const bar=$(".tabbar"), tab=$(`.tab[data-nav="${view}"]`);
  if(!bar||!tab) return null;
  const br=bar.getBoundingClientRect(), tr=tab.getBoundingClientRect();
  const x=tr.left-br.left;
  return {x, w:tr.width, cx:x+tr.width/2};
}
function setIndicator(view, animate){
  const ind=$("#tabIndicator"), end=tabGeom(view);
  if(!ind||!end) return;
  const tab=$(`.tab[data-nav="${view}"]`);
  if(tab){ tab.classList.remove("pop"); void tab.offsetWidth; tab.classList.add("pop"); }
  if(!animate || !indState || Math.abs(end.x-indState.x)<1){
    if(indAnim){ indAnim.cancel(); indAnim=null; }
    ind.style.width=end.w+"px";
    ind.style.transform=`translate3d(${end.x}px,0,0)`;
    indState={x:end.x,w:end.w};
    return;
  }
  const start={x:indState.x,w:indState.w};
  const base=end.w;
  const spanX=Math.min(start.x,end.x);
  const spanW=Math.abs(end.x+end.w-(start.x+start.w)) + Math.min(start.w,end.w);
  const overX = end.x + (end.x>start.x? 5:-5);
  ind.style.width=base+"px";
  if(indAnim) indAnim.cancel();
  indAnim = ind.animate([
    {transform:`translate3d(${start.x}px,0,0) scale(${start.w/base},1)`},
    {transform:`translate3d(${spanX}px,0,0) scale(${spanW/base},0.8)`, offset:0.42},
    {transform:`translate3d(${overX}px,0,0) scale(${end.w/base*0.93},1.14)`, offset:0.74},
    {transform:`translate3d(${end.x}px,0,0) scale(1,1)`}
  ], {duration:420, easing:"cubic-bezier(.22,1.18,.36,1)", fill:"forwards"});
  indAnim.onfinish=()=>{
    ind.style.transform=`translate3d(${end.x}px,0,0)`;
    if(indAnim){ indAnim.cancel(); indAnim=null; }
  };
  /* droplet arcs from old tab centre to new one */
  const drop=$("#tabDrop");
  if(drop){
    const dx=end.cx-start.x-start.w/2, midDx=dx*0.5;
    drop.style.left=(start.x+start.w/2-6)+"px";
    drop.animate([
      {transform:"translate3d(0,0,0) scale(.5)", opacity:0},
      {transform:"translate3d(0,0,0) scale(.7)", opacity:1, offset:0.15},
      {transform:`translate3d(${midDx}px,-17px,0) scale(1.15,0.9)`, opacity:1, offset:0.5},
      {transform:`translate3d(${dx}px,0,0) scale(.85,1.2)`, opacity:1, offset:0.8},
      {transform:`translate3d(${dx}px,0,0) scale(.4)`, opacity:0}
    ], {duration:380, easing:"cubic-bezier(.22,1.12,.36,1)"});
  }
  indState={x:end.x,w:end.w};
}
const VIEW_ORDER = ["today","foods","progress","profile"];
function go(view){
  const changed = view!==currentView;
  const dir = VIEW_ORDER.indexOf(view) - VIEW_ORDER.indexOf(currentView);
  currentView=view;
  const target=document.querySelector(`.view[data-view="${view}"]`);
  if(target){
    target.classList.remove("dir-next","dir-prev");
    if(changed && dir!==0){ void target.offsetWidth; target.classList.add(dir>0?"dir-next":"dir-prev"); }
  }
  $$(".view").forEach(v=>v.classList.toggle("active", v.dataset.view===view));
  $$(".tab").forEach(t=>t.classList.toggle("active", t.dataset.nav===view));
  if(changed) $("#screen").scrollTop=0;
  setIndicator(view, changed);
  if(changed) buzz(6);
  if(view==="progress") renderProgress();
}
let resizeDeb;
addEventListener("resize",()=>{ clearTimeout(resizeDeb); resizeDeb=setTimeout(()=>setIndicator(currentView,false),120); });
$$(".tab").forEach(t=>t.addEventListener("click",()=>go(t.dataset.nav)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
$("#avatarBtn").addEventListener("click",()=>go("profile"));
$("#avatarBtn").addEventListener("keydown",e=>{ if(e.key==="Enter") go("profile"); });

/* ── Greeting & date ───────────────────────────────────── */
function paintHeader(){
  const now=new Date(), h=now.getHours();
  const greet = h<5 ? "രാത്രി വന്ദനം" : h<12 ? "സുപ്രഭാതം" : h<17 ? "ഉച്ചവന്ദനം" : "ശുഭ സന്ധ്യ";
  $("#greeting").textContent = greet + (state.name ? ", " + state.name.split(" ")[0] : "");
  $("#dateLine").textContent = now.toLocaleDateString("en-IN",{weekday:"long", day:"numeric", month:"long"});
  $("#avatarInitial").textContent = (state.name||"K").trim().charAt(0).toUpperCase() || "K";
}

/* ── Totals / macros ───────────────────────────────────── */
function totals(list){
  return list.reduce((a,l)=>({
    kcal:a.kcal+l.kcal*l.qty, p:a.p+l.p*l.qty, c:a.c+l.c*l.qty, f:a.f+l.f*l.qty,
    fibre:a.fibre+(l.fibre||0)*l.qty, sugar:a.sugar+(l.sugar||0)*l.qty, sodium:a.sodium+(l.sodium||0)*l.qty
  }), {kcal:0,p:0,c:0,f:0,fibre:0,sugar:0,sodium:0});
}
const CIRC = 2*Math.PI*58;
function animateNumber(el, to){
  const from = parseInt((el.dataset.v||"0"),10), t0=performance.now(), dur=650;
  function step(t){
    const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
    el.textContent = fmt(from+(to-from)*e);
    if(k<1) requestAnimationFrame(step); else el.dataset.v=to;
  }
  requestAnimationFrame(step);
}
function macroRows(el, t, compact){
  const mt=macroTargets();
  const rows=[
    ["Protein", t.p, mt.p, "p", "g"],
    ["Carbs",   t.c, mt.c, "c", "g"],
    ["Fat",     t.f, mt.f, "f", "g"],
    ["Fibre",   t.fibre, 28, "fibre", "g"],
    ["Sugar",   t.sugar, 50, "sugar", "g"]
  ];
  el.innerHTML = (compact? rows.slice(0,3) : rows).map(([label,val,target,cls,u])=>{
    const pct=Math.min(100, target? val/target*100:0);
    const over = target>0 && val>target;
    return `<div class="macro-row${over?" over":""}"><div class="m-top"><span>${label}${over?` <em class="over-tag">OVER</em>`:""}</span><span><b>${Math.round(val)}${u}</b> / ${target}${u}</span></div>
      <div class="m-bar"><div class="m-fill ${cls}" data-w="${pct}"></div></div></div>`;
  }).join("");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    el.querySelectorAll(".m-fill").forEach(f=>f.style.transform=`scaleX(${Math.min(1, (parseFloat(f.dataset.w)||0)/100)})`);
  }));
}

/* ── Today ─────────────────────────────────────────────── */
function dayTotal(dateISO){
  if(dateISO===todayISO()) return Math.round(totals(todayLogs()).kcal);
  return state.history[dateISO] || 0;
}
function renderWeekStrip(){
  const labels=["S","M","T","W","T","F","S"];
  let html="";
  for(let i=6;i>=0;i--){
    const d=addDays(new Date(), i*-1), total=dayTotal(iso(d));
    const done = total>0 && total<=state.goal*1.08;
    const txt = done ? "✓" : total>=1000 ? (total/1000).toFixed(1).replace(/\.0$/,"")+"k" : fmt(total);
    html+=`<div class="day-chip ${done?"done":""} ${i===0?"today":""}"><span class="d-lab">${labels[d.getDay()]}</span><span class="d-ring">${txt}</span></div>`;
  }
  $("#weekStrip").innerHTML=html;
  const streak=streakDays();
  $("#weekMeta").textContent = streak>0
    ? `${streak}-day logging streak — ${todayLogs().length? "keep it alive today.":"log something today to keep it alive."}`
    : "Log today to start a streak. Small days, repeated, win.";
}
/* ── Personalised motivation, read from today's actual food ── */
function buildMotivation(list, t){
  const proteinGoal = macroTargets().p;
  const badges=[];
  if(!list.length){
    return { title:"A blank banana leaf", badges:[],
      text:"Nothing logged yet — and that's fine. Today is unwritten. Log your first meal and watch this space turn into a coach that actually knows what you ate.",
      tip:"Tomorrow starts at breakfast: add one protein (egg, fish or kadala), one green, and a glass of water before tea." };
  }
  const top=[...list].sort((a,b)=>b.kcal*b.qty-a.kcal*a.qty)[0];
  const name=top.name;
  const has=(re)=>list.some(l=>re.test(l.name));
  const count=re=>list.filter(l=>re.test(l.name)).length;
  const fried = count(/fry|pori|chips|burger|pizza|parotta|fries|pakora|samosa|bonda|murukku|nacho|cutlet|roll|wings|ribs/i);
  const fruit = count(/apple|banana|mango|watermelon|papaya|guava|grape|dates|orange|pineapple|elaneer|tender coconut|fruit|smoothie|avocado/i);
  const greens = count(/thoran|avial|sambar|koottu|salad|dal|spinach|palak|quinoa|bharta|gobi|bhindi|erissery|olan|kalan|pachadi|kichadi/i);
  const sweets = count(/jamun|jalebi|payasam|kheer|kulfi|ice cream|gelato|tiramisu|cheesecake|brownie|donut|cookie|pie|kunafa|baklava|churros|mango sticky/i);
  const pPct = proteinGoal? t.p/proteinGoal:0;
  const waterG = waterGlasses(), sleep = state.sleep[todayISO()];
  const sleepMins = sleep? sleepMinutes(sleep.bed,sleep.wake):0;

  if(pPct>=0.9) badges.push(["Protein powerhouse","good"]);
  else if(pPct>=0.55) badges.push(["Protein building","good"]);
  if(t.fibre>=22) badges.push(["Fibre hero","good"]);
  else if(t.fibre<8 && t.kcal>500) badges.push(["Fibre is low","watch"]);
  if(t.sugar>50) badges.push(["Sugar overshoot","watch"]);
  else if(t.sugar<=25 && t.kcal>800) badges.push(["Sugar smart","good"]);
  if(t.sodium>2300) badges.push(["Salt-heavy day","watch"]);
  else if(t.sodium>0 && t.sodium<1500) badges.push(["Salt steady","good"]);
  if(fried>=2) badges.push(["Fried-food fan","watch"]);
  if(fruit>=1) badges.push(["Fruit fresh","good"]);
  if(greens>=2) badges.push(["Veggie strong","good"]);
  if(waterG>=state.waterGoal) badges.push(["Hydration hero","good"]);
  else if(waterG<=2 && t.kcal>600) badges.push(["Water needed","watch"]);
  if(sleepMins>=state.sleepGoalH*60) badges.push(["Well rested","good"]);
  if(t.kcal>=state.goal*0.9 && t.kcal<=state.goal*1.05) badges.push(["Goal range","good"]);

  let title, text, tip;
  if(t.sugar>60 || sweets>=2){
    title="Sweet today — steady tomorrow";
    text=`Your ${name} and friends brought the sugar up (${Math.round(t.sugar)}g so far). Nothing is ruined: one sweet day doesn't define you. Tomorrow, let fruit do the sweet-talking and save dessert for one planned moment you truly enjoy.`;
    tip="Tomorrow: swap one sweet for a fruit or tender coconut water — same sweetness, plus fibre and hydration.";
  } else if(pPct<0.5 && t.kcal>500){
    title="Fuel up tomorrow, gently";
    text=`Today's plate (${name} leading the way) ran light on protein — about ${Math.round(pPct*100)}% of your target. Protein is what keeps evening cravings quiet. Tomorrow doesn't need a diet overhaul, just one deliberate protein at lunch.`;
    tip="Tomorrow: add ONE protein anchor — an egg curry, a piece of fish, chicken tikka, or a Greek-yogurt parfait.";
  } else if(fried>=3){
    title="Crispy today, crunchy tomorrow";
    text=`Fried favourites showed up ${fried} times today — ${name} among them. Delicious, and also the fastest way calories sneak in. You don't have to give them up; just make them the exception instead of the base of the day.`;
    tip="Tomorrow: keep ONE fried thing you love, and let the rest of the day be steamed, grilled or thoran-style.";
  } else if(t.kcal>=state.goal*0.9 && t.kcal<=state.goal*1.05 && pPct>=0.7){
    title="You nailed the balance";
    text=`Look at that day: ${name} on the menu, calories right in your zone, protein holding strong. This is exactly the rhythm that works — not perfection, just balance repeated daily. Tomorrow, run the same play.`;
    tip="Tomorrow: repeat today's structure. Same protein, same colours on the plate — consistency is your superpower.";
  } else if(t.sodium>2300){
    title="A salty day, a lighter tomorrow";
    text=`${Math.round(t.sodium).toLocaleString("en-IN")} mg of sodium today — tasty food (hello, ${name}) tends to bring salt along. Tomorrow, lean into fresh and home-cooked flavours, and let water do the balancing.`;
    tip="Tomorrow: choose one fresh, unsalted meal (curd rice, salad, grilled fish) and drink your water goal.";
  } else {
    title="A solid day is building";
    text=`${name} led today's plate with ${Math.round(t.kcal)} kcal logged. ${pPct>=0.7? "Protein is in a good place.":"Your next step is a little more protein."} ${t.fibre>=22? "Fibre is genuinely strong — your gut thanks you.":"Add one fibre-rich side tomorrow and you're flying."} Progress like this compounds.`;
    tip="Tomorrow: keep the plate colourful — add one green thoran or salad and one fruit. Small steps, steadily, big results.";
  }
  if(waterG<3 && list.length>=3) tip += " Also: water first thing in the morning, before tea.";
  if(sleepMins && sleepMins < state.sleepGoalH*60-30) tip += " And lights-out 30 minutes earlier tonight.";
  return {title, text, tip, badges};
}
function renderMotivation(list, t){
  const m = buildMotivation(list, t);
  $("#motivTitle").textContent = m.title;
  $("#motivText").textContent = m.text;
  $("#motivTip").textContent = m.tip;
  $("#motivBadges").innerHTML = m.badges.slice(0,3).map(([label,kind])=>`<span class="mbadge ${kind}">${esc(label)}</span>`).join("");
}
/* ── Quick actions ─────────────────────────────────────── */
function lastLogEntry(){
  for(let d=0; d<30; d++){
    const day=state.logs[iso(addDays(new Date(),-d))]||[];
    if(day.length) return day[day.length-1];
  }
  return null;
}
function renderQuick(){
  $("#repeatLastBtn").hidden = !lastLogEntry();
  const yest = state.logs[iso(addDays(new Date(),-1))]||[];
  $("#copyYesterdayBtn").hidden = !(yest.length && !todayLogs().length);
}
$("#repeatLastBtn").addEventListener("click",()=>{
  const last=lastLogEntry(); if(!last) return;
  const key=todayISO(); state.logs[key]=state.logs[key]||[];
  state.logs[key].push(JSON.parse(JSON.stringify(last)));
  save(); renderAll(); toast(`Repeated ${last.name}`);
});
$("#copyYesterdayBtn").addEventListener("click",()=>{
  const yest=state.logs[iso(addDays(new Date(),-1))]||[];
  if(!yest.length) return;
  state.logs[todayISO()]=JSON.parse(JSON.stringify(yest));
  save(); renderAll(); toast(`Copied ${yest.length} item${yest.length>1?"s":""} from yesterday`);
});
$("#quickWaterBtn").addEventListener("click",()=>changeWater(1));

function fmtLitre(ml){
  let s=(ml/1000).toFixed(2);
  if(s.endsWith(".00")) s=s.slice(0,-3);
  else if(s.endsWith("0")) s=s.slice(0,-1);
  return s;
}
function streakDays(){
  let n=0, d=new Date();
  if(!(state.logs[iso(d)]||[]).length) d=addDays(d,-1);
  while((state.logs[iso(d)]||[]).length){ n++; d=addDays(d,-1); }
  return n;
}
function renderToday(){
  const list=todayLogs(), t=totals(list);
  const eaten=Math.round(t.kcal), left=Math.max(0, state.goal-eaten);
  const ring=$("#ringValue");
  ring.style.strokeDasharray = CIRC;
  ring.style.strokeDashoffset = CIRC * (1 - Math.min(1, eaten/state.goal));
  animateNumber($("#remainingNum"), left);
  $("#eatenNum").textContent = fmt(eaten);
  $("#goalNum").textContent = fmt(state.goal);
  $("#heroNote").textContent =
    eaten===0 ? "A good day starts with a good breakfast." :
    left<=0 ? "Goal reached — നന്നായി! Enjoy the rest of your day." :
    eaten<state.goal*0.35 ? "Nice start. Keep the banana leaf half full." :
    eaten<state.goal*0.8 ? "Steady going — just like a good thali pace." :
    "Almost there. Evening tea earned, surely.";

  macroRows($("#macroList"), t, true);
  paintWater();
  paintFast();
  renderSleepCard();
  renderMotivation(list, t);
  renderQuick();

  $("#mealTotalLabel").textContent = list.length + (list.length===1?" item":" items");
  const groups={}; window.KCAL_MEALS.forEach(m=>groups[m]=[]);
  list.forEach(l=>{ (groups[l.meal]||(groups[l.meal]=[])).push(l); });
  let html="";
  window.KCAL_MEALS.forEach(meal=>{
    const items=groups[meal]; if(!items || !items.length) return;
    const sub=items.reduce((a,l)=>a+l.kcal*l.qty,0);
    const mt=totals(items);
    html+=`<div class="meal-group"><div class="meal-group-head"><b>${meal}</b><span>${fmt(sub)} kcal</span></div><div class="meal-macros">P ${Math.round(mt.p)}g · C ${Math.round(mt.c)}g · F ${Math.round(mt.f)}g · Fibre ${Math.round(mt.fibre)}g · Sugar ${Math.round(mt.sugar)}g</div>`;
    items.forEach((l,idx)=>{
      const tone=window.KCAL_TONES[l.tone||0];
      html+=`<div class="log-item glass" style="animation-delay:${idx*0.04}s">
        <div class="food-tile" style="background:${tone.bg};color:${tone.fg};width:44px;height:44px;font-size:15px;border-radius:14px">${iconSVG(iconFor({name:l.name, cat:l.cat||"", id:l.id||""}))}</div>
        <div><div class="li-name">${esc(l.name)}</div>
        <div class="li-sub">${l.qty} × ${esc(l.serving)} · P ${Math.round(l.p*l.qty)}g · C ${Math.round(l.c*l.qty)}g · F ${Math.round(l.f*l.qty)}g</div></div>
        <div class="li-kcal"><strong>${fmt(l.kcal*l.qty)}</strong><small>kcal</small></div>
        <button class="li-del" data-del="${idx}" data-meal="${meal}" aria-label="Remove ${esc(l.name)}">✕</button>
      </div>`;
    });
    html+="</div>";
  });
  const wrap=$("#mealSections"); wrap.innerHTML=html;
  wrap.querySelectorAll("[data-del]").forEach(btn=>btn.addEventListener("click",()=>{
    const day=todayLogs();
    const target=day.filter(l=>l.meal===btn.dataset.meal)[parseInt(btn.dataset.del,10)];
    const at=day.indexOf(target); if(at>-1) day.splice(at,1);
    state.logs[todayISO()]=day; save(); renderAll();
    toast("Removed " + target.name);
  }));
  $("#emptyState").style.display = list.length ? "none":"block";
  renderWeekStrip();
}

/* ── Water (glasses + litres) ──────────────────────────── */
function waterGlasses(){ return state.water[todayISO()] || 0; }
function paintWater(){
  const g=waterGlasses(), goal=state.waterGoal, glass=state.glassMl||250, ml=g*glass, goalMl=goal*glass;
  const fill=$("#waterFill");
  /* scaleY on the compositor — no layout pass per frame (120Hz friendly) */
  fill.style.transform = "scaleY(" + Math.min(1, g/goal) + ")";
  fill.classList.toggle("empty", g===0);
  $("#waterCount").textContent = `${g} / ${goal} glasses · ${fmtLitre(ml)} L`;
  $("#waterMl").innerHTML = ml>=1000
    ? `${fmtLitre(ml)} L<br><small style="font-weight:600;opacity:.75">${fmt(ml)} ml</small>`
    : `${fmt(ml)} ml`;
  $("#waterMl").title = `${fmtLitre(ml)} litres of ${fmtLitre(goalMl)} litres`;
}
function changeWater(delta){
  const key=todayISO();
  state.water[key]=Math.max(0, Math.min(20,(state.water[key]||0)+delta));
  save(); paintWater();
  if(delta>0 && state.water[key]===state.waterGoal) toast("Water goal reached — നല്ലത്!");
}
$("#waterPlus").addEventListener("click",()=>changeWater(1));
$("#waterMinus").addEventListener("click",()=>changeWater(-1));

/* ── Intermittent fasting ──────────────────────────────── */
let fastGoalH=(state.fast && state.fast.goalH) || state.fastGoalH || 16, fastTimer=null;
const pad2 = n => String(n).padStart(2,"0");
function tickFast(){
  const st=state.fast; if(!st) return;
  const totalSec=Math.max(0, Math.floor((Date.now()-st.start)/1000));
  const h=Math.floor(totalSec/3600), m=Math.floor(totalSec%3600/60), s=totalSec%60;
  const goalSec=Math.max(60, (st.goalH||16)*3600);
  $("#fastElapsed").textContent=`${h}:${pad2(m)}:${pad2(s)}`;
  $("#fastBarFill").style.transform="scaleX("+Math.min(1, totalSec/goalSec)+")";
  const leftSec=goalSec-totalSec;
  if(leftSec<=0){
    $("#fastStatus").textContent="goal reached";
    $("#fastMeta").textContent=`Goal reached — ${st.goalH}h done. End the fast whenever you’re ready.`;
  }else{
    $("#fastStatus").textContent=`goal ${st.goalH}h`;
    const end=new Date(st.start+goalSec*1000).toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"});
    $("#fastMeta").textContent=`${fmtDur(Math.ceil(leftSec/60))} left of ${st.goalH}h · ends ${end}. Water and black tea don’t break it.`;
  }
}
function paintFast(){
  const st=state.fast, want=st? st.goalH : fastGoalH;
  if(st) fastGoalH=st.goalH;
  $$("#fastGoalRow button").forEach(b=>{
    const on=parseInt(b.dataset.hours,10)===want;
    b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on?"true":"false");
  });
  $("#fastStartBtn").hidden=!!st; $("#fastEndBtn").hidden=!st;
  /* The button always names the chosen window, so picking 12h/18h before
     starting is visible confirmation — not a silent no-op. */
  $("#fastStartBtn").textContent=`Start ${fastGoalH}h fast`;
  if(!st){
    $("#fastElapsed").textContent="—"; $("#fastStatus").textContent="not fasting"; $("#fastBarFill").style.transform="scaleX(0)";
    const last=state.fastLog && state.fastLog[0];
    $("#fastMeta").textContent = last
      ? `Last fast: ${last.hours}h of ${last.goalH}h goal · ${new Date(last.end).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}. Stack another one.`
      : "Try 16:8 — eat within an 8-hour window, fast the rest. Water and black tea don’t break it.";
    if(fastTimer){ clearInterval(fastTimer); fastTimer=null; }
    return;
  }
  tickFast();
  if(!fastTimer) fastTimer=setInterval(tickFast,1000);
}
$$("#fastGoalRow button").forEach(b=>b.addEventListener("click",()=>{
  fastGoalH=parseInt(b.dataset.hours,10);
  state.fastGoalH=fastGoalH;
  if(state.fast){ state.fast.goalH=fastGoalH; }
  save();
  paintFast();
  buzz(8);
}));
$("#fastStartBtn").addEventListener("click",()=>{
  state.fastGoalH=fastGoalH;
  state.fast={start:Date.now(), goalH:fastGoalH}; save(); paintFast();
  toast(`Fast started — ${fastGoalH}h goal. You’ve got this.`);
  buzz(15);
});
$("#fastEndBtn").addEventListener("click",()=>{
  if(!state.fast) return;
  const hrs=Math.round(((Date.now()-state.fast.start)/3600000)*100)/100;
  state.fastLog.unshift({end:Date.now(), hours:hrs, goalH:state.fast.goalH});
  state.fastLog=state.fastLog.slice(0,30);
  state.fast=null; save(); paintFast();
  toast(`Fast logged: ${hrs} hours`);
});

/* ── Sleep ─────────────────────────────────────────────── */
let sleepQuality=3;
function sleepMinutes(bed,wake){
  const p=v=>{ const a=String(v||"").split(":"); return (parseInt(a[0]||"0",10)||0)*60+(parseInt(a[1]||"0",10)||0); };
  let m=p(wake)-p(bed); if(m<=0) m+=1440; return m;
}
const fmtDur = mins => Math.floor(mins/60)+"h " + String(mins%60).padStart(2,"0")+"m";
const QUALITY_LABELS=["","Rough night","Light sleep","Okay sleep","Good sleep","Deep sleep"];
/* Sleep time picker: big −/+ steppers (hold to repeat) for hour and minute,
   plus an explicit AM/PM toggle. No numeric keyboard, no scrolling list of
   60 numbers. Stored as "HH:mm" (24h) so sleepMinutes/backups stay compatible. */
const sleepPickState = { sleepBed:{h24:22,m:30}, sleepWake:{h24:6,m:30} };
function paintTimePick(el){
  const s=sleepPickState[el.dataset.time]; if(!s) return;
  el.querySelector(".tp-hv").textContent = s.h24%12 || 12;
  el.querySelector(".tp-mv").textContent = pad2(s.m);
  el.querySelectorAll(".tp-ampm button").forEach(b=>
    b.classList.toggle("sel", (b.dataset.v==="pm")===(s.h24>=12)));
}
function stepSleepTime(el, dh, dm){
  const s=sleepPickState[el.dataset.time]; if(!s) return;
  if(dh) s.h24=((s.h24+dh)%24+24)%24;
  if(dm) s.m=((s.m+dm)%60+60)%60;
  paintTimePick(el); paintSleepLive();
}
function holdToRepeat(btn, fn){
  let t1=null, t2=null;
  const stop=()=>{ clearTimeout(t1); clearInterval(t2); t1=t2=null; };
  btn.addEventListener("pointerdown",e=>{
    e.preventDefault(); fn();
    t1=setTimeout(()=>{ t2=setInterval(fn,75); },400);
  });
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>btn.addEventListener(ev,stop));
  btn.addEventListener("click",e=>{ if(e.detail===0){ fn(); } }); /* keyboard activation */
}
function buildTimePickers(){
  $$(".time-pick").forEach(el=>{
    el.innerHTML=
      `<div class="tp-group"><span class="tp-lab">Hour</span><div class="tp-stepper">`+
        `<button type="button" class="tp-btn" data-sh="-1" aria-label="Hour earlier">−</button>`+
        `<strong class="tp-hv">10</strong>`+
        `<button type="button" class="tp-btn" data-sh="1" aria-label="Hour later">+</button>`+
      `</div></div>`+
      `<span class="tp-colon">:</span>`+
      `<div class="tp-group"><span class="tp-lab">Min</span><div class="tp-stepper">`+
        `<button type="button" class="tp-btn" data-sm="-5" aria-label="Minutes earlier">−</button>`+
        `<strong class="tp-mv">30</strong>`+
        `<button type="button" class="tp-btn" data-sm="5" aria-label="Minutes later">+</button>`+
      `</div></div>`+
      `<div class="tp-ampm" role="group" aria-label="AM or PM">`+
        `<button type="button" data-v="am">AM</button><button type="button" data-v="pm">PM</button>`+
      `</div>`;
    el.querySelectorAll("[data-sh]").forEach(b=>holdToRepeat(b,()=>stepSleepTime(el,parseInt(b.dataset.sh,10),0)));
    el.querySelectorAll("[data-sm]").forEach(b=>holdToRepeat(b,()=>stepSleepTime(el,0,parseInt(b.dataset.sm,10))));
    el.querySelectorAll(".tp-ampm button").forEach(b=>b.addEventListener("click",()=>{
      const s=sleepPickState[el.dataset.time]; if(!s) return;
      const pm=b.dataset.v==="pm";
      if(pm && s.h24<12) s.h24+=12;
      if(!pm && s.h24>=12) s.h24-=12;
      paintTimePick(el); paintSleepLive(); buzz(8);
    }));
    paintTimePick(el);
  });
}
function setSleepTime(id, hm){
  const el=document.querySelector(`.time-pick[data-time="${id}"]`); if(!el) return;
  const parts=String(hm||"").split(":");
  let h=parseInt(parts[0],10), m=parseInt(parts[1],10);
  if(!Number.isFinite(h)) h=22;
  if(!Number.isFinite(m)) m=30;
  sleepPickState[id]={ h24:((h%24)+24)%24, m:Math.max(0,Math.min(59,m)) };
  paintTimePick(el);
}
function getSleepTime(id){
  const s=sleepPickState[id]; if(!s) return "";
  return pad2(s.h24)+":"+pad2(s.m);
}
function paintSleepLive(){
  const bed=getSleepTime("sleepBed"), wake=getSleepTime("sleepWake");
  if(!bed || !wake){
    $("#sleepHoursBig").textContent="—";
    $("#sleepMeta").textContent="Pick bedtime and wake-up time, then tap Save last night.";
    return;
  }
  const mins=sleepMinutes(bed, wake);
  $("#sleepHoursBig").textContent = fmtDur(mins);
  const goal=state.sleepGoalH*60, diff=mins-goal;
  $("#sleepMeta").textContent =
    (diff===0 ? `Exactly your ${state.sleepGoalH}h goal. ` :
     diff>0    ? `That's ${fmtDur(diff)} above your ${state.sleepGoalH}h goal. ` :
                 `${fmtDur(-diff)} short of your ${state.sleepGoalH}h goal — no guilt, just notice it. `) +
    QUALITY_LABELS[sleepQuality] + ".";
}
let sleepInitKey="";
function renderSleepCard(){
  const saved=state.sleep[todayISO()];
  /* Only (re)initialise the pickers when the day or the saved record changes.
     renderToday runs on every renderAll (e.g. after logging food) — resetting
     here would silently wipe bedtime edits the user hasn't saved yet. */
  const key=todayISO()+"|"+JSON.stringify(saved||null);
  if(key!==sleepInitKey){
    sleepInitKey=key;
    if(saved){ setSleepTime("sleepBed", saved.bed||"22:30"); setSleepTime("sleepWake", saved.wake||"06:30"); sleepQuality=saved.quality||3; }
    else { setSleepTime("sleepBed","22:30"); setSleepTime("sleepWake","06:30"); }
  }
  $$("#sleepQuality button").forEach(b=>b.classList.toggle("sel", parseInt(b.dataset.q,10)===sleepQuality));
  paintSleepLive();
}
$$("#sleepQuality button").forEach(b=>b.addEventListener("click",()=>{
  sleepQuality=parseInt(b.dataset.q,10);
  $$("#sleepQuality button").forEach(x=>x.classList.toggle("sel", x===b));
  paintSleepLive();
}));
$("#sleepSaveBtn").addEventListener("click",()=>{
  const bed=getSleepTime("sleepBed"), wake=getSleepTime("sleepWake");
  if(!bed || !wake){ toast("Set bedtime and wake-up time first"); return; }
  state.sleep[todayISO()]={bed, wake, quality:sleepQuality};
  save(); renderSleepCard();
  toast("Sleep saved — " + fmtDur(sleepMinutes(bed,wake)));
});
function renderSleepChart(){
  const days=[]; for(let i=6;i>=0;i--) days.push(addDays(new Date(),-i));
  const hours=days.map(d=>{
    const s=state.sleep[iso(d)];
    return s ? sleepMinutes(s.bed,s.wake)/60 : 0;
  });
  const max=Math.max(state.sleepGoalH+2, 10);
  $("#sleepChart").innerHTML=days.map((d,i)=>{
    const v=hours[i];
    return `<div class="bar-col"><div class="bar ${v>0&&v<state.sleepGoalH-1?"low":""}" data-h="${Math.round(v/max*100)}" title="${v? v.toFixed(1)+"h":"no log"}"></div></div>`;
  }).join("");
  $("#sleepAxis").innerHTML=days.map(d=>`<span>${"SMTWTFS"[d.getDay()]}</span>`).join("");
  const logged=hours.filter(v=>v>0), avg=logged.length? logged.reduce((a,b)=>a+b,0)/logged.length:0;
  $("#sleepAvg").textContent = logged.length? "avg "+avg.toFixed(1)+"h / night":"";
  $("#sleepNote").textContent = logged.length
    ? `${logged.length} of 7 nights logged · Best ${Math.max(...logged).toFixed(1)}h · Goal ${state.sleepGoalH}h`
    : "Log last night from the Today tab to start your rhythm.";
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    $$("#sleepChart .bar").forEach(b=>b.style.transform="scaleY("+Math.min(1,(parseFloat(b.dataset.h)||0)/100)+")");
  }));
}

/* ── Food illustrations (inline SVG icons, inferred per dish) ── */
const ICONS = {
  curryBowl:`<path d="M6 23h36a18 18 0 0 1-36 0Z"/><path d="M11 23c3-5 6 1 9-3 2-3 5 0 8-2 3-2 5 2 9 2"/><path d="M19 13c0-3 2.5-3 2.5-6M29 13c0-3 2.5-3 2.5-6"/>`,
  riceBowl:`<path d="M13 27c1.5-7 5.5-11 11-11s9.5 4 11 11"/><path d="M5 27h38a19 19 0 0 1-38 0Z"/><path d="M17 35h14"/><circle cx="20" cy="21" r="1" fill="currentColor"/><circle cx="27" cy="19" r="1" fill="currentColor"/>`,
  fish:`<path d="M5 24c7-11 18-13 27-6l9-8v28l-9-8c-9 7-20 5-27-6Z"/><circle cx="13" cy="21" r="1.4" fill="currentColor"/><path d="M19 18c2 4 2 8 0 12"/>`,
  shrimp:`<path d="M15 7c12-2 22 8 20 20-1.2 8-7.5 13-15 12.5C15 39 11 36 10 32"/><path d="M15 7c-3.5 1-5.5 4-5.5 7.5M21 11c-2.5 2-3.5 5-2.5 8.5M28 16c-2 2.5-2 5.5-.5 8.5"/><path d="M13 39l-4.5 3.5M19 40.5L17 45"/>`,
  crab:`<ellipse cx="24" cy="27" rx="10" ry="7"/><circle cx="9" cy="15" r="5"/><circle cx="39" cy="15" r="5"/><path d="M15 32l-6 6M20 34l-3 8M33 32l6 6M28 34l3 8M14 22l-7-2M34 22l7-2"/><circle cx="20" cy="25" r="1.3" fill="currentColor"/><circle cx="28" cy="25" r="1.3" fill="currentColor"/>`,
  drumstick:`<path d="M31 6c7 2 11 9 9 16-1.5 6-7 10-13 9-4-.6-6-2-9-5l-7 7"/><circle cx="12" cy="36" r="3.2"/><circle cx="8" cy="31" r="3.2"/><path d="M28 13c2 3 1 6-1 8"/>`,
  steak:`<ellipse cx="24" cy="24" rx="17" ry="15"/><circle cx="24" cy="24" r="5.5"/><circle cx="24" cy="24" r="1.6" fill="currentColor"/><path d="M35 14c2 2 2 4 0 6"/>`,
  eggFried:`<path d="M14 12c5-4 12-3 15 2 6-2 12 3 11 9-1 7-8 12-16 11-7-1-13-6-13-12 0-4 1-7 3-10Z"/><circle cx="25" cy="22" r="5.5"/>`,
  pizza:`<path d="M8 12c10-5 22-5 32 0L24 42Z"/><path d="M8 12c10 4 22 4 32 0"/><circle cx="21" cy="20" r="3"/><circle cx="29" cy="27" r="3"/><circle cx="24" cy="34" r="2.4"/>`,
  burger:`<path d="M10 20a14 10 0 0 1 28 0Z"/><path d="M9 26h30"/><path d="M11 31c4 3 8-2 12 1s8-2 12-1"/><path d="M10 36h28a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4Z"/><circle cx="19" cy="14" r="1" fill="currentColor"/><circle cx="27" cy="12" r="1" fill="currentColor"/>`,
  sushi:`<circle cx="16" cy="17" r="7"/><circle cx="16" cy="17" r="3.4"/><circle cx="33" cy="17" r="7"/><circle cx="33" cy="17" r="3.4"/><circle cx="24" cy="32" r="7"/><circle cx="24" cy="32" r="3.4"/><circle cx="24" cy="32" r="1.2" fill="currentColor"/>`,
  noodleBowl:`<path d="M5 24h38a19 19 0 0 1-38 0Z"/><path d="M10 24c3-5 6 1 9-3 3-4 6 1 9-2 3-3 5 1 10 1"/><path d="M28 20L40 6M34 21l8-11"/><path d="M17 40h14"/>`,
  pastaFork:`<path d="M15 6v10M20 6v10M25 6v10"/><path d="M15 6c5 4 10 4 10 10 0 4-3 6-5 6v20"/><path d="M31 16c6 0 10 5 9 11-1 7-8 11-13 8-4-2-5-7-2-10 2-2 6-1 6 2"/>`,
  soup:`<path d="M6 24h36a18 18 0 0 1-36 0Z"/><ellipse cx="24" cy="24" rx="13" ry="2.6"/><path d="M33 20l7-10M37 13l3 2-3 3M18 17c0-3 2.5-3 2.5-6"/>`,
  dumpling:`<path d="M7 31a17 13 0 0 1 34 0Z"/><path d="M10 31h28"/><path d="M15 22c1-3 4-4 6-2M23 19c1-3 3-3 5-1M31 21c2-1 4 0 5 3"/>`,
  samosa:`<path d="M24 8L42 38H6Z"/><path d="M24 8v30M24 24l12 14M24 24L12 38"/>`,
  spiral:`<path d="M24 24m-3 0a3 3 0 1 1 3 3 6 6 0 1 1 6-6 10 10 0 1 1-10 10 14 14 0 1 1 14-14"/>`,
  donut:`<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="6"/><path d="M15 15l3 3M32 14l-2 4M35 28l-4-1M17 34l3-3"/>`,
  cookie:`<circle cx="24" cy="24" r="16"/><circle cx="18" cy="18" r="2" fill="currentColor"/><circle cx="29" cy="21" r="2" fill="currentColor"/><circle cx="22" cy="30" r="2" fill="currentColor"/><circle cx="31" cy="32" r="1.6" fill="currentColor"/>`,
  cake:`<path d="M10 24h28v18H10Z"/><path d="M10 24c4 4 8-2 12 2s8-2 12 2c2-3 4-3 4-4"/><path d="M10 33h28"/><circle cx="24" cy="13" r="4"/><path d="M24 9c1-3 3-4 5-4"/>`,
  icecream:`<path d="M15 22h18l-9 22Z"/><path d="M18 29l10 6M30 29l-10 6"/><circle cx="19" cy="17" r="6"/><circle cx="29" cy="17" r="6"/><circle cx="24" cy="12" r="6"/>`,
  apple:`<path d="M24 14c-2-4-8-6-12-3C7 15 7 24 11 32c3 6 8 9 13 7 5 2 10-1 13-7 4-8 4-17-1-21-4-3-10-1-12 3Z"/><path d="M24 14c0-4 2-7 6-8M24 14c-3-1-6 0-8 2"/>`,
  banana:`<path d="M10 8c2 14 12 26 28 28-4 3-10 4-16 1C12 32 7 20 10 8Z"/><path d="M10 8l-2-4M12 12c4 9 11 15 20 18"/>`,
  mango:`<path d="M16 10c10-4 22 4 21 15-1 10-12 17-22 13C6 34 5 14 16 10Z"/><path d="M20 10c1-3 4-5 8-5-1 3-3 6-6 7"/>`,
  watermelon:`<path d="M6 18h36a18 18 0 0 1-36 0Z"/><path d="M11 18h26a13 13 0 0 1-26 0Z"/><circle cx="19" cy="25" r="1.2" fill="currentColor"/><circle cx="27" cy="28" r="1.2" fill="currentColor"/><circle cx="24" cy="21" r="1.2" fill="currentColor"/>`,
  grapes:`<circle cx="17" cy="16" r="4"/><circle cx="26" cy="15" r="4"/><circle cx="34" cy="17" r="4"/><circle cx="20" cy="24" r="4"/><circle cx="29" cy="24" r="4"/><circle cx="24" cy="32" r="4"/><path d="M24 12c0-4 2-6 6-7"/>`,
  pineapple:`<ellipse cx="24" cy="29" rx="11" ry="13"/><path d="M16 22l16 14M32 22L16 36M24 16v26M14 30h20"/><path d="M18 16l-3-8M24 15V6M30 16l3-8"/>`,
  orange:`<circle cx="24" cy="27" r="14"/><circle cx="24" cy="27" r="1.4" fill="currentColor"/><path d="M24 13c1-4 4-6 8-6-1 4-3 6-8 6Z"/><path d="M18 34c2 2 4 3 6 3"/>`,
  dates:`<path d="M24 5v18"/><ellipse cx="17" cy="24" rx="5" ry="8"/><ellipse cx="31" cy="24" rx="5" ry="8"/><ellipse cx="24" cy="35" rx="5" ry="8"/>`,
  fruitBowl:`<path d="M7 28h34a17 17 0 0 1-34 0Z"/><circle cx="17" cy="22" r="6"/><circle cx="30" cy="20" r="6"/><circle cx="24" cy="27" r="6"/><path d="M30 14c1-3 4-5 7-5-1 3-3 5-7 5Z"/>`,
  tea:`<path d="M10 18h24v10c0 7-5 12-12 12s-12-5-12-12Z"/><path d="M34 21h3a6 6 0 0 1 0 12h-4"/><path d="M8 44h28"/><path d="M18 12c0-3 2-3 2-6M27 12c0-3 2-3 2-6"/>`,
  coffee:`<path d="M12 14h22v18c0 6-4 10-11 10S12 38 12 32Z"/><path d="M34 19h2a6 6 0 0 1 0 12h-3"/><path d="M18 8c0-2 2-2 2-4M26 8c0-2 2-2 2-4"/><path d="M18 27h8"/>`,
  tallGlass:`<path d="M14 10h20l-2 32a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3Z"/><path d="M17 24l14-2"/><path d="M29 10l6-6"/><circle cx="21" cy="32" r="1.3" fill="currentColor"/><circle cx="27" cy="36" r="1.3" fill="currentColor"/>`,
  coconut:`<path d="M8 20h32a16 16 0 0 1-32 0Z"/><path d="M14 20c1 8 5 12 10 12s9-4 10-12"/><path d="M18 20l-2-8M24 20V10M30 20l2-8"/><circle cx="20" cy="27" r="1.2" fill="currentColor"/><circle cx="28" cy="27" r="1.2" fill="currentColor"/>`,
  fries:`<path d="M14 20h20l-2 22H16Z"/><path d="M18 20V6M24 20V4M30 20V8"/><path d="M17 30h14"/>`,
  chipsBag:`<path d="M12 10l4-4h16l4 4v26l-4 4H16l-4-4Z"/><path d="M12 16h24M12 34h24"/><circle cx="24" cy="25" r="4"/>`,
  popcorn:`<path d="M13 22h22l-3 20H16Z"/><path d="M19 22v18M24 22v18M29 22v18"/><circle cx="17" cy="18" r="5"/><circle cx="24" cy="14" r="6"/><circle cx="31" cy="18" r="5"/>`,
  wrap:`<rect x="8" y="15" width="30" height="18" rx="9" transform="rotate(-18 24 24)"/><circle cx="36" cy="17" r="6"/><path d="M33 14l5 5M31 19l6 2"/>`,
  taco:`<path d="M8 34a16 16 0 0 1 32 0Z"/><path d="M13 30c2-4 5-4 7-1 2-4 6-4 8-1 2-3 5-2 7 2"/><circle cx="18" cy="24" r="1.3" fill="currentColor"/><circle cx="27" cy="22" r="1.3" fill="currentColor"/>`,
  puttu:`<ellipse cx="24" cy="13" rx="11" ry="4"/><path d="M13 13v22c0 2 5 4 11 4s11-2 11-4V13"/><path d="M13 22c6 3 16 3 22 0M13 30c6 3 16 3 22 0"/>`,
  appamIcon:`<circle cx="24" cy="24" r="16" stroke-dasharray="3.5 4"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="1.6" fill="currentColor"/>`,
  dosa:`<path d="M7 34a17 17 0 0 1 34 0Z"/><path d="M12 34a12 12 0 0 1 24 0"/><path d="M18 34a6 6 0 0 1 12 0"/>`,
  steamer:`<path d="M12 30a12 12 0 0 1 24 0Z"/><path d="M8 30h32"/><path d="M10 38h28a6 5 0 0 1-6 5H16a6 5 0 0 1-6-5Z"/><path d="M20 20c0-3 3-3 3-6M28 20c0-3 3-3 3-6"/>`,
  biryani:`<path d="M10 36h28"/><path d="M13 36a11 11 0 0 1 22 0Z"/><path d="M13 36c3-4 6 1 9-2 2-2 3 1 5 0 2-1 4 0 4 2"/><circle cx="19" cy="29" r="1.2" fill="currentColor"/><circle cx="28" cy="27" r="1.2" fill="currentColor"/><path d="M20 18c0-3 3-3 3-6M29 18c0-3 3-3 3-6"/>`,
  breadStack:`<ellipse cx="24" cy="16" rx="13" ry="5"/><ellipse cx="24" cy="24" rx="14" ry="5"/><ellipse cx="24" cy="32" rx="13" ry="5"/><circle cx="20" cy="23" r="1.3" fill="currentColor"/><circle cx="28" cy="30" r="1.3" fill="currentColor"/>`,
  pancakes:`<ellipse cx="24" cy="37" rx="15" ry="5"/><ellipse cx="24" cy="29" rx="14" ry="5"/><ellipse cx="24" cy="21" rx="12" ry="4.5"/><rect x="20" y="11" width="8" height="6" rx="2"/>`,
  bread:`<path d="M12 39V21a12 10 0 0 1 24 0v18Z"/><path d="M17 39V23a7 6 0 0 1 14 0v16"/>`,
  skewer:`<path d="M10 38L38 10"/><rect x="15" y="16" width="9" height="9" rx="2" transform="rotate(45 19.5 20.5)"/><rect x="24" y="25" width="8" height="8" rx="2" transform="rotate(45 28 29)"/>`,
  salad:`<path d="M6 26h36a18 18 0 0 1-36 0Z"/><path d="M12 26c0-8 5-13 10-12-1 5-4 8-9 8M24 14c5-1 9 4 9 10-5 1-9-3-9-10Z"/><circle cx="20" cy="20" r="3"/>`,
  fritter:`<circle cx="18" cy="22" r="7"/><circle cx="29" cy="19" r="8"/><circle cx="26" cy="31" r="7"/><circle cx="17" cy="32" r="5"/><path d="M30 12c2-3 5-4 8-3"/>`,
  ballsBowl:`<path d="M7 30h34a17 17 0 0 1-34 0Z"/><circle cx="17" cy="24" r="5"/><circle cx="24" cy="20" r="5"/><circle cx="31" cy="24" r="5"/>`,
  nuts:`<path d="M24 12c8 0 13 6 13 14 0 9-6 15-13 15s-13-6-13-15c0-8 5-14 13-14Z"/><path d="M11 20c8 3 18 3 26 0"/><path d="M24 12c-1-3 1-6 4-7"/>`,
  chocolate:`<rect x="12" y="10" width="24" height="28" rx="3"/><path d="M24 10v28M12 19h24M12 29h24"/>`,
  yogurt:`<path d="M14 14h20l-2 26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z"/><path d="M16 24c5 3 11 3 16 0"/><circle cx="21" cy="18" r="1.4" fill="currentColor"/><circle cx="28" cy="19" r="1.4" fill="currentColor"/>`,
  oats:`<path d="M6 27h36a18 18 0 0 1-36 0Z"/><ellipse cx="17" cy="21" rx="4" ry="2" transform="rotate(-20 17 21)"/><ellipse cx="26" cy="19" rx="4" ry="2" transform="rotate(15 26 19)"/><ellipse cx="31" cy="23" rx="4" ry="2" transform="rotate(-10 31 23)"/>`,
  leafThali:`<path d="M6 26c9-10 27-10 36 0-9 10-27 10-36 0Z"/><path d="M8 26h32"/><circle cx="16" cy="23" r="3"/><circle cx="32" cy="23" r="3"/>`
};
function iconSVG(key){
  return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]||ICONS.curryBowl}</svg>`;
}
const ICON_RULES = [
  [/sushi/,"sushi"], [/pizza/,"pizza"], [/burger|hot dog/,"burger"],
  [/spaghetti|pasta|alfredo|bolognese|pesto|mac &/,"pastaFork"],
  [/ramen|pho|udon|laksa|noodle|hakka|dan dan|pad see|japchae/,"noodleBowl"],
  [/fried rice/,"riceBowl"],
  [/gyoza|momo|pierogi|bao|dim sum|har gow/,"dumpling"], [/samosa/,"samosa"],
  [/murukku|jalebi/,"spiral"], [/donut/,"donut"], [/cookie/,"cookie"],
  [/cheesecake|brownie|tiramisu|cake slice/,"cake"], [/ice cream|gelato|kulfi|mochi/,"icecream"],
  [/popcorn/,"popcorn"], [/french fries|fries/,"fries"], [/chips/,"chipsBag"],
  [/watermelon/,"watermelon"], [/pineapple/,"pineapple"], [/grapes/,"grapes"], [/dates/,"dates"],
  [/banana/,"banana"], [/mango/,"mango"], [/apple/,"apple"], [/orange|papaya|guava/,"orange"], [/fruit/,"fruitBowl"],
  [/chocolate/,"chocolate"], [/almond|walnut|peanut|makhana|trail mix/,"nuts"],
  [/parfait|yogurt/,"yogurt"], [/oats|porridge|granola|chia|poha|upma|sprouts/,"oats"],
  [/tikka|kebab|seekh/,"skewer"], [/paratha|porotta|pathiri|roti|kulcha|pav bhaji|thepla/,"breadStack"],
  [/pancake/,"pancakes"], [/dosa|uttapam/,"dosa"], [/appam/,"appamIcon"], [/puttu/,"puttu"],
  [/idli|vattayappam|dhokla/,"steamer"], [/biryani|pulao/,"biryani"],
  [/sandwich|toast|focaccia|croissant/,"bread"], [/wrap|burrito|shawarma|roll/,"wrap"], [/taco/,"taco"],
  [/prawn|shrimp|chemmeen|koonthal|squid|scampi/,"shrimp"], [/crab|njandu/,"crab"],
  [/fish|salmon|tuna|ayala|karimeen|meen|chala|peera|ceviche/,"fish"],
  [/egg|omelette|bhurji|surka/,"eggFried"],
  [/beef|mutton|pork|keema|ribs|bangers|sausage|goulash|shepherd|duck/,"steak"],
  [/chicken|karaage|nuggets|wings|schnitzel|tonkatsu/,"drumstick"],
  [/soup|rasam|miso/,"soup"],
  [/salad|tabbouleh|fattoush|som tam|quinoa|buddha/,"salad"],
  /* pasta/noodle rules live near the top so "Chicken Ramen" gets a bowl, not a drumstick */
  [/tender coconut|elaneer|coconut water/,"coconut"],
  [/lassi|milkshake|smoothie|shake|cola|soda|juice|iced tea|neermoru/,"tallGlass"],
  [/coffee/,"coffee"], [/tea|chai|chaya|matcha/,"tea"],
  [/gulab|kofta|balls/,"ballsBowl"],
  [/vada|bonda|pakora|fritter|cutlet/,"fritter"],
  [/thali|sadhya/,"leafThali"],
  [/curry|stew|thoran|avial|koottu|erissery|olan|kalan|sambar|dal|masala|bharta|gobi|bhindi|palak|pachadi|kichadi|theeyal|mezhukkupuratti|ularthiyathu|roghan|josh/,"curryBowl"],
  [/rice|pongal|neychoru|jeera/,"riceBowl"]
];
const ICON_CAT_FALLBACK = {Drinks:"tallGlass", Desserts:"cake", Fruits:"apple", Soups:"soup", Seafood:"fish", Snacks:"fritter", Breakfast:"eggFried"};
function iconFor(f){
  const hay=((f.id||"")+" "+(f.name||"")).toLowerCase();
  for(const [re,key] of ICON_RULES){ if(re.test(hay)) return key; }
  return ICON_CAT_FALLBACK[f.cat] || "curryBowl";
}

/* ── Foods browser ─────────────────────────────────────── */
let activeCat="All", query="";
function renderChips(){
  const wrap=$("#categoryChips");
  wrap.innerHTML = window.KCAL_CATS.map(c=>
    `<button class="chip ${c===activeCat?"sel":""}" data-cat="${esc(c)}">${c==="Mine"?"Mine ✦":c==="Favourites"?"★ Favourites":esc(c)}</button>`).join("");
  wrap.querySelectorAll(".chip").forEach(ch=>ch.addEventListener("click",()=>{
    activeCat=ch.dataset.cat; renderChips(); renderFoods();
  }));
}
let sortMode=0;
const SORT_LABELS=["Default","Kcal ↑","Kcal ↓","Protein"];
function filteredFoods(){
  const q=query.trim().toLowerCase();
  const out=allFoods().filter(f=>{
    const inCat = activeCat==="All" || (activeCat==="Mine" ? f.custom
      : activeCat==="Favourites" ? state.favs.includes(f.id)
      : f.cat===activeCat);
    const hay=(f.name+" "+(f.ml||"")+" "+f.cat+" "+f.serving).toLowerCase();
    return inCat && (!q || hay.includes(q));
  });
  if(sortMode===1) out.sort((a,b)=>a.kcal-b.kcal);
  else if(sortMode===2) out.sort((a,b)=>b.kcal-a.kcal);
  else if(sortMode===3) out.sort((a,b)=>(b.p||0)-(a.p||0));
  return out;
}
$("#sortBtn").addEventListener("click",()=>{
  sortMode=(sortMode+1)%SORT_LABELS.length;
  $("#sortBtn").textContent="Sort: "+SORT_LABELS[sortMode];
  buzz(6); renderFoods();
});
function foodCardHTML(f,i){
  const tone=window.KCAL_TONES[f.tone||0];
  return `<button class="food-card glass" data-id="${esc(f.id)}" style="animation-delay:${Math.min(i,12)*0.04}s">
    <div class="food-tile" style="background:${tone.bg};color:${tone.fg}">${iconSVG(iconFor(f))}</div>
    <div class="food-info">
      <div class="food-name">${esc(f.name)}</div>
      <div class="food-sub"><span class="ml">${esc(f.ml||"")}</span> · ${esc(f.serving)}</div>
      <div class="food-macros">P <b>${Math.round(f.p||0)}g</b> · C <b>${Math.round(f.c||0)}g</b> · F <b>${Math.round(f.f||0)}g</b> · Fibre <b>${Math.round(f.fibre||0)}g</b></div>
    </div>
    <div class="food-kcal"><strong>${fmt(f.kcal)}</strong><small>kcal</small></div>
    <span class="food-add" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
  </button>`;
}
function renderRecent(){
  const wrapEl=$("#recentWrap");
  if(activeCat!=="All" || query.trim()){ wrapEl.hidden=true; return; }
  const seen=new Map();
  for(let d=0; d<14 && seen.size<10; d++){
    const day=state.logs[iso(addDays(new Date(),-d))]||[];
    for(let i=day.length-1; i>=0 && seen.size<10; i--){
      const l=day[i], key=l.id||l.name;
      if(seen.has(key)) continue;
      const f=allFoods().find(x=>x.id===l.id) || allFoods().find(x=>x.name===l.name);
      if(f) seen.set(key,f);
    }
  }
  if(!seen.size){ wrapEl.hidden=true; return; }
  wrapEl.hidden=false;
  const row=$("#recentRow");
  row.innerHTML=[...seen.values()].map(f=>{
    const tone=window.KCAL_TONES[f.tone||0];
    return `<button class="recent-card glass" data-id="${esc(f.id)}"><span class="food-tile" style="background:${tone.bg};color:${tone.fg}">${iconSVG(iconFor(f))}</span><span><b>${esc(f.name)}</b><small>${fmt(f.kcal)} kcal</small></span></button>`;
  }).join("");
  row.querySelectorAll(".recent-card").forEach(c=>c.addEventListener("click",()=>{
    const f=allFoods().find(x=>x.id===c.dataset.id); if(f) openSheet(f);
  }));
}
const FOOD_PAGE = 90;
let foodLimit = FOOD_PAGE;
function renderFoods(more){
  const list=filteredFoods(), wrap=$("#foodList");
  if(!more) foodLimit=FOOD_PAGE;
  $("#foodCount").textContent = list.length + " foods";
  if(!list.length){
    wrap.innerHTML=`<div class="no-results glass">No foods match — try “puttu”, “sushi” or “tacos”.</div>`; renderRecent(); return;
  }
  const visible=list.slice(0,foodLimit);
  let html=visible.map(foodCardHTML).join("");
  if(list.length>visible.length){
    const remain=list.length-visible.length;
    html+=`<div class="food-list-more"><button type="button" data-more-foods>Show ${Math.min(remain,120)} more · ${remain} left</button></div>`;
  }
  wrap.innerHTML=html;
  wrap.querySelectorAll(".food-card").forEach(card=>{
    card.addEventListener("click",()=>{
      const f=allFoods().find(x=>x.id===card.dataset.id);
      if(f) openSheet(f);
    });
  });
  const moreBtn=wrap.querySelector("[data-more-foods]");
  if(moreBtn) moreBtn.addEventListener("click",()=>{ foodLimit+=120; renderFoods(true); });
  renderRecent();
}
let searchDeb;
$("#foodSearch").addEventListener("input",e=>{
  clearTimeout(searchDeb);
  searchDeb=setTimeout(()=>{ query=e.target.value; renderFoods(); },110);
});

/* ── Add-food sheet ────────────────────────────────────── */
let sheetFood=null, sheetQty=1, sheetMeal="Breakfast", sheetGramsMode=false, sheetServingGrams=null;
const SERVING_GRAMS_FALLBACK = {appam:85, dosa:95, idli:240, idiyappam:120, parotta:85, pathiri:70, pazham:130, pappadam:15, unnakaya:115, neyyappam:45, achappam:35, kozhukatta:70, unniappam:70, elaneer:300, neermoru:250, kattan:200, milktea:180, chukku:150};
function servingGramsOf(f){
  if(f.grams) return f.grams;
  const m=(f.serving||"").match(/(\d+)\s*g\b/);
  if(m) return parseInt(m[1],10);
  return SERVING_GRAMS_FALLBACK[f.id] || null;
}
function suggestMeal(cat){
  return {Breakfast:"Breakfast",Lunch:"Lunch",Snacks:"Evening",Drinks:"Evening",Dinner:"Dinner",Mine:"Lunch"}[cat]||"Lunch";
}
function openSheet(food){
  sheetFood=food; sheetQty=1; sheetMeal=suggestMeal(food.cat);
  sheetGramsMode=false; sheetServingGrams=servingGramsOf(food);
  const gi=$("#sheetGrams"); gi.value="";
  gi.placeholder = sheetServingGrams? `typical serving ≈ ${sheetServingGrams} g` : "grams you ate";
  $("#sheetGramsHint").textContent = sheetServingGrams? `g · typical ${sheetServingGrams}g` : "g";
  const tone=window.KCAL_TONES[food.tone||0];
  $("#sheetTile").style.background=tone.bg; $("#sheetTile").style.color=tone.fg;
  $("#sheetTile").innerHTML=iconSVG(iconFor(food));
  $("#sheetName").textContent=food.name;
  $("#sheetSub").textContent=`${food.ml||""} · ${food.serving}`;
  $("#sheetDesc").textContent=food.desc||"";
  $("#sheetDelete").hidden = !food.custom;
  $("#sheetEdit").hidden = !food.custom;
  paintFavBtn();
  paintSheetControls();
  openLayer("#sheet");
}
function paintSheetControls(){
  if(!sheetFood) return;
  const f=sheetFood, g=v=>Math.round((v||0)*sheetQty);
  const mt=macroTargets();
  $("#sheetMacros").innerHTML=[
    ["Calories", fmt(f.kcal*sheetQty)+" kcal"],["Protein", g(f.p)+" g · "+Math.round((f.p||0)*sheetQty/mt.p*100)+"%"],["Carbs", g(f.c)+" g · "+Math.round((f.c||0)*sheetQty/mt.c*100)+"%"],
    ["Fat", g(f.f)+" g · "+Math.round((f.f||0)*sheetQty/mt.f*100)+"%"],["Fibre", g(f.fibre)+" g"],["Sugar", g(f.sugar)+" g"],
    ["Sodium", fmt((f.sodium||0)*sheetQty)+" mg"],["Per serving", f.serving.split("·")[0].trim()],["Category", f.cat]
  ].map(([k,v])=>`<div><strong>${esc(String(v))}</strong><small>${esc(k)}</small></div>`).join("");
  const perEl=$("#sheetPer100");
  if(sheetServingGrams){
    const k=100/sheetServingGrams;
    perEl.hidden=false;
    perEl.textContent=`Per 100 g: ${fmt(f.kcal*k)} kcal · P ${Math.round((f.p||0)*k)} g · C ${Math.round((f.c||0)*k)} g · F ${Math.round((f.f||0)*k)} g`;
  } else perEl.hidden=true;
  $("#sheetKcal").textContent=fmt(f.kcal*sheetQty)+" kcal";
  $$("#portionRow button").forEach(b=>b.classList.toggle("sel", !sheetGramsMode && parseFloat(b.dataset.qty)===sheetQty));
  $$("#mealRow button").forEach(b=>b.classList.toggle("sel", b.dataset.meal===sheetMeal));
}
$$("#portionRow button").forEach(b=>b.addEventListener("click",()=>{ sheetQty=parseFloat(b.dataset.qty); sheetGramsMode=false; $("#sheetGrams").value=""; paintSheetControls(); }));
$("#sheetGrams").addEventListener("input",e=>{
  const v=parseFloat(e.target.value);
  if(v>0 && sheetServingGrams){ sheetGramsMode=true; sheetQty=Math.round(v/sheetServingGrams*100)/100; }
  else if(!e.target.value){ sheetGramsMode=false; sheetQty=1; }
  else if(v>0 && !sheetServingGrams){ toast("Typical serving weight unknown — use portions, or save it in My Food with grams"); return; }
  paintSheetControls();
});
$$("#mealRow button").forEach(b=>b.addEventListener("click",()=>{ sheetMeal=b.dataset.meal; paintSheetControls(); }));
$("#sheetDelete").addEventListener("click",()=>{
  if(!sheetFood || !sheetFood.custom) return;
  state.custom = state.custom.filter(f=>f.id!==sheetFood.id);
  save(); closeLayers(); renderFoods();
  toast("Deleted " + sheetFood.name);
});
function paintFavBtn(){
  const on = sheetFood && state.favs.includes(sheetFood.id);
  $("#sheetFav").textContent = on ? "★" : "☆";
  $("#sheetFav").classList.toggle("fav-on", !!on);
}
$("#sheetFav").addEventListener("click",()=>{
  if(!sheetFood) return;
  const at=state.favs.indexOf(sheetFood.id);
  if(at>-1){ state.favs.splice(at,1); toast("Removed from favourites"); }
  else { state.favs.push(sheetFood.id); toast("Added to ★ Favourites"); buzz(10); }
  save(); paintFavBtn();
  if(activeCat==="Favourites"){ renderChips(); renderFoods(); }
});
$("#sheetEdit").addEventListener("click",()=>{
  if(!sheetFood || !sheetFood.custom) return;
  const f=sheetFood;
  editingCustomId=f.id;
  $("#customName").value=f.name;
  $("#customGrams").value=f.grams||servingGramsOf(f)||"";
  $("#customServing").value=(f.serving||"").replace(/\s*·\s*\d+\s*(g|ml)$/,"");
  $("#customKcal").value=f.kcal;
  $("#customCat").value=f.cat;
  $("#customP").value=f.p||""; $("#customC").value=f.c||""; $("#customF").value=f.f||"";
  $("#customFibre").value=f.fibre||""; $("#customSugar").value=f.sugar||""; $("#customSodium").value=f.sodium||"";
  closeLayers(); openLayer("#customSheet");
});
$("#sheetAdd").addEventListener("click",()=>{
  if(!sheetFood) return;
  const f=sheetFood, key=todayISO();
  state.logs[key]=state.logs[key]||[];
  state.logs[key].push({
    id:f.id, name:f.name, ml:f.ml||"", serving:(sheetGramsMode&&sheetServingGrams)? Math.round(sheetQty*sheetServingGrams)+" g weighed" : f.serving, meal:sheetMeal, qty:sheetQty,
    kcal:f.kcal, p:f.p||0, c:f.c||0, f:f.f||0, fibre:f.fibre||0, sugar:f.sugar||0, sodium:f.sodium||0,
    tone:f.tone||0, cat:f.cat, glyph:glyphOf(f.ml||f.name)
  });
  save(); closeLayers(); renderAll(); buzz(12);
  toast(`Added ${f.name} · ${fmt(f.kcal*sheetQty)} kcal`);
  go("today");
});

/* ── Sheets plumbing ───────────────────────────────────── */
function openLayer(sel){ $("#backdrop").classList.add("open"); $(sel).classList.add("open"); }
function closeLayers(){ $("#backdrop").classList.remove("open"); $$(".sheet").forEach(s=>s.classList.remove("open")); if(typeof stopBarcodeScan==="function") stopBarcodeScan(); }
$("#backdrop").addEventListener("click",closeLayers);
$("#sheetClose").addEventListener("click",closeLayers);
$("#customClose").addEventListener("click",closeLayers);
function openFoods(){ go("foods"); toast("Pick a food to log it"); }
$("#heroLogBtn").addEventListener("click",openFoods);
$("#emptyLogBtn").addEventListener("click",openFoods);
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeLayers(); });

/* ── Custom / manual food ──────────────────────────────── */
function paintCustomCats(){
  const sel=$("#customCat");
  sel.innerHTML = window.KCAL_CATS.filter(c=>c!=="All"&&c!=="Mine"&&c!=="Favourites")
    .map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");
}
$("#customFoodBtn").addEventListener("click",()=>{ editingCustomId=null; openLayer("#customSheet"); });
let editingCustomId=null;
const num = id => { const v=parseFloat($(id).value); return isFinite(v) && v>0 ? v : 0; };
$("#customSave").addEventListener("click",()=>{
  const name=$("#customName").value.trim(),
        serving=$("#customServing").value.trim()||"1 serving",
        kcal=parseFloat($("#customKcal").value);
  if(!name || !kcal || kcal<=0){ toast("Give it a name and calories"); return; }
  const cat=$("#customCat").value || "Lunch";
  const gramsW=num("#customGrams");
  const servingFinal = gramsW>0 && !/\d+\s*(g|ml)\b/.test(serving) ? `${serving} · ${Math.round(gramsW)} g` : serving;
  const entry={
    name, ml:name, cat, custom:true,
    serving:servingFinal, kcal:Math.round(kcal),
    p:num("#customP"), c:num("#customC"), f:num("#customF"),
    fibre:num("#customFibre"), sugar:num("#customSugar"), sodium:num("#customSodium"),
    desc:"Your own food, saved on this phone. KCAL never locks your meals behind a paywall."
  };
  if(gramsW>0) entry.grams=Math.round(gramsW);
  if(editingCustomId){
    const idx=state.custom.findIndex(x=>x.id===editingCustomId);
    if(idx>-1){ entry.id=editingCustomId; entry.tone=state.custom[idx].tone||0; state.custom[idx]=entry; }
    else { entry.id="custom-"+Date.now(); entry.tone=state.custom.length%6; state.custom.push(entry); }
  } else {
    entry.id="custom-"+Date.now(); entry.tone=state.custom.length%6; state.custom.push(entry);
  }
  editingCustomId=null;
  save(); closeLayers(); activeCat="Mine"; renderChips(); renderFoods();
  ["#customName","#customServing","#customKcal","#customGrams","#customP","#customC","#customF","#customFibre","#customSugar","#customSodium"]
    .forEach(id=>{ $(id).value=""; });
  toast("Saved — find it under “Mine”");
});

/* ── Barcode lookup (Open Food Facts, free + open data) ── */
let barcodeStream=null, barcodeTimer=null;
function stopBarcodeScan(){
  if(barcodeTimer){ clearInterval(barcodeTimer); barcodeTimer=null; }
  if(barcodeStream){ barcodeStream.getTracks().forEach(t=>t.stop()); barcodeStream=null; }
  const v=$("#barcodeVideo"); if(v){ v.pause(); v.hidden=true; }
}
async function lookupBarcode(code){
  const status=$("#barcodeStatus");
  code=String(code||"").trim();
  if(!code){ status.textContent="Type or scan a barcode first."; return; }
  status.textContent="Looking up "+code+" in Open Food Facts…";
  try{
    const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,brands,nutriments`);
    const data=await res.json();
    if(!data || data.status!==1 || !data.product) throw new Error("not found");
    const pr=data.product, n=pr.nutriments||{};
    const num=(...keys)=>{ for(const k of keys){ const v=parseFloat(n[k]); if(isFinite(v)) return v; } return 0; };
    const name=[pr.product_name, pr.brands].filter(Boolean).join(" · ") || ("Barcode "+code);
    const kcal=Math.round(num("energy-kcal_100g","energy-kcal"));
    if(!kcal) throw new Error("no nutrition");
    stopBarcodeScan(); closeLayers(); editingCustomId=null; openLayer("#customSheet");
    $("#customName").value=name.slice(0,60);
    $("#customServing").value="100 g";
    $("#customKcal").value=kcal;
    $("#customP").value=num("proteins_100g","proteins");
    $("#customC").value=num("carbohydrates_100g","carbohydrates");
    $("#customF").value=num("fat_100g","fat");
    $("#customFibre").value=num("fiber_100g","fibres_100g","fiber");
    $("#customSugar").value=num("sugars_100g","sugars");
    const sodiumMg = n["sodium_100g"]!==undefined ? Math.round(parseFloat(n["sodium_100g"])*1000)
      : (n["salt_100g"]!==undefined ? Math.round(parseFloat(n["salt_100g"])*400) : 0);
    $("#customSodium").value=sodiumMg;
    toast("Found: "+name.slice(0,34));
  }catch(e){
    status.textContent="No nutrition found for that code yet — it may not be in Open Food Facts. Add it manually in “My own food”.";
  }
}
$("#barcodeBtn").addEventListener("click",()=>openLayer("#barcodeSheet"));
$("#barcodeClose").addEventListener("click",()=>{ stopBarcodeScan(); closeLayers(); });
$("#barcodeLookupBtn").addEventListener("click",()=>lookupBarcode($("#barcodeInput").value));
$("#barcodeInput").addEventListener("keydown",e=>{ if(e.key==="Enter") lookupBarcode(e.target.value); });
$("#barcodeScanBtn").addEventListener("click",async()=>{
  if(!("BarcodeDetector" in window) || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)){
    toast("Live scan isn't supported here — type the code instead");
    $("#barcodeInput").focus(); return;
  }
  try{
    stopBarcodeScan();
    const video=$("#barcodeVideo"); video.hidden=false;
    barcodeStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
    video.srcObject=barcodeStream; await video.play();
    const detector=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","qr_code"]});
    $("#barcodeStatus").textContent="Point the camera at a barcode…";
    barcodeTimer=setInterval(async()=>{
      try{
        const codes=await detector.detect(video);
        if(codes.length && codes[0].rawValue){
          const code=codes[0].rawValue;
          stopBarcodeScan(); $("#barcodeInput").value=code; lookupBarcode(code);
        }
      }catch(e){}
    },450);
  }catch(e){
    $("#barcodeStatus").textContent="Camera unavailable or permission denied — type the barcode instead.";
  }
});

/* ── Achievements ──────────────────────────────────────── */
function renderAchievements(){
  const streak=streakDays();
  const dayLogs=Object.values(state.logs||{}).filter(d=>d && d.length);
  const allEntries=dayLogs.flat();
  const totalItems=allEntries.length;
  const loggedDays=dayLogs.length;
  const proteinGoal=macroTargets().p;
  const proteinDays=dayLogs.filter(d=>totals(d).p>=proteinGoal).length;
  const hydrationDays=Object.values(state.water||{}).filter(g=>g>=state.waterGoal).length;
  const sleepDays=Object.values(state.sleep||{}).filter(s=>sleepMinutes(s.bed,s.wake)>=state.sleepGoalH*60).length;
  const fullFasts=(state.fastLog||[]).filter(f=>f.hours>=f.goalH).length;
  const longFast=(state.fastLog||[]).some(f=>f.hours>=18);
  const breakfastDays=dayLogs.filter(d=>d.some(e=>e.meal==="Breakfast")).length;
  const fruitDays=dayLogs.filter(d=>d.some(e=>e.cat==="Fruits")).length;
  const weightsCount=Object.keys(state.weights||{}).length;
  const distinctFoods=new Set(allEntries.map(e=>e.id)).size;
  const catsTried=new Set(allEntries.map(e=>e.cat).filter(Boolean)).size;
  const dayTotals=dayLogs.map(totals);
  const balancedDays=dayTotals.filter(t=>t.kcal>0 && t.kcal<=state.goal*1.08).length;
  const fibreDay=dayTotals.some(t=>t.fibre>=25);
  const sugarSmartDay=dayTotals.some(t=>t.kcal>=800 && t.sugar<=25);
  const marathonSleeper=Object.values(state.sleep||{}).some(s=>sleepMinutes(s.bed,s.wake)>=540);
  const deepSleeper=Object.values(state.sleep||{}).some(s=>(s.quality||0)>=4);
  const warrior24=(state.fastLog||[]).some(f=>f.hours>=24);
  let within=0;
  for(let i=6;i>=0;i--){ const v=dayTotal(iso(addDays(new Date(),-i))); if(v>0 && v<=state.goal*1.08) within++; }
  const defs=[
    ["✦","First Steps","Log your first food", totalItems>=1],
    ["●","3-Day Streak","Log 3 days in a row", streak>=3],
    ["◆","7-Day Streak","A full week logged", streak>=7],
    ["▲","Protein Day","Hit your protein target", proteinDays>=1],
    ["⬢","Balanced Week","4 of 7 days in goal", within>=4],
    ["◉","Hydration Hero","Hit your water goal", hydrationDays>=1],
    ["☾","Sound Sleeper","Sleep your goal hours", sleepDays>=1],
    ["◎","Fast Finisher","Complete a full fast", fullFasts>=1],
    ["✚","Recipe Creator","Add your own food", state.custom.length>=1],
    ["⬣","Trend Spotter","Log your weight", weightsCount>=1],
    ["✚","50 Items Logged","50 foods tracked", totalItems>=50],
    ["★","Century Club","100 foods tracked", totalItems>=100],
    ["☀","Early Riser","Breakfast on 5 days", breakfastDays>=5],
    ["♥","Water Week","Water goal on 3 days", hydrationDays>=3],
    ["⚡","Fast Trio","Complete 3 full fasts", fullFasts>=3],
    ["◈","Long Hauler","Finish an 18h+ fast", longFast],
    ["☾","Sleep Regular","Sleep goal on 5 nights", sleepDays>=5],
    ["✿","Fruit Regular","Eat fruit on 5 days", fruitDays>=5],
    ["◈","Protein Pro","Protein goal on 5 days", proteinDays>=5],
    ["✦","Menu Master","200 foods tracked", totalItems>=200],
    ["✎","Variety Pack","Try 40 different foods", distinctFoods>=40],
    ["◆","Cuisine Explorer","Dishes from 5 categories", catsTried>=5],
    ["✦","World Tour","Dishes from 12 categories", catsTried>=12],
    ["◈","Dedicated Logger","Log on 25 days", loggedDays>=25],
    ["⬢","Perfect Week","7 of last 7 days in goal", within>=7],
    ["●","Habit Formed","Reach a 14-day streak", streak>=14],
    ["★","Consistency King","Reach a 30-day streak", streak>=30],
    ["⚖","Weight Watcher","Log weight on 5 days", weightsCount>=5],
    ["◉","Fast Starter","Log your first completed fast", (state.fastLog||[]).length>=1],
    ["◎","Fast Regular","Complete 5 full fasts", fullFasts>=5],
    ["★","24-Hour Warrior","Finish a 24h+ fast", warrior24],
    ["☀","Morning Regular","Breakfast on 10 days", breakfastDays>=10],
    ["⬢","Balance Keeper","14 days in your goal range", balancedDays>=14],
    ["✿","Fibre Champion","A 25g-fibre day", fibreDay],
    ["✦","Sugar Smart","Big day, sugar under 25g", sugarSmartDay],
    ["☾","Marathon Sleeper","A 9-hour night", marathonSleeper],
    ["☾","Deep Sleeper","Rate a night Good or Deep", deepSleeper],
    ["✚","Recipe Maker","Create 3 of your own foods", state.custom.length>=3],
    ["★","Favourites Curator","Star 5 favourite foods", state.favs.length>=5],
    ["✚","500 Club","500 foods tracked all-time", totalItems>=500],
    ["✎","Centurion Taster","100 different foods tried", distinctFoods>=100],
    ["◆","Half-Century Logger","Log on 50 different days", loggedDays>=50]
  ];
  const unlocked=defs.filter(d=>d[3]).length;
  $("#achCount").textContent=`${unlocked} / ${defs.length} unlocked`;
  $("#achGrid").innerHTML=defs.map(([ico,title,desc,ok])=>
    `<div class="ach-tile ${ok?"":"locked"}"><div class="ach-ico">${ico}</div><b>${title}</b><span>${desc}</span></div>`).join("");
}

/* ── Progress ──────────────────────────────────────────── */
function renderProgress(){
  const days=[]; for(let i=6;i>=0;i--) days.push(addDays(new Date(),-i));
  const totals7=days.map(d=>dayTotal(iso(d)));
  const max=Math.max(state.goal*1.15, ...totals7, 1);
  $("#weekChart").innerHTML=days.map((d,i)=>{
    const v=totals7[i], isToday=i===6;
    return `<div class="bar-col"><div class="bar ${isToday?"today-bar": v>state.goal?"over":""}" data-h="${Math.round(v/max*100)}" title="${fmt(v)} kcal"></div></div>`;
  }).join("");
  $("#chartAxis").innerHTML=days.map(d=>`<span>${"SMTWTFS"[d.getDay()]}</span>`).join("");
  const avg=totals7.reduce((a,b)=>a+b,0)/7;
  $("#weekAvg").textContent="avg "+fmt(avg)+" kcal";
  {
    const logged=totals7.filter(v=>v>0);
    let pSum=0,pCount=0;
    for(let i=6;i>=0;i--){ const dl=state.logs[iso(addDays(new Date(),-i))]||[]; if(dl.length){ pSum+=totals(dl).p; pCount++; } }
    const diff=Math.round(avg-state.goal);
    $("#weekSummary").textContent = logged.length
      ? `${logged.length} of 7 days logged · averaging ${fmt(avg)} kcal (${Math.abs(diff)} ${diff<0?"under":"over"} goal) · highest day ${fmt(Math.max(...totals7))} kcal${pCount?` · protein ≈ ${Math.round(pSum/pCount)} g/day on logged days`:""}.`
      : "Log a few days and your weekly pattern will show up here.";
  }
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    $$("#weekChart .bar").forEach(b=>b.style.transform="scaleY("+Math.min(1,(parseFloat(b.dataset.h)||0)/100)+")");
  }));
  renderWeightChart();
  renderSleepChart();
  renderAchievements();
  const t=totals(todayLogs());
  if(!t.kcal){
    $("#progressMacros").innerHTML=`<div class="macro-empty"><b>Nothing logged yet today</b>Your protein, fibre, sugar and sodium balance will appear here as you eat.</div>`;
  } else {
    const mt=macroTargets();
    const rows=[
      ["Protein", t.p, mt.p, "p","g"],
      ["Carbs", t.c, mt.c, "c","g"],
      ["Fat", t.f, mt.f, "f","g"],
      ["Fibre", t.fibre, 28, "fibre","g"],
      ["Sugar", t.sugar, 50, "sugar","g"]
    ];
    $("#progressMacros").innerHTML=`<div class="macro-grid">`+rows.map(([label,val,target,cls,u],i)=>{
      const pct=Math.min(100, target? val/target*100:0);
      const over=target>0 && val>target;
      return `<div class="macro-row${over?" over":""} ${i===rows.length-1?"wide":""}"><div class="m-top"><span>${label}${over?` <em class="over-tag">OVER</em>`:""}</span><span><b>${Math.round(val)}${u}</b> / ${target}${u}</span></div><div class="m-bar"><div class="m-fill ${cls}" data-w="${pct}"></div></div></div>`;
    }).join("")+`</div>`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $$("#progressMacros .m-fill").forEach(f=>f.style.transform=`scaleX(${Math.min(1, (parseFloat(f.dataset.w)||0)/100)})`);
    }));
  }
  $("#balanceLabel").textContent = t.kcal? fmt(t.kcal)+" kcal today · "+Math.round(t.sodium)+" mg sodium" : "";

  const within=totals7.filter(v=>v>0 && v<=state.goal*1.08).length;
  const known=totals7.filter(v=>v>0).length;
  let title="Your Kerala thali tip",
      text="Aim for half vegetables, a quarter matta rice, a quarter protein — like a good sadhya plate, just smaller.";
  const lastSleep=state.sleep[todayISO()];
  if(t.p < macroTargets().p*0.6 && t.kcal>400){
    title="A little more protein today?";
    text="Protein is running low. Add an egg curry, a piece of fish, or a handful of kadala — your late-evening hunger will thank you.";
  } else if(lastSleep && sleepMinutes(lastSleep.bed,lastSleep.wake) < state.sleepGoalH*60-45){
    title="Short night, gentle day";
    text="You slept under your goal last night. Hydrate well, keep meals regular, and aim for an earlier lights-out tonight.";
  } else if(within>=4){
    title="Beautiful consistency";
    text=`${within} of the last ${known} days landed inside your goal. That steady rhythm matters far more than any perfect day.`;
  } else if(t.fibre>=8){
    title="Fibre champion";
    text="Lovely — coconut, greens and matta rice are doing their quiet work. Your gut says നന്ദി.";
  }
  $("#insightTitle").textContent=title; $("#insightText").textContent=text;
}

/* ── Update checker ────────────────────────────────────── */
function cmpVer(a,b){
  const pa=String(a).split(".").map(Number), pb=String(b).split(".").map(Number);
  for(let i=0;i<Math.max(pa.length,pb.length);i++){
    const d=(pa[i]||0)-(pb[i]||0); if(d) return d>0?1:-1;
  }
  return 0;
}
function paintUpdateStatus(){
  const el=$("#updateStatus"); if(!el) return;
  el.textContent = state.lastUpdateCheck
    ? `KCAL v${APP_VERSION} · checked ${new Date(state.lastUpdateCheck).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}`
    : `You're on KCAL v${APP_VERSION}`;
}
$("#checkUpdateBtn").addEventListener("click",async()=>{
  const st=$("#updateStatus"); st.textContent="Checking GitHub…";
  try{
    const res=await fetch("https://api.github.com/repos/JohnyOhnedev/KCAL/releases/latest",{headers:{Accept:"application/vnd.github+json"}});
    if(!res.ok) throw new Error("http "+res.status);
    const rel=await res.json();
    const latest=String(rel.tag_name||"").replace(/^v/,"");
    state.lastUpdateCheck=Date.now(); save();
    if(cmpVer(latest,APP_VERSION)>0){
      const apk=isAndroid ? (rel.assets||[]).find(a=>/\.apk$/i.test(a.name)) : null;
      $("#updateNotes").textContent=`v${latest} is available.`+(rel.body? " "+String(rel.body).slice(0,220):"");
      const btn=$("#updateDownloadBtn");
      btn.href=apk?apk.browser_download_url:rel.html_url;
      btn.textContent=apk?`Download KCAL v${latest} (.apk)`:"Open release page";
      $("#updateBox").hidden=false;
      st.textContent=`Update available: v${latest} (you have v${APP_VERSION})`;
      buzz(12);
    } else {
      $("#updateBox").hidden=true;
      st.textContent=`You're up to date (KCAL v${APP_VERSION})`;
      toast("You're on the latest version");
    }
  }catch(e){
    state.lastUpdateCheck=Date.now(); save();
    st.textContent="Couldn't auto-check (private repo) — you're on v"+APP_VERSION;
    $("#updateNotes").textContent="This repo is private, so the in-app check can't read it without a GitHub login. Tap below to open the releases page in your signed-in browser.";
    const btn=$("#updateDownloadBtn");
    btn.href="https://github.com/JohnyOhnedev/KCAL/releases/latest";
    btn.textContent="Open releases page";
    $("#updateBox").hidden=false;
  }
});

/* ── Body metrics & calorie plan (Mifflin-St Jeor) ─────── */
function calcPlan(){
  const b=state.body||{};
  const sex = b.sex==="female" ? "female":"male";
  const num=(v,d)=>{ const n=parseFloat(v); return isFinite(n)&&n>0? n:d; };
  const age=num(b.age,24), h=num(b.height,175), w=num(b.weight,70);
  const mult=num(b.activity,1.55), pace=num(b.pace,500);
  const bmr = sex==="male" ? 10*w + 6.25*h - 5*age + 5 : 10*w + 6.25*h - 5*age - 161;
  const tdee = bmr*mult;
  const surplus = Math.round(pace*0.6/10)*10;
  const floor = sex==="male" ? 1500 : 1200;
  const cutRaw = tdee-pace, bulkRaw = tdee+surplus;
  let target = b.goal==="cut" ? cutRaw : b.goal==="bulk" ? bulkRaw : tdee;
  const clamped = target < floor;
  target = Math.max(floor, Math.round(target));
  const perKg = b.goal==="cut" ? 2.2 : b.goal==="bulk" ? 1.8 : 1.6;
  const targetW = num(b.targetWeight, w);
  const weeklyRate = b.goal==="cut" ? -(pace/7700*7) : b.goal==="bulk" ? (surplus/7700*7) : 0;
  const etaWeeks = weeklyRate && ((weeklyRate<0 && targetW<w) || (weeklyRate>0 && targetW>w))
    ? Math.abs(w-targetW)/Math.abs(weeklyRate) : null;
  const protein=Math.round(w*perKg),
        fat=Math.round(target*0.25/9),
        carb=Math.max(0,Math.round((target-protein*4-fat*9)/4));
  return { sex, age, h, w, mult, pace, surplus, floor, clamped,
    bmr:Math.round(bmr), tdee:Math.round(tdee),
    cut:Math.max(floor,Math.round(cutRaw)), bulk:Math.round(bulkRaw),
    target, protein, carb, fat, perKg,
    waterMl:Math.round(w*35), glasses:Math.max(3, Math.min(14, Math.round(w*35/(state.glassMl||250)))),
    targetW, weeklyRate:Math.round(weeklyRate*100)/100, etaWeeks };
}
function paintPlan(){
  const b=state.body, p=calcPlan();
  $("#bodySexM").classList.toggle("sel", b.sex!=="female");
  $("#bodySexF").classList.toggle("sel", b.sex==="female");
  $$("#bodyGoalSeg button").forEach(x=>x.classList.toggle("sel", x.dataset.goal===b.goal));
  $("#planBmr").textContent=fmt(p.bmr);
  $("#planTdee").textContent=fmt(p.tdee);
  $("#planTarget").textContent=fmt(p.target);
  $("#planProtein").textContent=fmt(p.protein)+" g";
  $("#planCarbs").textContent=fmt(p.carb)+" g";
  $("#planFat").textContent=fmt(p.fat)+" g";
  $("#planCut").textContent=fmt(p.cut)+" kcal";
  $("#planBulk").textContent=fmt(p.bulk)+" kcal";
  $("#planWater").textContent=(p.waterMl/1000).toFixed(2).replace(/\.?0+$/,"")+" L · "+p.glasses+" glasses";
  $("#planChange").textContent =
    `To cut: eat ${fmt(p.tdee)} − ${fmt(p.pace)} = ${fmt(p.cut)} kcal/day ≈ −${(p.pace/7700*7).toFixed(2)} kg/week. ` +
    `To bulk: ${fmt(p.tdee)} + ${fmt(p.surplus)} = ${fmt(p.bulk)} kcal/day ≈ +${(p.surplus/7700*7).toFixed(2)} kg/week. ` +
    `Protein at ${p.perKg} g/kg body weight protects muscle while cutting; fat is 25% of target calories and carbs fill the rest. “Use recommended” sets all four goals. (≈7700 kcal ≈ 1 kg — an estimate, trends matter.) ` +
    `Water for ${p.w} kg: ${p.waterMl} ml/day ≈ ${p.glasses} glasses — tapping “Use recommended” sets that as your water goal too. ` +
    (p.etaWeeks
      ? `Goal ${p.targetW} kg: ~${Math.round(p.etaWeeks)} weeks at ${p.weeklyRate} kg/week → around ${addDays(new Date(), Math.round(p.etaWeeks*7)).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}.`
      : `Set a target weight ${p.w} kg ${state.body.goal==="bulk"?"above":"below"} to see your ETA.`);
  const warn=$("#planWarn");
  warn.hidden=!p.clamped;
  if(p.clamped) warn.textContent=`Safety floor applied: targets below ${fmt(p.floor)} kcal/day aren't recommended — eat at least the floor and lose slower. Very low intakes need medical supervision.`;
}
function paintBodyInputs(){
  const b=state.body;
  $("#bodyAge").value=b.age; $("#bodyHeight").value=b.height; $("#bodyWeight").value=b.weight;
  $("#bodyTarget").value=b.targetWeight||b.weight;
  $("#bodyActivity").value=String(b.activity); $("#bodyPace").value=String(b.pace);
  paintPlan();
}
function bodyChanged(){ save(); paintPlan(); }
[["#bodyAge","age"],["#bodyHeight","height"],["#bodyWeight","weight"],["#bodyTarget","targetWeight"]].forEach(([id,key])=>{
  $(id).addEventListener("input",e=>{ state.body[key]=parseFloat(e.target.value)||state.body[key]; bodyChanged(); });
});
$("#bodyActivity").addEventListener("change",e=>{ state.body.activity=e.target.value; bodyChanged(); });
$("#bodyPace").addEventListener("change",e=>{ state.body.pace=e.target.value; bodyChanged(); });
$("#bodySexM").addEventListener("click",()=>{ state.body.sex="male"; bodyChanged(); });
$("#bodySexF").addEventListener("click",()=>{ state.body.sex="female"; bodyChanged(); });
$$("#bodyGoalSeg button").forEach(x=>x.addEventListener("click",()=>{ state.body.goal=x.dataset.goal; bodyChanged(); }));
$("#applyPlanBtn").addEventListener("click",()=>{
  const p=calcPlan(); state.goal=p.target; state.waterGoal=p.glasses;
  state.proteinGoal=p.protein; state.carbGoal=p.carb; state.fatGoal=p.fat;
  save(); paintProfile(); renderAll(); paintPlan();
  toast(`Goal: ${fmt(p.target)} kcal · P ${p.protein}g · C ${p.carb}g · F ${p.fat}g`);
});
$("#logWeightBtn").addEventListener("click",()=>{
  const w=parseFloat($("#bodyWeight").value);
  if(!w||w<=0){ toast("Enter your weight first"); return; }
  state.weights[todayISO()]=w; state.body.weight=w; save(); paintPlan();
  toast(`Weight logged: ${w} kg`);
});

/* ── Weight chart ──────────────────────────────────────── */
function renderWeightChart(){
  const entries=Object.entries(state.weights||{}).sort().slice(-7);
  const chart=$("#weightChart"), axis=$("#weightAxis");
  if(!entries.length){
    chart.innerHTML=""; axis.innerHTML=""; chart.style.display="none"; axis.style.display="none"; $("#weightNow").textContent="";
    $("#weightMeta").textContent="Log today’s weight in “You” to start the trend.";
    return;
  }
  chart.style.display=""; axis.style.display="";
  const vals=entries.map(e=>e[1]), min=Math.min(...vals), max=Math.max(...vals), range=max-min;
  chart.innerHTML=entries.map(([d,v])=>{
    const pct= range>0 ? Math.round(28+(v-min)/range*68) : 62;
    return `<div class="bar-col"><div class="bar" data-h="${pct}" title="${v} kg"></div></div>`;
  }).join("");
  axis.innerHTML=entries.map(([d])=>`<span>${parseInt(d.slice(8,10),10)}</span>`).join("");
  const first=vals[0], last=vals[vals.length-1], diff=Math.round((last-first)*10)/10;
  $("#weightNow").textContent=`${last} kg`;
  $("#weightMeta").textContent =
    `${entries.length} weigh-in${entries.length>1?"s":""} · ${diff>0?"+":""}${diff} kg since first log · ` +
    (diff<0? "downward trend — the plan is working. Keep protein high." :
     diff>0? (state.body.goal==="bulk"? "gaining as planned on your surplus." : "upward trend — check portions and oils for a week.") :
             "holding steady — consistency is the whole game.");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    $$("#weightChart .bar").forEach(b=>b.style.transform="scaleY("+Math.min(1,(parseFloat(b.dataset.h)||0)/100)+")");
  }));
}

/* ── Backup export / import ────────────────────────────── */
$("#exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download="kcal-backup-"+todayISO()+".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast("Backup downloaded");
});
$("#importFile").addEventListener("change",e=>{
  const file=e.target.files[0]; if(!file) return;
  file.text().then(txt=>{
    try{
      const data=JSON.parse(txt);
      if(!data||typeof data!=="object"||!data.logs) throw new Error("bad backup");
      state=Object.assign(state,data);
      state.custom=state.custom||[]; state.weights=state.weights||{}; state.sleep=state.sleep||{};
      state.body=state.body||{sex:"male",age:24,height:175,weight:70,activity:"1.55",pace:"500",goal:"maintain"};
      fastGoalH=state.fastGoalH||16;
      save(); applyTheme(state.theme); paintBodyInputs(); paintHeader(); renderChips(); renderAll();
      toast("Backup imported — welcome back");
    }catch(err){ toast("That file doesn’t look like a KCAL backup"); }
    e.target.value="";
  });
});

/* ── Profile ───────────────────────────────────────────── */
function paintProfile(){
  $("#nameInput").value=state.name||"";
  $("#goalValue").textContent=fmt(state.goal);
  $("#waterGoalValue").textContent=state.waterGoal;
  $("#glassValue").textContent=state.glassMl||250;
  $("#waterGlassNote").textContent=`1 glass = ${state.glassMl||250} ml`;
  $("#sleepGoalValue").textContent=state.sleepGoalH;
  paintUpdateStatus();
}
$("#nameInput").addEventListener("input",e=>{ state.name=e.target.value.trim(); save(); paintHeader(); });
$("#goalMinus").addEventListener("click",()=>{ state.goal=Math.max(1200,state.goal-100); state.proteinGoal=0; state.carbGoal=0; state.fatGoal=0; save(); paintProfile(); renderAll(); paintPlan(); });
$("#goalPlus").addEventListener("click",()=>{ state.goal=Math.min(3500,state.goal+100); state.proteinGoal=0; state.carbGoal=0; state.fatGoal=0; save(); paintProfile(); renderAll(); paintPlan(); });
$("#waterGoalMinus").addEventListener("click",()=>{ state.waterGoal=Math.max(3,state.waterGoal-1); save(); paintProfile(); paintWater(); });
$("#waterGoalPlus").addEventListener("click",()=>{ state.waterGoal=Math.min(14,state.waterGoal+1); save(); paintProfile(); paintWater(); });
$("#glassMinus").addEventListener("click",()=>{ state.glassMl=Math.max(150,(state.glassMl||250)-50); save(); paintProfile(); paintWater(); paintPlan(); });
$("#glassPlus").addEventListener("click",()=>{ state.glassMl=Math.min(400,(state.glassMl||250)+50); save(); paintProfile(); paintWater(); paintPlan(); });
$("#sleepGoalMinus").addEventListener("click",()=>{ state.sleepGoalH=Math.max(5,state.sleepGoalH-1); save(); paintProfile(); paintSleepLive(); });
$("#sleepGoalPlus").addEventListener("click",()=>{ state.sleepGoalH=Math.min(11,state.sleepGoalH+1); save(); paintProfile(); paintSleepLive(); });
$("#resetBtn").addEventListener("click",()=>{
  state.logs[todayISO()]=[]; state.water[todayISO()]=0; save(); renderAll();
  toast("Today cleared — fresh start");
});

/* ── Install (Android + iPhone home screen) & offline shell ── */
const isStandalone = () => (matchMedia("(display-mode: standalone)").matches || navigator.standalone === true);
let installPrompt = null;
addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); installPrompt=e; paintInstall(); });
function paintInstall(){
  const st=$("#installStatus"), btn=$("#installBtn"); if(!st || !btn) return;
  if(isStandalone()){ st.textContent="Installed — you're using the home-screen app"; btn.hidden=true; return; }
  btn.hidden=false;
  if(installPrompt){ st.textContent="One tap — add KCAL to your home screen"; btn.textContent="Install"; }
  else if(isIOS){ st.textContent="On iPhone: tap Share (□↑), then “Add to Home Screen”"; btn.textContent="How to"; }
  else { st.textContent="Open in Chrome (Android) or Safari (iPhone) to install"; btn.textContent="Install"; }
}
const installBtn=$("#installBtn");
if(installBtn) installBtn.addEventListener("click", async()=>{
  if(installPrompt){
    installPrompt.prompt();
    try{ await installPrompt.userChoice; }catch(e){}
    installPrompt=null; paintInstall(); return;
  }
  if(isIOS) toast("Tap Share (□↑) in Safari, then “Add to Home Screen”");
  else if(isAndroid) toast("Open the menu (⋮) and tap “Add to Home screen”");
  else toast("Open KCAL in Chrome (Android) or Safari (iPhone) to install");
});
paintInstall();
if("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost" || location.hostname==="127.0.0.1")){
  addEventListener("load", ()=>{ navigator.serviceWorker.register("sw.js").catch(()=>{}); });
}
if(navigator.storage && navigator.storage.persist){ try{ navigator.storage.persist().catch(()=>{}); }catch(e){} }

/* ── Boot ──────────────────────────────────────────────── */
function renderAll(){ renderToday(); renderFoods(); paintProfile(); }
applyTheme(state.theme);
buildTimePickers();
paintCustomCats();
paintBodyInputs();
paintHeader();
renderChips();
renderAll();
requestAnimationFrame(()=>setIndicator("today", false));
setTimeout(()=>{ $("#ringValue").style.strokeDashoffset = CIRC*(1-Math.min(1, totals(todayLogs()).kcal/state.goal)); }, 250);
})();
