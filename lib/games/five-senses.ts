export const FIVE_SENSES_GAME_ID = 'five-senses-explorer';
export const senseIds = ['sight','hearing','smell','taste','touch'] as const;
export type SenseId = typeof senseIds[number];
export type SensesMode = 'intro' | 'full';
export const sensesModes = {intro:'Intro',full:'Full Level 1'} as const;
export const sensesMechanics = ['detective','notice','match','scientist'] as const;
export type SensesMechanic = typeof sensesMechanics[number];
export const sensesMechanicLabels = {detective:'Sense Detective',notice:'What Do You Notice?',match:'Match the Clues',scientist:'Little Scientist'} as const;
export type SensesVisual = SenseId | 'kite' | 'bell' | 'flower' | 'lemon' | 'drum' | 'rock' | 'fabric' | 'cloud' | 'bottle' | 'tray' | 'bird' | 'rain' | 'book' | 'ball';
export const senseFacts: Record<SenseId,{label:string;organ:string;explanation:string}> = {
  sight:{label:'Sight',organ:'Eyes',explanation:'Our eyes help us notice light, colour, shape and movement.'},
  hearing:{label:'Hearing',organ:'Ears',explanation:'Our ears help us notice sounds, such as ringing, rhythm and voices.'},
  smell:{label:'Smell',organ:'Nose',explanation:'Our nose helps us notice odours. Never sniff an unknown substance closely.'},
  taste:{label:'Taste',organ:'Tongue and mouth',explanation:'Taste buds, including those on the tongue, help us notice tastes. Smell also helps us experience food flavour.'},
  touch:{label:'Touch',organ:'Skin',explanation:'Skin on many parts of the body helps us notice texture, temperature and pressure, not just the skin on our hands.'},
};
export type SafetyClass = 'story-only' | 'avoid-contact' | 'safe-distance' | 'respect-differences';
type Common = {id:string;mode:SensesMode;mechanic:SensesMechanic;family:string;question:string;visual:SensesVisual;accessibleDescription:string;explanation:string;safety:SafetyClass};
export type SenseChoice = {id:string;label:string};
export type SenseChoiceChallenge = Common & {mechanic:'detective'|'notice'|'scientist';choices:SenseChoice[];correctChoiceId:string;targetSense?:SenseId};
export type MatchClue = {id:string;clue:string;sense:SenseId};
export type SenseMatchChallenge = Common & {mechanic:'match';clues:MatchClue[]};
export type SensesChallenge = SenseChoiceChallenge | SenseMatchChallenge;
export type MatchAssignments = Record<string,SenseId>;

// Each row is a supplied observation in a story, never an instruction to try it.
const detectiveRows: readonly [SenseId,SensesVisual,string,string][] = [
  ['sight','kite','The kite in the story is red. Which sense notices this colour?','Colour is a sight clue; the kite may also have other properties.'],
  ['sight','book','The picture shows a round clock. Which sense notices its outline?','Noticing the outline of a clock uses sight.'],
  ['hearing','bell','A child notices a bell ringing. Which sense gives this clue?','Ringing is a sound, so hearing gives this clue.'],
  ['hearing','drum','A drum makes a steady beat in a story. Which sense notices the beat?','A drum beat is a pattern of sound that hearing can notice.'],
  ['smell','flower','A story describes a flower scent drifting through an open window. Which sense notices the scent?','A scent is an odour clue for smell. There is no need to approach or sniff a flower.'],
  ['smell','book','A story character notices the aroma of bread from the kitchen. Which sense gives the aroma clue?','An aroma is a smell clue; it is not proof that food is safe to eat.'],
  ['taste','lemon','In a story, an adult-approved food is described as sour. Which sense notices sourness?','Sour is a taste quality. The story supplies the observation; do not taste anything for this game.'],
  ['taste','lemon','A character describes a familiar food as sweet. Which sense is being described?','Sweet is a taste quality. Different people can experience tastes differently.'],
  ['touch','rock','A story describes a known, safe stone as feeling bumpy. Which sense gives that clue?','Feeling a bumpy texture is a touch observation made through skin.'],
  ['touch','fabric','A character describes a soft cotton sock against their skin. Which sense notices softness?','Softness felt against the skin is a touch clue.'],
  ['sight','kite','A character watches a pinwheel turning. Which sense notices its movement?','Watching movement uses sight. Hearing might provide a different clue if the pinwheel made a sound.'],
  ['sight','cloud','A shadow looks longer in a picture. Which sense provides that observation?','The length of a visible shadow is a sight observation.'],
  ['hearing','bird','A high whistle is described in a story. Which sense notices its pitch?','Pitch describes how high or low a sound is; hearing gives this clue.'],
  ['hearing','drum','A character notices quick footsteps by their tapping rhythm. Which sense provides that rhythm clue?','A tapping rhythm is a pattern of sound noticed through hearing.'],
  ['smell','flower','The story describes a mint aroma already in the room. Which sense notices that odour?','Recognising an aroma uses smell. This is a supplied description, not a sniffing task.'],
  ['smell','book','A character describes a woody scent in a familiar room. Which sense gives that information?','A woody scent is an odour observation. Smell alone does not identify whether a substance is safe.'],
  ['taste','lemon','An adult-approved cracker is described as salty in a story. Which sense notices saltiness?','Salty is a taste quality. Appearance alone cannot tell us how salty food tastes.'],
  ['taste','lemon','A character reports a bitter taste in a familiar, adult-approved food. Which sense notices bitterness?','Bitter is a taste quality. Not all people experience the same food in exactly the same way.'],
  ['touch','fabric','A story character notices a safe, cool cloth against their arm. Which sense gives the temperature clue?','Skin on the arm can notice coolness through touch; touch is not limited to hands.'],
  ['touch','ball','A soft cushion presses gently against a character’s back. Which sense notices the pressure?','Skin on the back can notice pressure through touch.'],
];

const noticeRows: readonly [SenseId,SensesVisual,string,string,string,string][] = [
  ['sight','ball','The clue says a ball has a striped pattern.','It has visible stripes.','It makes a loud sound.','It feels warm.'],
  ['hearing','rain','The clue describes raindrops tapping on a roof.','There is a tapping sound.','The roof is blue.','The rain tastes sweet.'],
  ['smell','flower','The clue says a familiar garden has a floral scent.','A flower-like odour is noticed.','Every flower is yellow.','The path feels rough.'],
  ['taste','lemon','A story character describes a known, adult-approved food as sour.','The reported taste is sour.','The food must be yellow.','It makes a ringing sound.'],
  ['touch','fabric','The clue describes a safe blanket as feeling fluffy.','The reported texture is fluffy.','It has a strong odour.','It has red stripes.'],
  ['sight','book','The clue describes three square shapes on a page.','Three square outlines are visible.','The paper tastes salty.','The page makes music.'],
  ['hearing','bird','The clue says a bird makes a chirping sound.','A chirp is heard.','The bird must be green.','The feathers feel smooth.'],
  ['smell','flower','The clue describes a familiar fruit aroma in a story.','A fruity odour is noticed.','The fruit is definitely safe to eat.','The fruit is making a noise.'],
  ['taste','lemon','An adult-approved meal is described as mildly sweet by a story character.','A sweet taste is reported.','The meal must look pink.','The plate feels cold.'],
  ['touch','rock','The clue describes a safe object as smooth against the skin.','A smooth texture is reported.','A low sound is heard.','A lemon-like scent is noticed.'],
  ['sight','kite','The evidence card says a ribbon moves from side to side.','Movement is seen.','The ribbon has a sweet flavour.','The ribbon must feel warm.'],
  ['hearing','bell','A recording contains a quiet ticking noise.','A quiet sound is recorded.','The clock must be silver.','The surface feels sticky.'],
  ['smell','flower','The evidence says a character notices a familiar vanilla aroma nearby.','An odour is reported.','The source is safe to taste.','The source must have a rough surface.'],
  ['taste','lemon','A character describes a prepared soup as salty.','Saltiness is the reported taste.','The soup must be hot.','The bowl must be red.'],
  ['touch','fabric','A character reports gentle pressure from a sleeve against their wrist.','Pressure against skin is noticed.','A smell is noticed.','The sleeve must be blue.'],
  ['sight','cloud','The evidence card describes a bright reflection in a window.','Light is seen in the reflection.','The window has a sour taste.','The glass feels cold.'],
  ['hearing','drum','The clue describes two short claps followed by a pause.','A sound pattern is heard.','The hands must be wet.','A flower scent is noticed.'],
  ['smell','book','The story supplies the observation: a familiar room has a faint woody odour.','A faint smell is reported.','The room is certainly safe from all hazards.','The furniture must be soft.'],
  ['taste','lemon','In a story, an adult-approved food is described as bitter by one person.','That person reports a bitter taste.','Everyone must describe it the same way.','The food must be dark green.'],
  ['touch','fabric','The supplied observation says a safe cloth feels cool against a cheek.','Coolness is noticed through skin.','A high sound is heard.','A sweet taste is noticed.'],
];

const clueWords: Record<SenseId,readonly string[]> = {
  sight:['A blue colour','A round outline','A moving shadow','A striped pattern','A flashing light','A visible square corner','A leaf’s visible shape','A ribbon’s visible movement'],
  hearing:['A ringing sound','A drum beat','A bird chirp','A quiet clap','A high whistle','A low hum','A tapping rhythm','A rustling sound'],
  smell:['A familiar floral scent','A bread aroma in a story','A familiar fruit odour','A mint aroma in the room','A faint woody scent','A familiar vanilla aroma','A garden scent drifting by','A familiar cinnamon aroma'],
  taste:['A reported sweet taste','A reported sour taste','A reported salty taste','A reported bitter taste','Sweetness described in a story','Sourness described in a story','Saltiness in an adult-approved meal','Bitterness in a familiar food'],
  touch:['A smooth texture on skin','A soft texture on skin','A bumpy texture on skin','A cool cloth against an arm','Gentle pressure against a back','A fluffy texture on skin','A rough texture felt against skin in a story','A sleeve pressing against a wrist'],
};

type ScientistRow = readonly [SensesVisual,string,string,string,string,string,SafetyClass];
const scientistRows: readonly ScientistRow[] = [
  ['bottle','An unlabelled cup holds an unknown liquid. What is the safe choice?','Leave it alone and ask a trusted adult.','Taste a little to identify it.','Sniff it closely to check it.','Unknown liquids must not be tasted, sniffed closely or touched. Ask a trusted adult.','avoid-contact'],
  ['tray','A tray has just come out of an oven. How should a child respond?','Keep away and ask an adult.','Touch it with bare fingers.','Press a cheek against it.','A recently heated tray may burn skin. Keeping away and asking an adult avoids contact.','avoid-contact'],
  ['rock','There is sharp broken glass on the floor. What should a child do?','Keep clear and tell an adult.','Feel its edges with a hand.','Pick it up to see if it is sharp.','Sharp glass can cut. Do not touch it; keep clear and tell an adult.','avoid-contact'],
  ['bottle','A cleaning bottle is open nearby. What is the safest response?','Move away and tell a trusted adult.','Put a nose close to the opening.','Use a finger to test the liquid.','Cleaners may be harmful. Do not sniff closely or touch the contents; move away and tell an adult.','avoid-contact'],
  ['flower','A child finds an unknown berry. What should the child do?','Leave it alone and ask an adult.','Taste it because it looks like a known berry.','Lick it to check whether it is sweet.','Appearance cannot establish that a berry is safe. Do not taste unknown plants.','avoid-contact'],
  ['touch','A story describes a breeze against someone’s face. Must touch always use hands?','No. Skin on the face can notice it too.','Yes. Only hands can sense touch.','No. A breeze can only be tasted.','Touch is sensed through skin on many parts of the body, including the face.','story-only'],
  ['hearing','A learner does not notice a sound that a classmate notices. What is respectful?','Accept the difference and offer a written clue.','Insist both must hear the same thing.','Make the sound louder beside the learner’s ear.','People can experience sounds differently. A written or pictured clue offers another way to take part.','respect-differences'],
  ['cloud','The story says a child sees a flash and hears a rumble while safely indoors. What observations are described?','A light clue and a sound clue.','A taste clue and a texture clue.','Two taste clues.','Seeing a flash uses sight; hearing a rumble uses hearing. Remain safely indoors in a storm.','safe-distance'],
  ['lemon','Food in a picture looks normal. Does the picture prove it is safe to eat?','No. A picture cannot prove food safety.','Yes. Anything that looks normal is safe.','Yes. Colour proves that food is safe.','Appearance alone does not establish food safety. Let a trusted adult decide about real food.','avoid-contact'],
  ['drum','A sound nearby is painfully loud. What is a safe choice?','Move away and tell a trusted adult.','Move closer to investigate.','Hold the sound source against an ear.','Loud sound can harm hearing. Move away; do not bring the source close to an ear.','safe-distance'],
  ['lemon','A story explains that a food’s aroma and taste both contribute to its flavour. Which idea fits?','Smell and taste can work together.','The tongue alone explains every part of flavour.','Food colour proves its flavour.','Taste and smell both contribute to flavour. Texture and temperature can contribute too.','story-only'],
  ['lemon','A picture shows a yellow food, but gives no taste observation. What can we conclude?','Its colour is visible; its taste is not established.','It must taste sour because it is yellow.','It must taste sweet because it is bright.','A visible colour is sight evidence, not definitive evidence of taste.','story-only'],
  ['bird','A character hears a bird behind a screen but cannot see it. Which claim is supported?','A bird sound was heard.','The bird’s colour was seen.','The bird’s feathers were touched.','The given evidence is a sound. It does not establish a visible colour or a felt texture.','story-only'],
  ['bottle','An unknown sealed container is on a table. How should a child investigate safely?','Leave it closed and ask a trusted adult.','Open it and sniff closely.','Open it and taste a drop.','Do not open, taste or sniff an unknown substance closely. Ask a trusted adult.','avoid-contact'],
  ['tray','A heater might be hot. Is a bare hand a safe thermometer?','No. Keep clear and ask an adult.','Yes. Press hard to check.','Yes. Hold the hand there until sure.','Touching a hot surface can burn skin. Do not test it with bare skin.','avoid-contact'],
  ['rock','A picture makes a stone look rough. No one has reported touching it. Which statement is careful?','It looks rough; how it feels has not been confirmed.','The picture proves exactly how it feels.','Its rough look proves it smells strong.','A picture provides visual evidence. It does not by itself confirm a touch or smell observation.','story-only'],
  ['touch','A character notices a sleeve pressing against a wrist. What does this show?','Skin on the wrist can notice pressure.','Only fingertips can notice pressure.','Pressure is a taste observation.','Skin beyond the hands can help us notice pressure. The story supplies the observation.','story-only'],
  ['cloud','Safely indoors, a character sees dark clouds and hears thunder. Which pair names the evidence?','Sight of clouds and hearing of thunder.','Taste of clouds and touch of thunder.','Smell of thunder and taste of rain.','Cloud appearance is sight evidence and thunder is sound evidence. Do not go outside to investigate a storm.','safe-distance'],
  ['fabric','A learner finds a texture uncomfortable. How can the activity include them?','Offer a picture or written texture description.','Require them to touch it anyway.','Tell them everyone enjoys that texture.','People can experience textures differently. No one needs to touch a material to play this game.','respect-differences'],
  ['lemon','A character says food smells normal. Does that alone establish safety?','No. A normal smell cannot prove food is safe.','Yes. A normal smell proves safety.','Yes. Smell can detect every food hazard.','Smell cannot reliably detect every hazard. A trusted adult should decide about real food safety.','avoid-contact'],
];

function choice(id:string,mode:SensesMode,mechanic:SenseChoiceChallenge['mechanic'],question:string,visual:SensesVisual,answer:string,wrong:readonly string[],explanation:string,safety:SafetyClass,targetSense?:SenseId):SenseChoiceChallenge {
  return {id,mode,mechanic,family:id,question,visual,accessibleDescription:question,choices:[{id:'a',label:answer},...wrong.map((label,i)=>({id:String.fromCharCode(98+i),label}))],correctChoiceId:'a',explanation,safety,...(targetSense?{targetSense}:{})};
}
const detective:SenseChoiceChallenge[]=detectiveRows.map(([sense,visual,question,explanation],i)=>({id:`detective-${i+1}`,mode:i<10?'intro':'full',mechanic:'detective',family:`detective-${i+1}`,question,visual,accessibleDescription:question,choices:senseIds.map(id=>({id,label:senseFacts[id].label})),correctChoiceId:sense,explanation:`${explanation} ${senseFacts[sense].explanation}`,safety:'story-only',targetSense:sense}));
const notice=noticeRows.map(([sense,visual,evidence,answer,w1,w2],i)=>choice(`notice-${i+1}`,i<10?'intro':'full','notice',`${evidence} Which notebook entry is supported by this clue alone?`,visual,answer,[w1,w2],`The supplied observation supports: ${answer} ${senseFacts[sense].explanation}`,'story-only',sense));
const match:SenseMatchChallenge[]=Array.from({length:20},(_,i)=>{
  const local=i%10;const mode=i<10?'intro':'full';
  const clues=[0,1,3].map((offset,j)=>{const sense=senseIds[(local+offset)%5];const wordIndex=(mode==='intro'?0:4)+(Math.floor(local/5)+j)%4;return {id:`${sense}-${wordIndex}`,clue:clueWords[sense][wordIndex],sense};});
  return {id:`match-${i+1}`,mode,mechanic:'match',family:`match-${i+1}`,question:'Match each observation card to the sense that gives that information.',visual:'book',accessibleDescription:'Three written observation cards and five named senses. Select a card, then a sense. You may change a match before checking.',clues,explanation:clues.map(clue=>`${clue.clue} → ${senseFacts[clue.sense].label}.`).join(' '),safety:'story-only'};
});
const scientist=scientistRows.map(([visual,q,a,w1,w2,e,safety],i)=>choice(`scientist-${i+1}`,i<10?'intro':'full','scientist',q,visual,a,[w1,w2],e,safety));
const sharedObservationFamilies:Record<string,string>={'detective-5':'floral-odour','notice-3':'floral-odour','detective-7':'sour-food','notice-4':'sour-food','detective-8':'sweet-food','notice-9':'sweet-food','detective-16':'woody-odour','notice-18':'woody-odour','detective-17':'salty-food','notice-14':'salty-food','detective-18':'bitter-food','notice-19':'bitter-food','detective-19':'cool-cloth','notice-20':'cool-cloth'};
export const sensesChallenges:readonly SensesChallenge[]=[...detective,...notice,...match,...scientist].map(q=>({...q,family:sharedObservationFamilies[q.id]??q.family}));

export function checkSenseMatches(q:SenseMatchChallenge,assigned:MatchAssignments){
  const complete=Object.keys(assigned).length===q.clues.length&&q.clues.every(clue=>senseIds.includes(assigned[clue.id]));
  const errors=q.clues.filter(clue=>assigned[clue.id]!==clue.sense).map(clue=>clue.id);
  return {complete,correct:complete&&errors.length===0,errors};
}
export function assignSenseMatch(q:SenseMatchChallenge,current:MatchAssignments,clueId:string,sense:SenseId):MatchAssignments{
  if(!q.clues.some(clue=>clue.id===clueId)||!senseIds.includes(sense))return current;
  return {...current,[clueId]:sense};
}
export function sensesContentSignature(q:SensesChallenge){return q.mechanic==='match'?JSON.stringify([q.mechanic,q.clues.map(c=>c.id).sort()]):JSON.stringify([q.mechanic,q.question]);}
function randomFromSeed(seed:string|number){let state=2166136261;for(const c of String(seed))state=Math.imul(state^c.charCodeAt(0),16777619);return()=>{state+=0x6D2B79F5;let x=state;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296;};}
function shuffle<T>(items:readonly T[],random:()=>number){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
export function generateSensesSession(mode:SensesMode,seed:string|number):SensesChallenge[]{
  if(mode!=='intro'&&mode!=='full')throw new RangeError('Unknown senses mode');
  const random=randomFromSeed(`${mode}:${seed}`);const counts={detective:3,notice:3,match:2,scientist:2} as const;
  const selected:SensesChallenge[]=[];
  for(const mechanic of sensesMechanics){const pool=shuffle(sensesChallenges.filter(q=>q.mode===mode&&q.mechanic===mechanic&&!selected.some(previous=>previous.family===q.family)),random);if(mechanic==='match'){
    const first=pool[0] as SenseMatchChallenge;const second=pool.find(q=>q.id!==first.id&&q.mechanic==='match'&&q.clues.every(c=>!first.clues.some(other=>other.id===c.id)));
    if(!second)throw new Error('Matching bank lacks non-repeating clue coverage');selected.push(first,second);
  }else selected.push(...pool.slice(0,counts[mechanic]));}
  return shuffle(selected.map(q=>q.mechanic==='match'?{...q,clues:shuffle(q.clues,random)}:{...q,choices:shuffle(q.choices,random)}),random);
}
