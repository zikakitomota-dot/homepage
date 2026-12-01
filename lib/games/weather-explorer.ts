export const WEATHER_GAME_ID = 'weather-explorer';
export const weatherModes = { intro: 'Intro', full: 'Full Level 1' } as const;
export type WeatherMode = keyof typeof weatherModes;
export const weatherKinds = ['sunny','partly-cloudy','cloudy','rainy','windy','foggy','snowy','thunderstorm','hot','cold'] as const;
export type WeatherKind = typeof weatherKinds[number];
export const weatherNames: Record<WeatherKind,string> = {sunny:'Sunny','partly-cloudy':'Partly cloudy',cloudy:'Cloudy',rainy:'Rainy',windy:'Windy',foggy:'Foggy',snowy:'Snowy',thunderstorm:'Thunderstorm',hot:'Hot',cold:'Cold'};
export const weatherMechanics = ['detective','forecast','dress','safety'] as const;
export type WeatherMechanic = typeof weatherMechanics[number];
export const weatherMechanicNames = {detective:'Weather Detective',forecast:'Match the Forecast',dress:'Dress for the Weather',safety:'Weather Safety Explorer'};
export const clothing = {raincoat:'Waterproof raincoat',umbrella:'Umbrella',boots:'Waterproof boots',sunhat:'Wide-brimmed sun hat',water:'Drinking water',jacket:'Warm jacket',gloves:'Insulated gloves',shirt:'Light, loose clothing',sandals:'Open sandals',scarf:'Warm scarf'} as const;
export type ClothingId = keyof typeof clothing;
export type WeatherVisual = WeatherKind | ClothingId | 'shelter';
type Safety = 'observation'|'planning'|'lightning'|'flood'|'wind'|'heat'|'cold'|'visibility'|'warnings';
type Base = {id:string;mechanic:WeatherMechanic;mode:WeatherMode;difficulty:'beginner'|'developing';family:string;question:string;visual:WeatherKind;accessibleDescription:string;explanation:string;safety:Safety};
export type WeatherChoice = Base & {mechanic:'detective'|'safety';choices:readonly {id:string;label:string}[];correctChoiceId:string};
export type WeatherForecast = Base & {mechanic:'forecast';slots:readonly {id:string;label:string;condition:WeatherKind}[];cards:readonly WeatherKind[]};
export type WeatherDress = Base & {mechanic:'dress';items:readonly ClothingId[];validOutfits:readonly (readonly ClothingId[])[]};
export type WeatherChallenge = WeatherChoice | WeatherForecast | WeatherDress;
export const weatherSources = {
  lightning:'https://www.weather.gov/safety/lightning-outdoors',
  flood:'https://www.weather.gov/safety/flood-during',
  wind:'https://www.weather.gov/safety/wind-during',
  heat:'https://www.weather.gov/safety/heat-during',
  cold:'https://www.weather.gov/safety/cold-during',
  visibility:'https://www.weather.gov/safety/fog',
  warnings:'https://www.weather.gov/safety/',
  forecast:'https://weather.metoffice.gov.uk/guides/about-forecasts',
  symbols:'https://weather.metoffice.gov.uk/guides/what-does-this-forecast-mean',
};
const detectiveRows:readonly (readonly [WeatherKind,string,string])[] = [
 ['sunny','A clear daytime sky lets bright sunshine reach the playground. Which sky condition is described?','Bright sunshine in a clear daytime sky is described as sunny. It does not tell us the temperature.'],
 ['cloudy','A sheet of cloud covers the sky. No falling water is observed. Which sky-cover label fits?','Cloudy describes cloud cover. Clouds alone do not establish that rain is falling.'],
 ['rainy','Drops of liquid water are falling from clouds onto a roof. Which falling-weather label fits?','Falling liquid water is rain. Rain can occur in warm or cool conditions.'],
 ['windy','A windsock stretches sideways as moving air pushes it. Which air condition does it show?','Moving air is wind. A windsock gives evidence about wind rather than temperature.'],
 ['sunny','The story shows an outdoor shadow beneath a bright sun and a clear sky. Which daytime sky label fits?','The supplied sunshine and clear sky support sunny. The shadow alone would not describe all the weather.'],
 ['cloudy','From indoors, a class sees grey cloud covering the whole sky. Which sky-cover word fits?','A sky covered by cloud is cloudy; grey cloud is not a guarantee of rain.'],
 ['rainy','A window observation records raindrops falling into a garden. Which falling-weather word fits?','The observation explicitly records rain. It does not establish whether the day is hot or cold.'],
 ['windy','A flag flutters as air moves across the school yard. Which weather feature moves it?','The flag is moved by wind. Wind can occur alongside sunshine or cloud.'],
 ['cloudy','The sun is hidden by a continuous layer of cloud, with no rain in the observation. Name the sky cover.','The stated layer of cloud supports cloudy. A cloudy day need not be rainy.'],
 ['windy','A wind spinner turns while nearby leaves flutter. Which weather feature explains the movement?','Moving air turns a wind spinner. This is evidence of wind, not a season.'],
 ['partly-cloudy','A daytime scene shows some clouds and some open sky with sunshine between them. Which sky-cover label fits?','Partly cloudy describes a sky with both cloud and open areas. It differs from a completely cloud-covered sky.'],
 ['foggy','Tiny water droplets hang near the ground, making a nearby path hard to see. Which condition reduces the view?','Fog consists of tiny droplets suspended near the ground and can reduce visibility. This is not simply cloud high in the sky.'],
 ['snowy','In a place cold enough for snow, white ice flakes fall from clouds. Which falling-weather label fits?','Snow falls as ice crystals or flakes. Some places experience snow; many do not.'],
 ['thunderstorm','From indoors, a character sees lightning and hears thunder. Which weather event is specifically identified?','Thunder and lightning identify a thunderstorm. Rain may also occur, but rain alone does not identify one.'],
 ['hot','An adult reports that the air is very hot today. Which temperature description is supported?','The given temperature observation supports hot. Sunlight alone would not establish hot air.'],
 ['cold','The observation card states that the air temperature is very low. Which temperature word fits?','A low air temperature supports cold. Cold weather does not always include snow.'],
 ['sunny','A mountain scene has a clear sky and sunshine, but the temperature report says cold. Which word describes the SKY?','Sunny describes the sky here, while cold describes temperature. Both conditions can occur together.'],
 ['rainy','A warm coastal town reports liquid raindrops falling. Which word describes what is FALLING?','Rainy describes falling rain. This story explicitly says warm, so rain does not mean cold.'],
 ['cloudy','Two towns have different weather: Town A has clear sky; Town B has a sky covered by cloud. Which label fits Town B?','Cloudy fits Town B. Places can have different weather at the same time.'],
 ['windy','Morning was calm; afternoon observations show gusts moving branches. Which air condition describes the afternoon?','Gusts are changes in wind. Weather can change over the course of a day.'],
];
type ForecastRow = readonly [string,readonly (readonly [string,WeatherKind])[]];
const forecastRows:readonly ForecastRow[] = [
 ['The fictional school forecast says tomorrow morning may be rainy.', [['Tomorrow morning','rainy']]],
 ['The fictional park forecast predicts a sunny afternoon.', [['Afternoon','sunny']]],
 ['The fictional library forecast shows a cloudy morning.', [['Morning','cloudy']]],
 ['The fictional picnic forecast expects a windy afternoon.', [['Afternoon','windy']]],
 ['The fictional village forecast says rain is possible after lunch.', [['After lunch','rainy']]],
 ['The fictional sports-day forecast predicts sunshine before lunch.', [['Before lunch','sunny']]],
 ['The fictional school-garden forecast expects cloud across the sky tomorrow.', [['Tomorrow','cloudy']]],
 ['The fictional kite-club forecast predicts moving air on Saturday.', [['Saturday','windy']]],
 ['The fictional museum forecast suggests a sunny sky at midday.', [['Midday','sunny']]],
 ['The fictional bus-stop forecast says liquid rain may fall this evening.', [['Evening','rainy']]],
 ['The fictional hill forecast predicts fog near the ground in the morning.', [['Morning','foggy']]],
 ['The fictional mountain forecast predicts snowflakes tomorrow.', [['Tomorrow','snowy']]],
 ['The fictional town forecast says thunderstorms are possible later.', [['Later','thunderstorm']]],
 ['The fictional coast forecast expects some cloud and some sunny sky.', [['Daytime','partly-cloudy']]],
 ['The fictional valley forecast predicts very cold air overnight.', [['Overnight','cold']]],
 ['A fictional forecast predicts a cloudy morning and a rainy afternoon.', [['Morning','cloudy'],['Afternoon','rainy']]],
 ['A fictional forecast expects a foggy morning and sunny afternoon.', [['Morning','foggy'],['Afternoon','sunny']]],
 ['A fictional forecast predicts hot air at midday and thunderstorms later.', [['Midday','hot'],['Later','thunderstorm']]],
 ['A fictional forecast expects snow in the morning and cold, dry air later.', [['Morning','snowy'],['Later','cold']]],
 ['A fictional forecast predicts a windy morning and partly cloudy afternoon.', [['Morning','windy'],['Afternoon','partly-cloudy']]],
];
type DressRow = readonly [WeatherKind,string,readonly ClothingId[],readonly (readonly ClothingId[])[]];
const dressRows:readonly DressRow[] = [
 ['rainy','Light rain is expected, with little wind and no thunderstorm warning. Choose ONE item to keep rain off your upper body.', ['raincoat','umbrella','sunhat','gloves'],[['raincoat'],['umbrella']]],
 ['sunny','A bright day is reported. You already have suitable clothes and water. Choose ONE item specifically to shade your face.', ['sunhat','boots','gloves','scarf'],[['sunhat']]],
 ['rainy','For a short adult-supervised walk in light rain, choose waterproof footwear, not permission to enter deep water.', ['boots','sandals','sunhat','gloves'],[['boots']]],
 ['windy','An adult says the gentle breeze feels cool and the short walk can go ahead. Choose ONE warm outer layer.', ['jacket','umbrella','sandals','water'],[['jacket']]],
 ['sunny','The day is also reported as warm. Select BOTH a face-shading hat and drinking water for an adult-planned outing.', ['sunhat','water','gloves','boots'],[['sunhat','water']]],
 ['rainy','Light rain, little wind and no lightning are expected. Pack waterproof boots AND one rain cover for the short walk.', ['boots','raincoat','umbrella','sandals'],[['boots','raincoat'],['boots','umbrella']]],
 ['cloudy','It is cloudy AND the adult reports cool air. Choose ONE warm outer layer; cloud alone did not tell us the temperature.', ['jacket','sunhat','sandals','umbrella'],[['jacket']]],
 ['sunny','The air is reported as hot as well as sunny. Choose ONE light, loose outfit layer from this set.', ['shirt','jacket','gloves','scarf'],[['shirt']]],
 ['rainy','An adult has checked that light rain has no storm warning. Choose ONE wearable waterproof upper-body layer, keeping your hands free.', ['raincoat','umbrella','scarf','sunhat'],[['raincoat']]],
 ['windy','In a cool, mild breeze, select BOTH a warm jacket and a scarf for extra neck warmth on a supervised short walk.', ['jacket','scarf','sandals','umbrella'],[['jacket','scarf']]],
 ['cold','An adult reports cold air. You already have warm trousers and boots. Choose BOTH a warm jacket and insulated hand covering.', ['jacket','gloves','shirt','sunhat'],[['jacket','gloves']]],
 ['snowy','In a place with snow and cold air, an adult has planned a short outing. Select BOTH insulated hand covering and a warm jacket; other suitable layers are already ready.', ['gloves','jacket','shirt','sandals'],[['gloves','jacket']]],
 ['hot','For a hot-weather outing an adult has approved, select BOTH light, loose clothing and drinking water from this set.', ['shirt','water','scarf','gloves'],[['shirt','water']]],
 ['partly-cloudy','Sunshine is expected between clouds. You have suitable clothes. Choose ONE item specifically to shade your face.', ['sunhat','boots','gloves','scarf'],[['sunhat']]],
 ['cold','The morning is sunny BUT cold. Choose ONE insulating outer layer, using the temperature report rather than the sun symbol.', ['jacket','shirt','sandals','water'],[['jacket']]],
 ['rainy','Warm air and light rain are expected, with no lightning or strong wind. Choose ONE rain cover; warm air does not mean dry weather.', ['raincoat','umbrella','gloves','scarf'],[['raincoat'],['umbrella']]],
 ['cold','A chilly supervised walk needs extra neck and hand warmth. Select BOTH a scarf and insulated gloves; the rest of the outfit is ready.', ['scarf','gloves','sunhat','sandals'],[['scarf','gloves']]],
 ['snowy','For an adult-planned short outing in wet snow, choose BOTH waterproof boots and a warm jacket to complete existing warm layers.', ['boots','jacket','sandals','shirt'],[['boots','jacket']]],
 ['hot','An adult plans rest breaks in a cooler place on a hot day. Add BOTH drinking water and a face-shading hat to suitable clothing.', ['water','sunhat','gloves','scarf'],[['water','sunhat']]],
 ['rainy','Light rain may start later, without thunder or strong wind. Pack ONE rain cover now; either hands-free cover or a handheld cover fits this fictional plan.', ['raincoat','umbrella','sandals','gloves'],[['raincoat'],['umbrella']]],
];
type SafetyRow = readonly [Safety,WeatherKind,string,string,string,string,string];
const safetyRows:readonly SafetyRow[] = [
 ['warnings','cloudy','Before an outdoor class, what is a sensible planning step?','Ask an adult to check the local forecast and warnings.','Assume yesterday’s weather will repeat.','Ignore the forecast because it has clouds.','An adult can check current local forecasts and official warnings before deciding on an activity.'],
 ['heat','sunny','A sunny outing also feels hot. What can help a child prepare?','Tell an adult, drink water and take breaks in a cooler place.','Keep running without a drink or break.','Wear extra heavy layers to stay hotter.','Water and cooler rest breaks help with hot-weather preparation. Adults should adjust plans and follow local heat guidance.'],
 ['wind','windy','An adult sees wind blowing loose objects across a path. What should the group do?','Stay away from the objects and follow the adult to shelter.','Chase the flying objects.','Stand under a damaged branch to watch.','Blowing objects and branches can be hazards. Move away with adult guidance; do not approach to observe them.'],
 ['flood','rainy','An adult notices a flooded path after rain. What is the careful choice?','Stay out of the water and follow the adult to a safe route.','Wade in to see how deep it is.','Assume waterproof boots make floodwater safe.','Floodwater can hide dangers and move strongly. Boots do not make it safe to enter.'],
 ['lightning','thunderstorm','Thunder is heard near the playground. A substantial enclosed school building is nearby. What should the class do?','Go into the building promptly with the adult.','Wait under a lone tree.','Use an umbrella as lightning shelter.','Thunder is a signal to seek suitable shelter promptly. A substantial enclosed building offers shelter; trees and umbrellas do not. Follow adult and official guidance.'],
 ['warnings','rainy','Light rain is forecast for a short walk. Does any rain automatically mean dangerous flooding?','No. Ask an adult to check conditions and warnings.','Yes. Every raindrop means a flood.','No. Rain can never become dangerous.','Light rain is not automatically flooding. Adults must still check actual conditions and official warnings.'],
 ['warnings','cloudy','The sky is cloudy now. Must rain definitely arrive later?','No. Check the forecast rather than treating cloud as a promise.','Yes. Every cloud guarantees rain.','Yes. A cloudy sky means snow in every country.','Cloud cover alone does not guarantee rain. A forecast describes expected weather and can change.'],
 ['warnings','sunny','A story is set in a country you have not visited. Must its winter always have snow?','No. Weather and seasonal patterns vary between places.','Yes. Winter means snow everywhere.','Yes. Every place has four identical seasons.','Not every location experiences snow or four distinct seasons. A season name does not determine today’s weather.'],
 ['warnings','windy','A forecast predicts wind tomorrow. Is that a report of what is happening right now?','No. It describes expected future conditions.','Yes. All forecasts are observations happening now.','Yes. Tomorrow’s weather is guaranteed.','An observation reports conditions noticed at a time; a forecast predicts later conditions and is not a guarantee.'],
 ['warnings','sunny','Two friends live far apart. One reports rain; the other reports sunshine. Can both observations be correct?','Yes. Weather can differ between locations.','No. The whole world has the same weather.','No. Sunshine must mean hot air everywhere.','Weather varies by location and time. A sunny symbol also does not by itself establish temperature.'],
 ['lightning','thunderstorm','Thunder is heard during a park visit. Which shelter should an adult lead the group toward promptly?','A nearby substantial enclosed visitor building.','A lone tree on a hill.','An open picnic canopy.','An enclosed substantial building is suitable lightning shelter; isolated trees and open canopies are not. Follow local warnings and adult instructions.'],
 ['flood','rainy','An official warning says a route has dangerous flooding. What should a child do?','Stay away from floodwater and follow adult and official directions.','Enter the water with tall boots.','Try the route because the water looks clear.','Do not enter floodwater. Appearance does not reveal its depth, strength or hidden hazards.'],
 ['heat','hot','During very hot weather a child feels unwell. What is sensible?','Tell an adult straight away and move to a cooler place with help.','Hide the feeling and keep exercising.','Stay in direct sun to get used to it.','Tell an adult promptly. A cooler place and adult help are important; adults should seek appropriate help and follow official heat guidance.'],
 ['cold','cold','A child’s clothes become wet in very cold conditions. What should happen?','Tell an adult and get into a warmer place and dry layers.','Keep wet clothes on outdoors.','Go farther away to look for snow.','Wet clothes increase cold exposure. Adult help, a warmer place and dry suitable layers reduce that exposure.'],
 ['visibility','foggy','Fog makes a road crossing difficult to see. What should a child do?','Stay away from traffic and let a trusted adult choose a safe plan.','Run across before a vehicle appears.','Assume drivers can see clearly through fog.','Fog reduces visibility. Stay away from traffic hazards and follow adult guidance; a visibility aid cannot remove every risk.'],
 ['wind','windy','A strong-wind warning is active and branches are falling. What is sensible?','Stay in suitable shelter with an adult and follow official advice.','Go outside to collect branches.','Watch beneath a damaged tree.','Strong wind and falling branches are hazards. Suitable shelter and official guidance are more important than outdoor observation.'],
 ['lightning','thunderstorm','A raincoat is packed, but thunder begins before an outing. Does the coat make outdoor play safe from lightning?','No. Delay outdoor play and follow adult guidance on suitable shelter.','Yes. Waterproof clothing blocks lightning.','Yes. Add an umbrella and stay outside.','Rain gear does not provide lightning protection. Adults should change the plan and follow official thunderstorm guidance.'],
 ['cold','cold','A local warning advises avoiding outdoor activity in severe cold. What should a child do?','Stay in a suitable warm place and follow adult and official guidance.','Ignore the warning after putting on gloves.','Go alone to test how cold it feels.','Clothing does not make every cold-weather activity suitable. Follow warnings rather than testing severe conditions.'],
 ['visibility','foggy','Dense fog is forecast before a class trip. What should the class do?','Have adults review the travel plan and official guidance.','Treat the fog symbol as a promise of clear roads.','Go to a roadside to inspect the fog closely.','Dense fog can affect travel visibility. Adults should reassess plans using official information; children need not approach a hazard.'],
 ['warnings','snowy','A fictional forecast predicts snow tomorrow. Does that prove snow must fall?','No. It is a prediction that may be updated.','Yes. A snow symbol is a guarantee.','Yes. Every nearby town must get identical snow.','Forecasts describe expected conditions, not certainty. Snow varies by place and time, and forecasts can be revised.'],
];
function base(id:string,mechanic:WeatherMechanic,i:number,question:string,visual:WeatherKind,explanation:string,safety:Safety):Base{
 const mode=i<10?'intro':'full';return {id,mechanic,mode,difficulty:mode==='intro'?'beginner':'developing',family:id,question,visual,accessibleDescription:question,explanation,safety};
}
const detective:WeatherChoice[]=detectiveRows.map(([kind,prompt,explanation],i)=>{const pool:readonly WeatherKind[]=i<10?['sunny','cloudy','rainy','windy']:weatherKinds;return {...base('weather-detective-'+(i+1),'detective',i,prompt,kind,explanation,'observation'),mechanic:'detective',choices:[kind,...pool.filter(k=>k!==kind).slice(i<10?0:i%5,(i<10?0:i%5)+3)].map(id=>({id,label:weatherNames[id]})),correctChoiceId:kind};});
const forecast:WeatherForecast[]=forecastRows.map(([prompt,pairs],i)=>{const slots=pairs.map(([label,condition],j)=>({id:'slot-'+j,label,condition}));const correct=slots.map(s=>s.condition);const pool:readonly WeatherKind[]=i<10?['sunny','cloudy','rainy','windy']:weatherKinds;return {...base('weather-forecast-'+(i+1),'forecast',i,prompt,correct[0],'Match the stated time to its predicted weather. This is a fictional forecast, not a guarantee or a report of observed weather.','planning'),mechanic:'forecast',slots,cards:Array.from(new Set([...correct,...pool.filter(k=>!correct.includes(k))])).slice(0,4)};});
const dressReasons=[
 'A raincoat or an umbrella can cover the upper body in the stated light rain. Either is accepted because little wind and no lightning are specified.',
 'A wide-brimmed sun hat shades the face. The other items do not meet this specific face-shading task.',
 'Waterproof boots help keep feet dry on the stated short walk. They do not make deep water or floodwater safe to enter.',
 'A warm jacket adds an insulating outer layer in the reported cool breeze. The temperature clue matters as well as the wind.',
 'The hat shades the face and the water is for drinking. Both are requested; these two items do not replace other adult-planned protection.',
 'Boots provide waterproof footwear. Either a raincoat or umbrella provides the one requested rain cover; both combinations are accepted.',
 'The reported cool air is why the warm jacket fits. Cloud cover alone did not establish the temperature.',
 'Light, loose clothing fits the reported hot air better than the heavy warm items in this set. Adult planning and cooler rest breaks still matter.',
 'A waterproof raincoat is worn on the body and leaves hands free. An umbrella can help in some rain, but does not meet this hands-free task.',
 'The jacket adds body warmth and the scarf adds the requested neck warmth. Both complete the stated cool-weather plan.',
 'The warm jacket covers the body and insulated gloves cover the hands. The task already supplies warm trousers and boots.',
 'The jacket and gloves add body and hand insulation to the existing layers in this cold, snowy example. Snow does not occur everywhere.',
 'Light, loose clothing and drinking water fit this hot-weather task. Rest in a cooler place and adult guidance remain important.',
 'The wide-brimmed hat shades the face when sunshine appears between clouds. Cloud breaks do not remove the face-shading purpose.',
 'The jacket is chosen because the reported air is cold. A sunny sky does not establish warm air.',
 'Either a raincoat or umbrella supplies the requested rain cover in warm, light rain. The no-lightning and low-wind limits are important.',
 'The scarf covers the neck and insulated gloves cover the hands. Those are the two areas the task asks you to protect.',
 'Waterproof boots help with wet conditions and a warm jacket adds insulation. They complete other existing layers in this adult-planned snow example.',
 'Water is for drinking and the hat shades the face. The adult-planned cooler rest breaks are still part of the hot-weather plan.',
 'Either a raincoat or umbrella can be packed for the stated later light rain. A forecast helps planning but does not guarantee the rain will occur.',
];
const dress:WeatherDress[]=dressRows.map(([visual,prompt,items,validOutfits],i)=>({...base('weather-dress-'+(i+1),'dress',i,prompt,visual,dressReasons[i]+' Other real choices depend on temperature, activity and personal needs. Clothing never makes hazardous weather safe.','planning'),mechanic:'dress',items,validOutfits}));
const safety:WeatherChoice[]=safetyRows.map(([risk,visual,prompt,answer,w1,w2,explanation],i)=>({...base('weather-safety-'+(i+1),'safety',i,prompt,visual,explanation,risk),mechanic:'safety',choices:[answer,w1,w2].map((label,j)=>({id:String.fromCharCode(97+j),label})),correctChoiceId:'a'}));
export const weatherChallenges:readonly WeatherChallenge[]=[...detective,...forecast,...dress,...safety];
export type ForecastAssignments=Record<string,WeatherKind>;
export function assignWeatherForecast(q:WeatherForecast,current:ForecastAssignments,slot:string,kind:WeatherKind):ForecastAssignments{return q.slots.some(s=>s.id===slot)&&q.cards.includes(kind)?{...current,[slot]:kind}:current;}
export function checkWeatherForecast(q:WeatherForecast,assigned:ForecastAssignments){const complete=Object.keys(assigned).length===q.slots.length&&q.slots.every(s=>q.cards.includes(assigned[s.id]));return {complete,correct:complete&&q.slots.every(s=>assigned[s.id]===s.condition),errors:q.slots.filter(s=>assigned[s.id]!==s.condition).map(s=>s.id)};}
export function toggleWeatherItem(q:WeatherDress,selected:readonly ClothingId[],item:ClothingId):ClothingId[]{if(!q.items.includes(item))return [...selected];return selected.includes(item)?selected.filter(x=>x!==item):[...selected,item];}
export function checkWeatherOutfit(q:WeatherDress,selected:readonly ClothingId[]){return new Set(selected).size===selected.length&&q.validOutfits.some(outfit=>outfit.length===selected.length&&outfit.every(item=>selected.includes(item)));}
function seeded(seed:string|number){let state=2166136261;for(const c of String(seed))state=Math.imul(state^c.charCodeAt(0),16777619);return()=>{state+=0x6D2B79F5;let x=state;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61);return((x^x>>>14)>>>0)/4294967296;};}
function shuffled<T>(input:readonly T[],random:()=>number){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function generateWeatherSession(mode:WeatherMode,seed:string|number):WeatherChallenge[]{
 if(mode!=='intro'&&mode!=='full')throw new RangeError('Unknown weather mode');
 const random=seeded(mode+':'+seed);const count={detective:3,forecast:3,dress:2,safety:2};const selected:WeatherChallenge[]=[];
 for(const mechanic of weatherMechanics){const pool=shuffled(weatherChallenges.filter(q=>q.mode===mode&&q.mechanic===mechanic),random);if(mechanic!=='safety'){const seen=new Set<string>();for(const q of pool){const signature=q.mechanic==='forecast'?q.slots.map(s=>s.condition).join(':'):q.visual;if(!seen.has(signature)&&seen.size<count[mechanic]){selected.push(q);seen.add(signature);}}}else selected.push(...pool.slice(0,count[mechanic]));}
 return shuffled(selected.map(q=>q.mechanic==='forecast'?{...q,cards:shuffled(q.cards,random)}:q.mechanic==='dress'?{...q,items:shuffled(q.items,random)}:{...q,choices:shuffled(q.choices,random)}),random);
}

