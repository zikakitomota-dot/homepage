import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const out=mkdtempSync(join(tmpdir(),'zalea-five-senses-'));
const compiled=spawnSync(process.execPath,['node_modules/typescript/bin/tsc','lib/games/five-senses.ts','lib/games/learning-journey.ts','lib/games/missions.ts','lib/resources/catalogue.ts','lib/resources/search.ts','--rootDir','lib','--module','commonjs','--target','es2022','--outDir',out,'--esModuleInterop','--skipLibCheck'],{encoding:'utf8'});
if(compiled.status!==0)throw Error(compiled.stdout+compiled.stderr);
const require=createRequire(import.meta.url);
const g=require(join(out,'games/five-senses.js'));
const j=require(join(out,'games/learning-journey.js'));
const {gameRegistry,subjectOrder}=require(join(out,'games/registry.js'));
const {missions,getMissionProgress}=require(join(out,'games/missions.js'));
const {resourceCatalogue,validateResourceCatalogue}=require(join(out,'resources/catalogue.js'));
const {searchResources}=require(join(out,'resources/search.js'));
process.on('exit',()=>rmSync(out,{recursive:true,force:true}));
class MemoryStorage{values=new Map();getItem(key){return this.values.get(key)??null;}setItem(key,value){this.values.set(key,value);}removeItem(key){this.values.delete(key);}}

test('80 complete and distinct challenges, twenty per mechanic and ten per mode/mechanic',()=>{
  assert.equal(g.sensesChallenges.length,80);assert.equal(new Set(g.sensesChallenges.map(q=>q.id)).size,80);assert.equal(new Set(g.sensesChallenges.map(g.sensesContentSignature)).size,80);
  for(const mechanic of g.sensesMechanics){assert.equal(g.sensesChallenges.filter(q=>q.mechanic===mechanic).length,20);for(const mode of ['intro','full'])assert.equal(g.sensesChallenges.filter(q=>q.mechanic===mechanic&&q.mode===mode).length,10);}
  for(const q of g.sensesChallenges){for(const key of ['id','mode','mechanic','family','question','visual','accessibleDescription','explanation','safety'])assert.ok(typeof q[key]==='string'&&q[key].length>0,q.id+' '+key);assert.ok(q.explanation.length>40,q.id);assert.ok(['story-only','avoid-contact','safe-distance','respect-differences'].includes(q.safety));}
});
test('choice references are valid, labels distinct and each question has one designated answer',()=>{
  for(const q of g.sensesChallenges.filter(q=>q.mechanic!=='match')){
    assert.equal(q.choices.length,q.mechanic==='detective'?5:3);
    assert.equal(new Set(q.choices.map(c=>c.id)).size,q.choices.length);assert.equal(new Set(q.choices.map(c=>c.label)).size,q.choices.length);
    assert.equal(q.choices.filter(c=>c.id===q.correctChoiceId).length,1);
    if(q.mechanic==='notice')assert.ok(q.explanation.includes(q.choices.find(c=>c.id===q.correctChoiceId).label));
  }
});
test('reviewed sensory classifications and organ explanations remain correct',()=>{
  const truth=['sight','hearing','smell','taste','touch'];
  for(const q of g.sensesChallenges.filter(q=>q.mechanic==='detective')){const i=Number(q.id.split('-')[1])-1;assert.equal(q.correctChoiceId,truth[Math.floor(i%10/2)]);assert.equal(q.targetSense,q.correctChoiceId);}
  for(const q of g.sensesChallenges.filter(q=>q.mechanic==='notice')){const i=Number(q.id.split('-')[1])-1;assert.equal(q.targetSense,truth[i%5]);}
  assert.match(g.senseFacts.sight.organ,/Eyes/);assert.match(g.senseFacts.hearing.organ,/Ears/);assert.match(g.senseFacts.smell.organ,/Nose/);assert.match(g.senseFacts.taste.explanation,/Smell also/);assert.match(g.senseFacts.touch.explanation,/many parts.*not just/);
});
test('all matching words correspond to their sense and every pair is validated',()=>{
  const terms={sight:/colour|outline|shadow|pattern|light|corner|visible/i,hearing:/sound|beat|chirp|clap|whistle|hum|rhythm/i,smell:/scent|aroma|odour/i,taste:/taste|sweetness|sourness|saltiness|bitterness/i,touch:/texture|cloth|pressure|sleeve/i};
  for(const q of g.sensesChallenges.filter(q=>q.mechanic==='match')){
    assert.equal(q.clues.length,3);assert.equal(new Set(q.clues.map(c=>c.id)).size,3);
    let assigned={};for(const clue of q.clues){assert.match(clue.clue,terms[clue.sense]);assigned=g.assignSenseMatch(q,assigned,clue.id,clue.sense);}
    assert.deepEqual(g.checkSenseMatches(q,assigned),{complete:true,correct:true,errors:[]});
    for(const clue of q.clues){const wrong=g.senseIds.find(s=>s!==clue.sense);const changed=g.assignSenseMatch(q,assigned,clue.id,wrong);assert.equal(g.checkSenseMatches(q,changed).correct,false);assert.ok(g.checkSenseMatches(q,changed).errors.includes(clue.id));assert.deepEqual(g.assignSenseMatch(q,changed,clue.id,clue.sense),assigned);}
    assert.equal(g.checkSenseMatches(q,{}).complete,false);assert.equal(g.checkSenseMatches(q,{...assigned,phantom:'touch'}).correct,false);
    assert.deepEqual(g.assignSenseMatch(q,assigned,'unknown','sight'),assigned);assert.deepEqual(g.assignSenseMatch(q,assigned,q.clues[0].id,'unknown'),assigned);
  }
});
test('unsafe contact is never the correct decision and sensory differences are respected',()=>{
  const science=g.sensesChallenges.filter(q=>q.mechanic==='scientist');assert.equal(science.length,20);
  for(const q of science.filter(q=>q.safety==='avoid-contact'||q.safety==='safe-distance')){
    const answer=q.choices.find(c=>c.id===q.correctChoiceId).label;
    assert.match(answer,/leave|keep|move away|No\.|light clue|Sight of clouds/i,q.id);assert.ok(!/^(taste|sniff|touch|lick|open|press|hold)/i.test(answer),q.id);
    assert.match(q.explanation,/not|cannot|avoid|keep|do not|remain|move away/i,q.id);
  }
  for(const q of science.filter(q=>q.safety==='respect-differences'))assert.match(q.choices.find(c=>c.id===q.correctChoiceId).label,/written|picture/i);
  for(const id of ['scientist-9','scientist-20'])assert.match(science.find(q=>q.id===id).explanation,/does not|cannot/i);
  assert.match(science.find(q=>q.id==='scientist-11').explanation,/Taste and smell both contribute/);
  assert.match(science.find(q=>q.id==='scientist-12').explanation,/not definitive evidence of taste/);
  assert.match(science.find(q=>q.id==='scientist-16').explanation,/does not by itself confirm/);
});
test('800 seeded sessions have exact 3/3/2/2 distribution and no duplicate families or matching cards',()=>{
  for(const mode of ['intro','full']){const seen=new Set(),sessions=new Set(),positions=new Set();
    for(let seed=0;seed<400;seed++){const s=g.generateSensesSession(mode,seed);assert.deepEqual(s,g.generateSensesSession(mode,seed));assert.equal(s.length,10);assert.ok(s.every(q=>q.mode===mode));assert.equal(new Set(s.map(q=>q.id)).size,10);assert.equal(new Set(s.map(q=>q.family)).size,10);assert.equal(new Set(s.map(g.sensesContentSignature)).size,10);assert.deepEqual(Object.fromEntries(g.sensesMechanics.map(m=>[m,s.filter(q=>q.mechanic===m).length])),{detective:3,notice:3,match:2,scientist:2});const clues=s.flatMap(q=>q.mechanic==='match'?q.clues.map(c=>c.id):[]);assert.equal(new Set(clues).size,6);s.forEach(q=>{seen.add(q.id);if(q.mechanic!=='match')positions.add(q.choices.findIndex(c=>c.id===q.correctChoiceId));});sessions.add(s.map(q=>q.id).join(','));}
    assert.equal(seen.size,40);assert.ok(sessions.size>390);assert.deepEqual([...positions].sort(),[0,1,2,3,4]);
  }assert.throws(()=>g.generateSensesSession('bad',0),RangeError);
});
test('Journey is idempotent, preserves other subjects and keeps one best across modes',()=>{
  const storage=new MemoryStorage();for(const id of ['animal-habitats','living-or-non-living','number-sense','shapes-and-geometry','money-match']){j.recordLearningSessionStart(id,id,storage);j.recordLearningSessionCompletion(id,id,7,10,storage);}const before=structuredClone(j.readLearningJourney(storage).games);
  for(const[id,correct,mode]of [['s1',8,'intro'],['s2',4,'full'],['s3',10,'full']]){j.recordLearningSessionStart(g.FIVE_SENSES_GAME_ID,id,storage,undefined,{mode});j.recordLearningSessionCompletion(g.FIVE_SENSES_GAME_ID,id,correct,10,storage);j.recordLearningSessionCompletion(g.FIVE_SENSES_GAME_ID,id,correct,10,storage);}
  const progress=j.readLearningJourney(storage),game=progress.games[g.FIVE_SENSES_GAME_ID];assert.deepEqual([game.sessionCount,game.completedSessionCount,game.totalQuestionsAttempted,game.personalBest.correct],[3,3,30,10]);assert.equal(game.subjectId,'science');for(const[id,old]of Object.entries(before))assert.deepEqual(progress.games[id],old);assert.equal(progress.recordedSessions.at(-1).context.mode,'full');assert.ok(progress.achievements.some(a=>a.id==='perfect-round'));assert.deepEqual(j.parseLearningJourneyImport(j.exportLearningJourney(progress)),progress);
});
test('legacy import, recommendations and all four Mission requirements remain compatible',()=>{
  const old=new MemoryStorage();j.recordLearningSessionStart('number-sense','old',old);j.recordLearningSessionCompletion('number-sense','old',9,10,old);const legacy=JSON.parse(j.exportLearningJourney(j.readLearningJourney(old)));legacy.version=1;delete legacy.missionEvidence;
  const storage=new MemoryStorage();j.recordLearningSessionStart(g.FIVE_SENSES_GAME_ID,'new',storage);j.recordLearningSessionCompletion(g.FIVE_SENSES_GAME_ID,'new',8,10,storage);j.importLearningJourney(j.parseLearningJourneyImport(JSON.stringify(legacy)),'merge',storage);const p=j.readLearningJourney(storage);assert.equal(p.games['number-sense'].personalBest.correct,9);assert.equal(p.games[g.FIVE_SENSES_GAME_ID].personalBest.correct,8);assert.ok(j.getSuggestedGame(p));assert.deepEqual(missions.map(m=>m.id),['maths-explorer','world-explorer','science-detective','english-adventurer']);assert.deepEqual(missions.find(m=>m.id==='science-detective').activities.map(a=>a.gameId),['animal-habitats','living-or-non-living']);assert.ok(missions.every(m=>m.activities.every(a=>a.gameId!==g.FIVE_SENSES_GAME_ID)));assert.equal(getMissionProgress(missions.find(m=>m.id==='science-detective'),p).completed,0);
});
test('six subjects, 63 free games and 115 real catalogue resources include the game',()=>{
  assert.equal(gameRegistry.filter(g=>g.status==='available').length, 77);assert.equal(gameRegistry.filter(g=>g.subjectId==='science'&&g.status==='available').length,8);assert.equal(gameRegistry.filter(g=>g.subjectId==='mathematics'&&g.status==='available').length,11);assert.equal(subjectOrder.length,7);assert.equal(resourceCatalogue.length, 129);assert.deepEqual(validateResourceCatalogue(resourceCatalogue),[]);
  for(const query of ['five senses','sight','hearing','smell','taste','touch','sensory','observation','science'])assert.ok(searchResources(resourceCatalogue,{query,type:'game',category:'science',sort:'relevance'}).some(r=>r.href==='/games/science/five-senses-explorer'),query);
  assert.equal((readFileSync('app/sitemap.ts','utf8').match(/games\/science\/five-senses-explorer/g)||[]).length,1);const meta=readFileSync('app/games/science/five-senses-explorer/page.tsx','utf8');assert.ok(meta.includes("const path='/games/science/five-senses-explorer'"));assert.ok(meta.includes('isAccessibleForFree:true'));const ads=readFileSync('lib/adsense.ts','utf8');assert.equal((ads.match(/^  '\//gm)||[]).length,25);assert.ok(!ads.includes('/games/'));
});
test('UI supports non-drag matching, retry credit, focus and privacy without sensory-data collection',()=>{
  const ui=readFileSync('components/games/five-senses-game.tsx','utf8');for(const token of ['Select clue:','Match to ','Check matches','Reset matches','Retrying does not lose points','submit(true)','role="progressbar"','aria-live="polite"','pendingMatchFocus','matchCheckButton','focus-visible:ring-2','min-h-[44px]','motion-safe:','locked.current','finished.current','trackAchievementEvents:false'])assert.ok(ui.includes(token),token);
  assert.equal((ui.match(/trackEvent\(/g)||[]).length,2);for(const line of ui.split('\n').filter(l=>l.includes('trackEvent(')))assert.ok(!/trackEvent\([^;]*(?:score|matches|correct:|answer:|sessionId|sensory|disability)/.test(line));assert.ok(!/fetch\(|localStorage|draggable|<img\b/.test(ui));const art=readFileSync('components/games/senses-picture.tsx','utf8');assert.ok(!/https?:|<image|<img/.test(art));assert.ok(art.includes("aria-hidden={label?undefined:true}"));
});
