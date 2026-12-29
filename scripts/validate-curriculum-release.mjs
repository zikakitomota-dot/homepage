import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const approval=JSON.parse(await fs.readFile('lib/learning/audio-approval.json','utf8'));
assert.equal(approval.approvedAudio.length,73);assert.ok(approval.reviewer&&approval.reviewedAt&&approval.declaration);
const keys=new Set();
for(const[game,file]of [['detektif-bunyi','lib/learning/sounds.json'],['dengar-sebut-pilih','lib/learning/dengar-sebut-pilih-audio.json']]){
 const clips=JSON.parse(await fs.readFile(file,'utf8'));
 for(const clip of clips){const key=game+':'+clip.id;assert.ok(!keys.has(key));keys.add(key);assert.equal(clip.approval,'approved',key);assert.equal(clip.reviewer,approval.reviewer,key);assert.equal(clip.reviewedAt,approval.reviewedAt,key);const record=approval.approvedAudio.find(r=>r.game===game&&r.id===clip.id);assert.ok(record,key);assert.equal(record.path,clip.path,key);assert.equal(crypto.createHash('sha256').update(await fs.readFile('public'+clip.path)).digest('hex'),record.sha256,key+' changed since owner approval');}
}assert.equal(keys.size,73);console.log('Curriculum release gate: 73 owner-approved recordings; all hashes match the reviewed files.');
// Each Wobbly Hotel room (Bahasa Inggeris) and each Tahun 2 language world keeps its approval in its own list; every clip must be approved as it is now.
for(const [room,file] of [['Room Service','room-service'],['Front Desk','front-desk'],['Breakfast Room','breakfast-room'],['Post Room','post-room'],['Music Room','music-room'],['Lost and Found','lost-and-found'],['Tahun 2 Perpustakaan Ajaib','tahun-2-bm'],['Tahun 2 Big Top','tahun-2-bi']]){
const service=JSON.parse(await fs.readFile(`lib/learning/${file}-audio.json`,'utf8'));
assert.ok(service.reviewer&&service.reviewedAt,room+' clips have not been approved by the owner yet');
for(const clip of service.clips){assert.equal(clip.approval,'approved',clip.id);assert.equal(crypto.createHash('sha256').update(await fs.readFile('public'+clip.path)).digest('hex'),clip.sha256,clip.id+' changed since owner approval');}
console.log(`${room}: ${service.clips.length} owner-approved clips; all hashes match.`);
}
// Word Bakery (general English games) keeps its approval the same way.
const bakery=JSON.parse(await fs.readFile('lib/games/word-bakery-audio.json','utf8'));
assert.ok(bakery.reviewer&&bakery.reviewedAt&&bakery.clips.length,'Word Bakery clips have not been approved by the owner yet');
for(const clip of bakery.clips){assert.equal(clip.approval,'approved',clip.id);assert.equal(crypto.createHash('sha256').update(await fs.readFile('public'+clip.path)).digest('hex'),clip.sha256,clip.id+' changed since owner approval');}
console.log(`Word Bakery: ${bakery.clips.length} owner-approved clips; all hashes match.`);
