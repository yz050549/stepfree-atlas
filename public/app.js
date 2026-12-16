import {SEED,FEATURES,filterVenues,tripReadiness,validateAudit,stats,scoreVenue} from './core.js';
const KEY='stepfree-atlas-v1';
let venues=JSON.parse(localStorage.getItem(KEY)||'null')||structuredClone(SEED);
let must=new Set(), trip=[];
const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem(KEY,JSON.stringify(venues));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
[...new Set(SEED.map(v=>v.type))].forEach(t=>$('type').insertAdjacentHTML('beforeend',`<option>${t}</option>`));
$('must').innerHTML=FEATURES.map(f=>`<button class="chip" data-k="${f.key}" aria-pressed="false">Must: ${f.label}</button>`).join('');
$('featChecks').innerHTML=FEATURES.map(f=>`<label class="chip"><input type="checkbox" name="f_${f.key}"> ${f.label}</label>`).join('');
$('must').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;must.has(k)?must.delete(k):must.add(k);b.setAttribute('aria-pressed',must.has(k));render();};
['q','type'].forEach(id=>$(id).addEventListener('input',render));
function card(v){return `<article class="card"><div class="score">${v.score}<span class="grade"> ${v.grade}</span></div>
<h3>${esc(v.name)}</h3><p class="muted">${esc(v.type)} · ${esc(v.area)} · audited ${v.auditedDaysAgo}d ago</p>
<p class="feats">${FEATURES.map(f=>`${v.features[f.key]?'✅':'❌'} ${f.label}`).join('<br>')}</p>
<p>${esc(v.note||'')}</p><p class="muted">Freshness ${v.freshness}% · Confidence ${v.confidence}% (${v.confirms}✓ / ${v.disputes}✗)${v.needsRecheck?' · <span class="warn">⚠ needs recheck</span>':''}</p>
<button data-act="confirm" data-id="${v.id}">Confirm</button><button data-act="dispute" data-id="${v.id}">Dispute</button><button data-act="trip" data-id="${v.id}">Add to trip</button></article>`;}
function render(){
 const s=stats(venues);
 $('stats').innerHTML=[[s.total,'places audited'],[s.stepFree,'step-free'],[s.excellent,'excellent (80+)'],[s.needsRecheck,'need recheck'],[s.avg,'avg score']].map(([n,l])=>`<div class="stat"><b>${n}</b>${l}</div>`).join('');
 const list=filterVenues(venues,{q:$('q').value,type:$('type').value,must:[...must]});
 $('list').innerHTML=list.map(card).join(''); $('empty').hidden=list.length>0;
 const rq=venues.map(v=>({...v,...scoreVenue(v)})).filter(v=>v.needsRecheck);
 $('recheck').innerHTML=rq.length?rq.map(v=>`<p>⚠ <b>${esc(v.name)}</b> — audited ${v.auditedDaysAgo}d ago, ${v.confirms}✓/${v.disputes}✗. <button data-act="reaudit" data-id="${v.id}">Mark re-audited today</button></p>`).join(''):'<p>All audits are fresh. 🎉</p>';
 const tv=trip.map(id=>venues.find(v=>v.id===id)).filter(Boolean);
 $('trip').innerHTML=tv.length?tv.map((v,i)=>`<p>${i+1}. <b>${esc(v.name)}</b> (${scoreVenue(v).score})</p>`).join(''):'<p class="muted">No stops yet.</p>';
 const r=tripReadiness(tv);
 $('tripResult').innerHTML=tv.length?`<p class="${r.ready?'grade':'warn'}">${r.ready?'✅ Trip ready':'⚠ Not ready yet'} — readiness ${r.score}/100</p>${r.blockers.map(b=>`<p>• ${esc(b)}</p>`).join('')}`:'';
}
document.body.onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;const v=venues.find(x=>x.id===b.dataset.id);if(!v)return;
 if(b.dataset.act==='confirm')v.confirms++; if(b.dataset.act==='dispute')v.disputes++;
 if(b.dataset.act==='reaudit'){v.auditedDaysAgo=0;v.disputes=0;}
 if(b.dataset.act==='trip'){if(trip.length>=4)return alert('Trip is full (4 stops).');if(!trip.includes(v.id))trip.push(v.id);}
 save();render();};
$('clearTrip').onclick=()=>{trip=[];render();}; $('printTrip').onclick=()=>window.print();
$('auditForm').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);
 const a={name:fd.get('name'),area:fd.get('area'),type:fd.get('type')};const errs=validateAudit(a);
 if(errs.length){$('formMsg').textContent=errs.join(' ');return;}
 const features={};FEATURES.forEach(f=>features[f.key]=!!fd.get('f_'+f.key));
 venues.unshift({id:'v'+Date.now(),...a,features,auditedDaysAgo:0,confirms:1,disputes:0,note:fd.get('note')||''});
 save();e.target.reset();$('formMsg').textContent='Audit published — thank you!';render();};
$('resetBtn').onclick=()=>{venues=structuredClone(SEED);trip=[];save();render();};
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(venues,null,2)],{type:'application/json'}));a.download='stepfree-atlas.json';a.click();};
render();
