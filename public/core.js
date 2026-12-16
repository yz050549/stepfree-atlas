// StepFree Atlas core logic — shared by browser UI and Node tests. No dependencies.
export const FEATURES = [
  { key:'stepFree', label:'Step-free entrance', weight:30 },
  { key:'elevator', label:'Elevator / lift', weight:15 },
  { key:'accessibleToilet', label:'Accessible toilet', weight:20 },
  { key:'wideDoor', label:'Wide doors (≥80cm)', weight:10 },
  { key:'quietHours', label:'Quiet / low-sensory hours', weight:10 },
  { key:'staffHelp', label:'Trained staff help', weight:15 },
];
export const SEED = [
 {id:'v1',name:'Riverside Public Library',type:'Library',area:'North Bank',features:{stepFree:true,elevator:true,accessibleToilet:true,wideDoor:true,quietHours:true,staffHelp:true},auditedDaysAgo:12,confirms:18,disputes:1,note:'Ramp at side entrance; lift to all floors.'},
 {id:'v2',name:'Old Town Bakery',type:'Cafe',area:'Old Town',features:{stepFree:false,elevator:false,accessibleToilet:false,wideDoor:true,quietHours:false,staffHelp:true},auditedDaysAgo:20,confirms:9,disputes:0,note:'Two steps at door; staff bring orders outside.'},
 {id:'v3',name:'Central Clinic',type:'Health',area:'Central',features:{stepFree:true,elevator:true,accessibleToilet:true,wideDoor:true,quietHours:false,staffHelp:true},auditedDaysAgo:45,confirms:22,disputes:2,note:'Automatic doors; priority desk on ground floor.'},
 {id:'v4',name:'Hillcrest Market Hall',type:'Market',area:'Hillcrest',features:{stepFree:true,elevator:false,accessibleToilet:true,wideDoor:true,quietHours:true,staffHelp:false},auditedDaysAgo:130,confirms:6,disputes:4,note:'Ground floor step-free; mezzanine stairs only. Needs recheck.'},
 {id:'v5',name:'Station Bookshop',type:'Shop',area:'Central',features:{stepFree:true,elevator:false,accessibleToilet:false,wideDoor:false,quietHours:true,staffHelp:true},auditedDaysAgo:8,confirms:11,disputes:0,note:'Level entry, narrow aisles at peak hours.'},
 {id:'v6',name:'Community Pool',type:'Sport',area:'South Park',features:{stepFree:true,elevator:true,accessibleToilet:true,wideDoor:true,quietHours:true,staffHelp:true},auditedDaysAgo:30,confirms:15,disputes:1,note:'Pool hoist + changing places toilet.'},
 {id:'v7',name:'Northgate Pharmacy',type:'Health',area:'North Bank',features:{stepFree:true,elevator:false,accessibleToilet:false,wideDoor:true,quietHours:false,staffHelp:true},auditedDaysAgo:60,confirms:8,disputes:1,note:'Ramp + lowered counter.'},
 {id:'v8',name:'Grand Cinema',type:'Culture',area:'Central',features:{stepFree:true,elevator:true,accessibleToilet:true,wideDoor:true,quietHours:true,staffHelp:false},auditedDaysAgo:95,confirms:13,disputes:3,note:'Wheelchair bays in screens 1-3; lift reported slow.'},
 {id:'v9',name:'Elm Street School Hall',type:'Education',area:'Elm Street',features:{stepFree:false,elevator:false,accessibleToilet:true,wideDoor:true,quietHours:false,staffHelp:true},auditedDaysAgo:15,confirms:5,disputes:0,note:'Temporary ramp on request — call ahead.'},
 {id:'v10',name:'Harbour Ferry Terminal',type:'Transport',area:'Harbour',features:{stepFree:true,elevator:true,accessibleToilet:true,wideDoor:true,quietHours:false,staffHelp:true},auditedDaysAgo:5,confirms:20,disputes:0,note:'Level boarding at Gate B.'},
 {id:'v11',name:'Little Sprouts Nursery',type:'Education',area:'South Park',features:{stepFree:true,elevator:false,accessibleToilet:true,wideDoor:true,quietHours:true,staffHelp:true},auditedDaysAgo:40,confirms:7,disputes:0,note:'Step-free garden entrance for buggies and wheelchairs.'},
 {id:'v12',name:'Rooftop Garden Cafe',type:'Cafe',area:'Hillcrest',features:{stepFree:false,elevator:true,accessibleToilet:false,wideDoor:false,quietHours:false,staffHelp:false},auditedDaysAgo:170,confirms:3,disputes:5,note:'Lift often out of service — verify before visiting.'},
];
export function featureScore(v){return FEATURES.reduce((s,f)=>s+(v.features[f.key]?f.weight:0),0);}
export function freshness(v){ // 1.0 fresh -> 0.4 at 180d
  const d=Math.max(0,v.auditedDaysAgo||0); return Math.max(0.4, 1 - d/300);
}
export function confidence(v){const t=(v.confirms||0)+(v.disputes||0); if(!t) return 0.5; return (v.confirms+1)/(t+2);} // Laplace
export function scoreVenue(v){
  const base=featureScore(v);
  const score=Math.round(base*0.7 + base*freshness(v)*0.15 + base*confidence(v)*0.15);
  const needsRecheck=(v.auditedDaysAgo>90)||((v.disputes||0)>=(v.confirms||0)&& (v.disputes||0)>=3);
  return {score:Math.min(100,score), base, freshness:Math.round(freshness(v)*100), confidence:Math.round(confidence(v)*100), needsRecheck,
    grade: score>=80?'Excellent':score>=60?'Good':score>=40?'Partial':'Limited'};
}
export function filterVenues(list,{q='',type='All',must=[]}={}){
  q=q.trim().toLowerCase();
  return list.filter(v=>(type==='All'||v.type===type)&&must.every(k=>v.features[k])&&(!q||(v.name+' '+v.area+' '+v.type).toLowerCase().includes(q)))
    .map(v=>({...v,...scoreVenue(v)})).sort((a,b)=>b.score-a.score);
}
export function tripReadiness(venues){
  if(!venues.length) return {ready:false,score:0,blockers:['Add at least one stop.']};
  const scored=venues.map(v=>({v,s:scoreVenue(v)}));
  const blockers=[];
  for(const {v,s} of scored){ if(!v.features.stepFree) blockers.push(`${v.name}: no step-free entrance`); if(s.needsRecheck) blockers.push(`${v.name}: audit is stale or disputed — recheck first`); if(!v.features.accessibleToilet) blockers.push(`${v.name}: no accessible toilet`);}
  const score=Math.min(...scored.map(x=>x.s.score)); // weakest link decides a trip
  return {ready:blockers.length===0, score, blockers};
}
export function validateAudit(a){
  const errs=[];
  if(!a.name||a.name.trim().length<2) errs.push('Venue name is required.');
  if(!a.area||!a.area.trim()) errs.push('Area is required.');
  if(!a.type) errs.push('Type is required.');
  return errs;
}
export function stats(list){
  const s=list.map(v=>scoreVenue(v));
  return {total:list.length, excellent:s.filter(x=>x.score>=80).length, needsRecheck:s.filter(x=>x.needsRecheck).length,
    stepFree:list.filter(v=>v.features.stepFree).length, avg:Math.round(s.reduce((a,x)=>a+x.score,0)/Math.max(1,s.length))};
}
