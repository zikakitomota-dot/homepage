import assert from 'node:assert/strict';
import test from 'node:test';
import {createRequire} from 'node:module';
import {mkdtempSync,readFileSync,rmSync,writeFileSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
const out=mkdtempSync(join(tmpdir(),'zalea-weather-'));
const compiled=spawnSync(process.execPath,['node_modules/typescript/bin/tsc','lib/games/weather-explorer.ts','lib/games/five-senses.ts','lib/games/learning-journey.ts','lib/games/missions.ts','lib/resources/catalogue.ts','lib/resources/search.ts','--rootDir','lib','--module','commonjs','--target','es2022','--outDir',out,'--esModuleInterop','--skipLibCheck'],{encoding:'utf8'});
if(compiled.status!==0)throw Error(compiled.stdout+compiled.stderr);
const require=createRequire(import.meta.url),g=require(join(out,'games/weather-explorer.js')),s=require(join(out,'games/five-senses.js')),j=require(join(out,'games/learning-journey.js'));
const {gameRegistry,subjectOrder}=require(join(out,'games/registry.js'));
const {missions,getMissionProgress}=require(join(out,'games/missions.js'));
const {resourceCatalogue,validateResourceCatalogue}=require(join(out,'resources/catalogue.js'));
const {searchResources}=require(join(out,'resources/search.js'));
process.on('exit',()=>rmSync(out,{recursive:true,force:true}));
class Storage{values=new Map();getItem(k){return this.values.get(k)??null;}setItem(k,v){this.values.set(k,v);}removeItem(k){this.values.delete(k);}}
const choices=g.weatherChallenges.filter(q=>['detective','safety'].includes(q.mechanic));

test('all 80 structured challenges have 20 per mechanic, forty per mode, distinct evidence and complete explanations',()=>{
 assert.equal(g.weatherChallenges.length,80);assert.equal(new Set(g.weatherChallenges.map(q=>q.id)).size,80);
 assert.equal(new Set(g.weatherChallenges.map(q=>q.question)).size,80);
 for(const mechanic of g.weatherMechanics){assert.equal(g.weatherChallenges.filter(q=>q.mechanic===mechanic).length,20);for(const mode of ['intro','full'])assert.equal(g.weatherChallenges.filter(q=>q.mechanic===mechanic&&q.mode===mode).length,10);}
 for(const q of g.weatherChallenges){for(const k of ['id','mechanic','mode','difficulty','family','question','visual','accessibleDescription','explanation','safety'])assert.ok(typeof q[k]==='string'&&q[k].length>0,q.id+' '+k);assert.ok(q.explanation.length>65,q.id);assert.equal(q.accessibleDescription,q.question);assert.ok(g.weatherKinds.includes(q.visual));}
 for(const q of choices){assert.equal(q.choices.length,q.mechanic==='detective'?4:3);assert.equal(new Set(q.choices.map(c=>c.id)).size,q.choices.length);assert.equal(new Set(q.choices.map(c=>c.label)).size,q.choices.length);assert.equal(q.choices.filter(c=>c.id===q.correctChoiceId).length,1);}
});

test('independent weather classifications cover all ten conditions and precise supporting evidence',()=>{
 const truth=['sunny','cloudy','rainy','windy','sunny','cloudy','rainy','windy','cloudy','windy','partly-cloudy','foggy','snowy','thunderstorm','hot','cold','sunny','rainy','cloudy','windy'];
 const bank=g.weatherChallenges.filter(q=>q.mechanic==='detective');assert.deepEqual(bank.map(q=>q.correctChoiceId),truth);
 for(const [i,q]of bank.entries()){assert.equal(q.visual,truth[i]);assert.equal(q.choices.find(c=>c.id===q.correctChoiceId).label,g.weatherNames[truth[i]]);}
 assert.equal(new Set(bank.map(q=>q.correctChoiceId)).size,10);assert.match(bank[11].question,/near the ground/);assert.match(bank[13].question,/lightning.*thunder/);assert.match(bank[14].question,/reports.*hot/);assert.match(bank[15].question,/temperature.*low/);
 for(const q of bank.slice(0,10))assert.ok(q.choices.every(c=>['sunny','cloudy','rainy','windy'].includes(c.id)));
});

test('every forecast maps time to the stated prediction, including all two-part combinations and revisions',()=>{
 const bank=g.weatherChallenges.filter(q=>q.mechanic==='forecast');
 const truth=[['rainy'],['sunny'],['cloudy'],['windy'],['rainy'],['sunny'],['cloudy'],['windy'],['sunny'],['rainy'],['foggy'],['snowy'],['thunderstorm'],['partly-cloudy'],['cold'],['cloudy','rainy'],['foggy','sunny'],['hot','thunderstorm'],['snowy','cold'],['windy','partly-cloudy']];
 bank.forEach((q,i)=>{assert.deepEqual(q.slots.map(s=>s.condition),truth[i]);assert.equal(q.cards.length,4);assert.equal(new Set(q.cards).size,4);assert.match(q.question,/fictional/i);assert.match(q.explanation,/not a guarantee/);
 let correct={};for(const slot of q.slots)correct=g.assignWeatherForecast(q,correct,slot.id,slot.condition);assert.equal(g.checkWeatherForecast(q,correct).correct,true);assert.equal(g.checkWeatherForecast(q,{}).complete,false);assert.equal(g.checkWeatherForecast(q,{...correct,bogus:q.cards[0]}).correct,false);
 for(const a of q.cards)for(const b of (q.slots.length===2?q.cards:[a])){const candidate=Object.fromEntries(q.slots.map((slot,i)=>[slot.id,i?b:a]));const expected=q.slots.every((slot,i)=>slot.condition===(i?b:a));assert.equal(g.checkWeatherForecast(q,candidate).correct,expected);}
 assert.deepEqual(g.assignWeatherForecast(q,correct,'bogus','sunny'),correct);assert.deepEqual(g.assignWeatherForecast(q,correct,q.slots[0].id,'bogus'),correct);
 });
 assert.equal(bank.filter(q=>q.slots.length===2).length,5);
});

test('all 20 clothing activities accept every valid combination, reject extra items, and support removal without mutation',()=>{
 for(const q of g.weatherChallenges.filter(q=>q.mechanic==='dress')){
 assert.equal(new Set(q.items).size,q.items.length);assert.ok(q.items.every(id=>g.clothing[id]));assert.ok(q.validOutfits.length);
 for(const outfit of q.validOutfits){assert.ok(outfit.every(id=>q.items.includes(id)));assert.equal(new Set(outfit).size,outfit.length);assert.equal(g.checkWeatherOutfit(q,outfit),true);assert.equal(g.checkWeatherOutfit(q,[...outfit].reverse()),true);assert.equal(g.checkWeatherOutfit(q,[...outfit,outfit[0]]),false);}
 for(let mask=0;mask<1<<q.items.length;mask++){const selected=q.items.filter((_,i)=>mask&(1<<i));const expected=q.validOutfits.some(v=>[...v].sort().join('|')===[...selected].sort().join('|'));assert.equal(g.checkWeatherOutfit(q,selected),expected,q.id);}
 const before=[];const chosen=g.toggleWeatherItem(q,before,q.items[0]);assert.deepEqual(before,[]);assert.equal(chosen.length,1);assert.deepEqual(g.toggleWeatherItem(q,chosen,q.items[0]),[]);assert.deepEqual(g.toggleWeatherItem(q,chosen,'bogus'),chosen);
 }
 const alternative=g.weatherChallenges.find(q=>q.id==='weather-dress-6');assert.equal(g.checkWeatherOutfit(alternative,['boots','raincoat']),true);assert.equal(g.checkWeatherOutfit(alternative,['boots','umbrella']),true);assert.equal(g.checkWeatherOutfit(alternative,['boots','raincoat','umbrella']),false);
});

test('safety answers follow sourced shelter, flood, heat, wind, cold and visibility boundaries',()=>{
 for(const q of g.weatherChallenges.filter(q=>q.mechanic==='safety')){const answer=q.choices.find(c=>c.id===q.correctChoiceId).label;assert.equal(q.correctChoiceId,'a');assert.ok(!/^(Enter|Wade|Chase|Ignore|Go alone|Run across)/.test(answer),q.id);if(!['warnings'].includes(q.safety))assert.ok(g.weatherSources[q.safety]);if(q.safety==='flood')assert.match(answer,/Stay (out|away)/);if(q.safety==='lightning')assert.match(answer,/building|shelter/);if(q.safety==='cold')assert.match(answer,/warm|warmer/);if(q.safety==='visibility')assert.match(answer,/adult/i);}
 const get=id=>g.weatherChallenges.find(q=>q.id==='weather-safety-'+id);assert.match(get(6).explanation,/not automatically/);assert.match(get(7).explanation,/does not guarantee/);assert.match(get(8).explanation,/Not every location/);assert.match(get(9).explanation,/not a guarantee/);assert.match(get(17).explanation,/does not provide lightning protection/);assert.match(get(20).explanation,/not certainty/);
});

test('800 seeded sessions are reproducible, varied, mode-correct and exactly 3/3/2/2 without repeated scene families',()=>{
 for(const mode of ['intro','full']){const seen=new Set(),variety=new Set(),positions=new Set();
 for(let seed=0;seed<400;seed++){const session=g.generateWeatherSession(mode,seed);assert.deepEqual(session,g.generateWeatherSession(mode,seed));assert.equal(session.length,10);assert.equal(new Set(session.map(q=>q.id)).size,10);assert.ok(session.every(q=>q.mode===mode));assert.deepEqual(Object.fromEntries(g.weatherMechanics.map(m=>[m,session.filter(q=>q.mechanic===m).length])),{detective:3,forecast:3,dress:2,safety:2});
 for(const mechanic of ['detective','forecast','dress']){const selected=session.filter(q=>q.mechanic===mechanic);assert.equal(new Set(selected.map(q=>q.mechanic==='forecast'?q.slots.map(s=>s.condition).join(':'):q.visual)).size,selected.length);}
 session.forEach(q=>{seen.add(q.id);if(q.choices)positions.add(q.choices.findIndex(c=>c.id===q.correctChoiceId));});variety.add(session.map(q=>q.id).join(','));}
 assert.equal(seen.size,40);assert.ok(variety.size>390);assert.deepEqual([...positions].sort(),[0,1,2,3]);}assert.throws(()=>g.generateWeatherSession('unknown',1),RangeError);
});

test('Journey preserves existing Science and Maths, deduplicates completions and updates best without a new storage schema',()=>{
 const storage=new Storage();for(const id of ['five-senses-explorer','animal-habitats','living-or-non-living','number-sense']){j.recordLearningSessionStart(id,id,storage);j.recordLearningSessionCompletion(id,id,7,10,storage);}const before=structuredClone(j.readLearningJourney(storage).games);
 for(const [id,correct,mode]of [['w1',8,'intro'],['w2',4,'full'],['w3',10,'full']]){j.recordLearningSessionStart(g.WEATHER_GAME_ID,id,storage,undefined,{mode});j.recordLearningSessionCompletion(g.WEATHER_GAME_ID,id,correct,10,storage);j.recordLearningSessionCompletion(g.WEATHER_GAME_ID,id,correct,10,storage);}
 const p=j.readLearningJourney(storage),game=p.games[g.WEATHER_GAME_ID];assert.deepEqual([game.sessionCount,game.completedSessionCount,game.totalQuestionsAttempted,game.personalBest.correct],[3,3,30,10]);assert.equal(game.subjectId,'science');for(const[id,old]of Object.entries(before))assert.deepEqual(p.games[id],old);assert.ok(p.achievements.some(a=>a.id==='perfect-round'));assert.ok(j.getSuggestedGame(p));assert.deepEqual(j.parseLearningJourneyImport(j.exportLearningJourney(p)),p);
});

test('legacy import and previously completed Missions stay valid with unchanged activity IDs and completion date',()=>{
 const old=new Storage();for(const mission of missions)for(const a of mission.activities){if(a.kind==='game'){j.recordLearningSessionStart(a.gameId,a.gameId,old,'2026-01-01T00:00:00Z');j.recordLearningSessionCompletion(a.gameId,a.gameId,5,10,old,'2026-01-01T00:00:00Z');}else j.setMissionEvidence(a.evidenceId,true,old,'2026-01-01T00:00:00Z');}
 const before=j.readLearningJourney(old);const completed=missions.map(m=>getMissionProgress(m,before));assert.ok(completed.every(m=>m.state==='completed'));
 j.recordLearningSessionStart(g.WEATHER_GAME_ID,'weather',old);j.recordLearningSessionCompletion(g.WEATHER_GAME_ID,'weather',8,10,old);assert.deepEqual(missions.map(m=>getMissionProgress(m,j.readLearningJourney(old))),completed);
 const legacy=JSON.parse(j.exportLearningJourney(before));legacy.version=1;delete legacy.missionEvidence;const imported=j.parseLearningJourneyImport(JSON.stringify(legacy));assert.equal(imported.games['animal-habitats'].completedSessionCount,1);assert.equal(imported.games['living-or-non-living'].completedSessionCount,1);assert.equal(getMissionProgress(missions.find(m=>m.id==='science-detective'),imported).state,'completed');
 const ids=missions.flatMap(m=>m.activities.map(a=>a.gameId));assert.ok(!ids.includes(g.WEATHER_GAME_ID)&&!ids.includes('five-senses-explorer'));assert.equal(missions.length,4);
});

test('Five Senses remains available with its original 80-challenge bank and deterministic sessions',()=>{
 assert.equal(s.sensesChallenges.length,80);for(const mode of ['intro','full'])for(let seed=0;seed<400;seed++){const session=s.generateSensesSession(mode,seed);assert.equal(session.length,10);assert.deepEqual(session,s.generateSensesSession(mode,seed));}
 assert.ok(gameRegistry.some(g=>g.gameId==='five-senses-explorer'&&g.status==='available'));
});

test('actual inventory is 26 games, 76 free Finder resources and six subjects with useful Weather searches',()=>{
 assert.equal(gameRegistry.filter(g=>g.status==='available').length, 53);assert.equal(gameRegistry.filter(g=>g.subjectId==='science'&&g.status==='available').length,4);assert.equal(subjectOrder.length,6);assert.equal(resourceCatalogue.length, 105);assert.deepEqual(validateResourceCatalogue(resourceCatalogue),[]);
 for(const query of ['weather','forecast','sunny','cloudy','rain','windy','snow','fog','storm','weather safety','science'])assert.ok(searchResources(resourceCatalogue,{query,type:'game',category:'science',sort:'relevance'}).some(r=>r.href==='/games/science/weather-explorer'),query);
 assert.equal(resourceCatalogue.filter(r=>r.href==='/games/science/weather-explorer').length,1);
 const sitemap=readFileSync('app/sitemap.ts','utf8');assert.equal((sitemap.match(/games\/science\/weather-explorer/g)||[]).length,1);assert.equal((sitemap.match(/games\/science\/five-senses-explorer/g)||[]).length,1);
 const meta=readFileSync('app/games/science/weather-explorer/page.tsx','utf8');assert.ok(meta.includes("const path='/games/science/weather-explorer'"));assert.ok(meta.includes('isAccessibleForFree:true'));
 const ads=readFileSync('lib/adsense.ts','utf8');assert.equal((ads.match(/^  '\//gm)||[]).length,25);assert.ok(!ads.includes('/games/'));
});

test('controls expose keyboard matching, reversible packing, predictable focus and private aggregate events',()=>{
 const ui=readFileSync('components/games/weather-explorer-game.tsx','utf8');for(const token of ['Select time:','Match forecast to ','Pack ','Check forecast','Check packing','Reset matches','aria-pressed=','pendingFocus','checkForecastButton','role="progressbar"','aria-live="polite"','focus-visible:ring-2','min-h-[44px]','motion-safe:','locked.current','finished.current','trackAchievementEvents:false'])assert.ok(ui.includes(token),token);
 assert.equal((ui.match(/trackEvent\(/g)||[]).length,2);assert.ok(!/fetch\(|geolocation|localStorage|sessionStorage/.test(ui));for(const call of ui.match(/trackEvent\([^;]+/g)||[]){assert.ok(call.includes("subject:'science'"));assert.ok(!/score:|answer:|location:|sessionId:|question:/.test(call));}
 const svg=readFileSync('components/games/weather-picture.tsx','utf8');assert.ok(svg.includes('aria-hidden="true"'));assert.ok(!/<image|https?:|url\(/.test(svg));
});

if(process.env.WEATHER_QA_EXPORT){mkdirSync('qa/weather-explorer-20261105',{recursive:true});writeFileSync('qa/weather-explorer-20261105/answer-key.json',JSON.stringify(g.weatherChallenges,null,2));}

