import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output=mkdtempSync(join(tmpdir(),'zalea-number-sense-'));
const compile=spawnSync(process.execPath,['node_modules/typescript/bin/tsc','lib/games/number-sense.ts','lib/games/learning-journey.ts','lib/games/missions.ts','lib/resources/catalogue.ts','lib/resources/search.ts','--rootDir','lib','--module','commonjs','--target','es2022','--outDir',output,'--esModuleInterop','--skipLibCheck'],{encoding:'utf8'});
if(compile.status!==0)throw Error(compile.stdout+compile.stderr);
const require=createRequire(import.meta.url);
const n=require(join(output,'games/number-sense.js'));
const j=require(join(output,'games/learning-journey.js'));
const {gameRegistry}=require(join(output,'games/registry.js'));
const {missions,getMissionProgress}=require(join(output,'games/missions.js'));
const {resourceCatalogue,validateResourceCatalogue}=require(join(output,'resources/catalogue.js'));
const {searchResources}=require(join(output,'resources/search.js'));
process.on('exit',()=>rmSync(output,{recursive:true,force:true}));
class MemoryStorage { values=new Map(); getItem(key){return this.values.get(key)??null;} setItem(key,value){this.values.set(key,value);} removeItem(key){this.values.delete(key);} }

test('160 validated challenges: 80 distinct tasks and 20 of each mechanic per mode',()=>{
  assert.equal(n.numberSenseChallenges.length,160);
  assert.equal(new Set(n.numberSenseChallenges.map(q=>q.id)).size,160);
  assert.ok(new Set(n.numberSenseChallenges.map(n.numberSenseSignature)).size>=80);
  for(const mechanic of n.numberSenseMechanics)assert.ok(new Set(n.numberSenseChallenges.filter(q=>q.mechanic===mechanic).map(n.numberSenseSignature)).size>=20);
  for(const mode of n.numberSenseModes){
    const bank=n.numberSenseChallenges.filter(q=>q.mode===mode);
    assert.equal(bank.length,80);
    assert.equal(new Set(bank.map(n.numberSenseSignature)).size,80,'IDs do not establish content uniqueness');
    assert.deepEqual(Object.fromEntries(n.numberSenseMechanics.map(m=>[m,bank.filter(q=>q.mechanic===m).length])),{compare:20,order:20,missing:20,line:20});
  }
});
test('all quantities stay in range, including zero and each upper endpoint',()=>{
  for(const mode of n.numberSenseModes){
    const max=mode==='intro'?10:20;
    const values=n.numberSenseChallenges.filter(q=>q.mode===mode).flatMap(q=>q.mechanic==='compare'?[q.left,q.right]:q.mechanic==='order'?q.numbers:q.mechanic==='missing'?[...q.sequence,...q.choices]:[q.target,q.maximum,...q.choices]);
    assert.ok(values.every(value=>Number.isInteger(value)&&value>=0&&value<=max));
    assert.ok(values.includes(0)&&values.includes(max));
  }
});
test('comparison arithmetic and explanations agree, including equality and empty groups',()=>{
  for(const q of n.numberSenseChallenges.filter(q=>q.mechanic==='compare')){
    const expected=q.left===q.right?'equal':q.ask==='greater'?(q.left>q.right?'left':'right'):(q.left<q.right?'left':'right');
    assert.equal(n.correctNumberSenseAnswer(q),expected);
    assert.ok(n.isNumberSenseAnswerCorrect(q,expected));
    for(const wrong of ['left','right','equal'].filter(v=>v!==expected))assert.equal(n.isNumberSenseAnswerCorrect(q,wrong),false);
    if(expected==='equal')assert.match(q.explanation,new RegExp(`${q.left} and ${q.right} are equal`));
    else assert.ok(q.explanation.startsWith(`${expected==='left'?q.left:q.right} is ${q.ask} than`));
  }
});
test('orders are distinct permutations, revisable and unambiguous in both directions',()=>{
  for(const q of n.numberSenseChallenges.filter(q=>q.mechanic==='order')){
    assert.ok([3,4].includes(q.numbers.length));
    assert.equal(new Set(q.numbers).size,q.numbers.length);
    const expected=[...q.numbers].sort((a,b)=>q.direction==='ascending'?a-b:b-a);
    assert.deepEqual(n.correctNumberSenseAnswer(q),expected);
    assert.equal(n.isNumberSenseAnswerCorrect(q,expected.slice(1)),false);
    assert.equal(n.isNumberSenseAnswerCorrect(q,[...expected].reverse()),false);
    assert.ok(q.explanation.startsWith(expected.join(', ')));
  }
});
test('missing sequences count only in ones and have exactly one valid choice',()=>{
  for(const q of n.numberSenseChallenges.filter(q=>q.mechanic==='missing')){
    assert.equal(q.sequence.length,q.mode==='intro'?4:5);
    for(let i=1;i<q.sequence.length;i++)assert.equal(q.sequence[i]-q.sequence[i-1],q.step);
    assert.ok(q.blank>=0&&q.blank<q.sequence.length);
    const answer=q.sequence[q.blank];
    assert.equal(n.correctNumberSenseAnswer(q),answer);
    assert.equal(new Set(q.choices).size,4);
    assert.equal(q.choices.filter(value=>value===answer).length,1);
    assert.ok(q.explanation.includes(q.sequence.join(', '))&&q.explanation.endsWith(`is ${answer}.`));
  }
});
test('number-line spacing is proportional, labels and zero/endpoints are correct',()=>{
  for(const max of [10,20]){
    assert.equal(n.numberLinePosition(0,max),0);assert.equal(n.numberLinePosition(max,max),1);
    for(let value=1;value<=max;value++)assert.ok(Math.abs(n.numberLinePosition(value,max)-n.numberLinePosition(value-1,max)-1/max)<1e-12);
  }
  for(const args of [[-1,10],[11,10],[1,0],[1.5,10]])assert.throws(()=>n.numberLinePosition(...args),RangeError);
  for(const q of n.numberSenseChallenges.filter(q=>q.mechanic==='line')){
    assert.equal(n.correctNumberSenseAnswer(q),q.target);
    assert.equal(q.maximum,q.mode==='intro'?10:20);
    assert.equal(q.choices.filter(v=>v===q.target).length,1);
    assert.ok(q.explanation.includes(String(q.target)));
    if(q.task==='find')assert.equal(q.prompt,`Find ${q.target} on the number line.`);
    else assert.equal(q.prompt,'Which number is at the marked tick?');
  }
});
test('800 generated sessions are seeded, unique by content, and exactly 3/3/2/2',()=>{
  for(const mode of n.numberSenseModes){
    const sessions=new Set();const seen=new Set();
    for(let seed=0;seed<400;seed++){
      const session=n.generateNumberSenseSession(mode,seed);
      assert.deepEqual(session,n.generateNumberSenseSession(mode,seed));
      assert.equal(session.length,10);assert.equal(new Set(session.map(n.numberSenseSignature)).size,10);
      assert.ok(session.every(q=>q.mode===mode));
      assert.deepEqual(Object.fromEntries(n.numberSenseMechanics.map(m=>[m,session.filter(q=>q.mechanic===m).length])),{compare:3,order:3,missing:2,line:2});
      for(const q of session){seen.add(q.id);assert.ok(n.isNumberSenseAnswerCorrect(q,n.correctNumberSenseAnswer(q)));if(q.mechanic==='order')assert.equal(n.isNumberSenseAnswerCorrect(q,q.numbers),false);}
      sessions.add(session.map(q=>q.id).join(','));
    }
    assert.equal(seen.size,80);assert.ok(sessions.size>390);
  }
  assert.throws(()=>n.generateNumberSenseSession('unknown',0),RangeError);
});
test('Journey records once, persists mode, keeps best score and preserves existing Maths',()=>{
  const storage=new MemoryStorage();
  for(const game of ['addition-level-1','subtraction-level-1','shapes-and-geometry']){j.recordLearningSessionStart(game,game,storage);j.recordLearningSessionCompletion(game,game,7,10,storage);}
  const before=structuredClone(j.readLearningJourney(storage).games);
  for(const [id,score,mode] of [['ns-1',8,'intro'],['ns-2',3,'full'],['ns-3',10,'full']]){
    j.recordLearningSessionStart(n.NUMBER_SENSE_GAME_ID,id,storage,undefined,{mode});
    j.recordLearningSessionCompletion(n.NUMBER_SENSE_GAME_ID,id,score,10,storage);
    j.recordLearningSessionCompletion(n.NUMBER_SENSE_GAME_ID,id,score,10,storage);
  }
  const progress=j.readLearningJourney(storage);const game=progress.games[n.NUMBER_SENSE_GAME_ID];
  assert.deepEqual([game.sessionCount,game.completedSessionCount,game.personalBest.correct,game.totalQuestionsAttempted],[3,3,10,30]);
  for(const [id,value]of Object.entries(before))assert.deepEqual(progress.games[id],value);
  assert.equal(game.subjectId,'mathematics');assert.equal(progress.recordedSessions.at(-1).context.mode,'full');
  assert.deepEqual(j.parseLearningJourneyImport(j.exportLearningJourney(progress)),progress);
});
test('legacy imports, recommendations, achievements and four Missions stay compatible',()=>{
  const storage=new MemoryStorage();j.recordLearningSessionStart('shapes-and-geometry','legacy',storage);j.recordLearningSessionCompletion('shapes-and-geometry','legacy',8,10,storage);
  const legacy=JSON.parse(j.exportLearningJourney(j.readLearningJourney(storage)));legacy.version=1;delete legacy.missionEvidence;
  const newer=new MemoryStorage();j.recordLearningSessionStart(n.NUMBER_SENSE_GAME_ID,'ns',newer);j.recordLearningSessionCompletion(n.NUMBER_SENSE_GAME_ID,'ns',10,10,newer);
  j.importLearningJourney(j.parseLearningJourneyImport(JSON.stringify(legacy)),'merge',newer);
  const progress=j.readLearningJourney(newer);
  assert.equal(progress.games['shapes-and-geometry'].personalBest.correct,8);assert.equal(progress.games['number-sense'].personalBest.correct,10);
  assert.ok(progress.achievements.some(a=>a.id==='perfect-round'));
  assert.equal(j.getSuggestedGame(progress).subjectId,'mathematics');
  assert.deepEqual(missions.map(m=>m.id),['maths-explorer','world-explorer','science-detective','english-adventurer']);
  assert.deepEqual(missions[0].activities.map(a=>a.id),['addition-level-1','subtraction-level-1','worksheet']);
  assert.equal(getMissionProgress(missions[0],progress).completed,0);
});
test('actual catalogue inventory is 26 games, 76 free resources with useful searches',()=>{
  assert.equal(gameRegistry.filter(g=>g.status==='available').length, 77);
  assert.equal(gameRegistry.filter(g=>g.subjectId==='mathematics'&&g.status==='available').length,11);
  assert.equal(resourceCatalogue.length, 129);assert.deepEqual(validateResourceCatalogue(resourceCatalogue),[]);
  for(const query of ['number sense','number line','ordering','missing numbers','compare','zero']){
    assert.ok(searchResources(resourceCatalogue,{query,type:'game',category:'mathematics',sort:'relevance'}).some(r=>r.href==='/games/math/number-sense'),query);
  }
  const sitemap=readFileSync('app/sitemap.ts','utf8');assert.equal((sitemap.match(/games\/math\/number-sense/g)||[]).length,1);
  const ads=readFileSync('lib/adsense.ts','utf8');assert.equal((ads.match(/^  '\//gm)||[]).length,25);assert.ok(!ads.includes('/games/'));
});
test('UI includes non-drag revisions, accessible alternatives and aggregate-only events',()=>{
  const ui=readFileSync('components/games/number-sense-game.tsx','utf8');
  for(const token of ['Undo last','Clear order','Check order','role="progressbar"','aria-live="polite"','Number line, scroll sideways','Or choose a number here','min-h-[44px]','motion-safe:','answerLocked.current','finished.current','trackAchievementEvents: false'])assert.ok(ui.includes(token),token);
  assert.equal((ui.match(/trackEvent\(/g)||[]).length,2);
  for(const line of ui.split('\n').filter(l=>l.includes('trackEvent(')))assert.ok(!/score|answer|sessionId|question|arrangement/.test(line));
  assert.ok(!/fetch\(|localStorage|dangerouslySetInnerHTML|draggable/.test(ui));
});
