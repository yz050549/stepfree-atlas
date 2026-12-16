import test from 'node:test';import assert from 'node:assert';
import {SEED,scoreVenue,filterVenues,tripReadiness,validateAudit,stats} from '../public/core.js';
test('seed has 12 venues, stats sane',()=>{const s=stats(SEED);assert.equal(s.total,12);assert.ok(s.stepFree>=8);assert.ok(s.avg>40&&s.avg<90);});
test('full-feature fresh venue scores excellent',()=>{assert.ok(scoreVenue(SEED[0]).score>=80);});
test('stale disputed venue needs recheck and scores lower',()=>{const v=SEED.find(x=>x.id==='v12');assert.equal(scoreVenue(v).needsRecheck,true);assert.ok(scoreVenue(v).score<40);});
test('must-have filter only returns step-free',()=>{assert.ok(filterVenues(SEED,{must:['stepFree','accessibleToilet']}).every(v=>v.features.stepFree&&v.features.accessibleToilet));});
test('search matches area',()=>{assert.ok(filterVenues(SEED,{q:'harbour'}).length===1);});
test('trip readiness is weakest-link with blockers',()=>{const r=tripReadiness([SEED[0],SEED[1]]);assert.equal(r.ready,false);assert.ok(r.blockers.some(b=>b.includes('step-free')));assert.equal(r.score,Math.min(scoreVenue(SEED[0]).score,scoreVenue(SEED[1]).score));});
test('empty trip not ready; audit validation',()=>{assert.equal(tripReadiness([]).ready,false);assert.ok(validateAudit({name:'',area:'',type:''}).length>=2);assert.equal(validateAudit({name:'Cafe',area:'Central',type:'Cafe'}).length,0);});
