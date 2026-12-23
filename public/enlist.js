const meridianHomes={
 Rodina:'Aboard the Federation’s only great train, a kitchen number and a berth are enough for a postal address. You spent eight months of most years under rock.',
 'Uncharted household':'The family cistern lies behind a wind tower. Visitors meet you at the public exchange. Your papers give no bearing home.',
 'Clan convoy':'Your family moves with the tankers. At every stop the youngest children learn which horn means supper and which means leave everything.',
 'Road camp':'A few trailers share a stove, a water tally and the night watch. The camp moves when the game does.'
}
const homeList=()=>[...Object.keys(meridianHomes),...nodes.filter((n,i)=>![8,12,14,20].includes(i)).map(n=>n[2])]
const majorOrigins=['vardessia','industrial','kharadi','banners']
const backgrounds={
 vardessia:['3,500 people · 41 sworn pilots','Who waited for a rescue you had to turn down?',[
 ['Hangar family','Vardess','Mooring shift','A winch cable snapped on your first watch. You still owe the apprentice who took the blame.'],
 ['Sky Knight ground crew','Return Post','Black Eagle recovery detail','The last escort gave its condenser to the hospital. Who are you counting on to cover the next flight?'],
 ['Foothill workshop','Trace End','Harness repair bench','You recognise your stitching on a pack recovered from a missing airship.']]],
 industrial:['4,500 people · 2,400 aboard Rodina','Whose berth are you keeping empty?',[
 ['Carriage household','Rodina','Car 86 · kitchen watch','A family due back at First Light never boarded. Their pot is still on the stove.'],
 ['Overhaul families','Korel','Korel overhaul yard','A familiar door came off a scrapped car. Nobody has claimed the height marks on its jamb.'],
 ['Tunnel village','Bereza','Bereza motor shop','The spare motor passed your inspection. A week later, a child heard it knocking through the platform wall.'],
 ['Farm vaults','Novograd','Filter beds','The seed vault is short one jar. You recognise the handwriting on the empty shelf.'],
 ['Northern garrison','Severny','Iron Wolves · track patrol','Someone beyond the dead switch answered the family at Post 12. You heard it too.'],
 ['Surface exchange','Zarya','Summer loading crew','A driver left you a key before the shutters closed. The truck is still on the ramp.']]],
 kharadi:['Population unknown · only public exchanges are charted','Who trusted you with a route you cannot share?',[
 ['Cistern household','Uncharted household','Household water keepers','The public ninth pump runs short. You can offer water, but the exchange wants a source on the receipt.'],
 ['Caravan hosts','Seven Awnings','Guest court','A stranger carries the route cord you tied for a missing relative.'],
 ['Salt caravan','Marrow','Night guides','One of the household seals on your warrant belongs to someone you buried.']]],
 banners:['About 2,500 people · 32 crews and their families','Which crew would take you back, and at what price?',[
 ['Shore families','Nine Racks','Shore stores','Someone cut the winter nets to make stretchers. The fishers want a name.'],
 ['Prize crew','Red Slip','Red Slip boarding crew','Two captains claim the same salvage. You saw who cut the tow line.'],
 ['Road clan','Clan convoy','Tanker escort','Your cousins stripped a convoy you promised to escort. One driver knows your voice.']]],
 local:['Independent households · no standing allegiance','Who depends on your return?',[
 ['Farm household','Siding Farm','Siding watch','Six households share the spring. A tender captain has offered you a full tank for tomorrow’s vote.'],
 ['Travelling family','Road camp','Convoy watch','Your last campsite is empty. Someone folded the awning the way your mother taught you.'],
 ['Salvage crew','Low Cairn','Wreck recovery','You found a working filter in a wreck. Two households had already been promised the first one.']]]
}
function enlist({ask,blank,attrs,die,esc,powers,finishFile,companions,sound}){
const dlg=document.querySelector('#intake'),key='meridian-intake-1',roll=n=>1+Math.floor(Math.random()*n)
const factions={...powers,local:'Independent'}
const current=()=>backgrounds[s.origin]?.[2]?.[s.background]
const homeStory=()=>Object.hasOwn(meridianHomes,s.home)?meridianHomes[s.home]:nodes.find(n=>n[2]===s.home)?.[4]||'Outside the current survey.'
function affiliation(){
 const group=(label,ids)=>'<optgroup label="'+label+'">'+ids.map(id=>'<option value="'+id+'" '+(s.origin===id?'selected':'')+'>'+esc(factions[id])+'</option>').join('')+'</optgroup>'
 return '<label>Affiliation<select data-f="origin">'+group('Independent',['local'])+group('Major factions',majorOrigins)+group('Enclaves and local powers',Object.keys(powers).filter(id=>!majorOrigins.includes(id)))+'</select></label>'
}
const posts={
 vardessia:[23,'Vardic, Trade','Sky Knight recovery section','A family has kept a berth open for someone listed among the fallen. Who has your copy of the roll?','Crossing warrant'],
 industrial:[28,'Korelic, Trade','Track patrol · Rodina','You signed off a pump that failed on the winter line. A Korel inspector has hidden the replacement in a locked coach.','Shift token'],
 synod:[29,'Ilyan, Trade','Relief house','You admitted a wounded enemy under a false name. A reader has asked for the bed register.','Ward bell'],
 'free-ports':[10,'Trade, island dialects','Charter patrol','A pilot brought a blacklisted hospital barge into port. You signed the tow slip.','Stamped lead weight'],
 banners:[nodes.findIndex(n=>n[2]==='Red Slip'),'Road cant, Trade','Prize crew','The crew sold a captive twice. You kept the first receipt.','Ransom tally'],
 kharadi:[21,'Kharazim, Trade','Household caravan · Hidden People','A convoy paid for passage with clean pipe. Its officer now wants the names of every host.','Knotted route cord'],
 republic:[4,'Trade','Water train escort','The outer settlements sent you to speak for them. You missed the vote to keep the train running.','Seventh seat petition'],
 league:[17,'Trade, island dialects','Beacon tender','You lit the passage for a raider in distress. Three boats followed her in.','Lamp key'],
 local:[25,'Trade','Siding watch','The railway wants half the spring in return for a working pump. Your neighbours have given you the casting vote.','Well tally']
}
for(const [id,v] of Object.entries(minorPowers))posts[id]=[nodes.findIndex(n=>n[2]===v[13][0][2]),'Trade',v[4]+' detail',v[17],v[1]+' travel chit']
const issue={vardessia:'Airship rigging kit',industrial:'Workshop spares',synod:'Sterile linen roll','free-ports':'Sounding line',banners:'Boarding rope',kharadi:'Canvas shade',league:'Storm lantern',republic:'Pump repair kit',rill:'Filter cloth',stave:'Carpenter’s roll',ninth:'Rail key set',lanterns:'Signal flags',kord:'Axle jack',mira:'Ferry rope',local:'Seed tin'}
const skills=Object.values(attrs).flatMap(a=>a.slice(1)),ak=Object.keys(attrs),grades='FDCBA'
const roles=[
 ['Salvager','Civilian','D',[3,7,11,8,6,2],'Hunter|Cook|Chemist','BBBC','Hunting rifle','You can turn a day in the ruins into a week of meals.'],
 ['Line infantry','Grunt','C',[4,0,2,5,6,7],'Rifleman|Load Carrier|Ranger','ABCC','Service rifle','You hold the crossing until the last wagon clears.'],
 ['Support gunner','Gunner','C',[1,3,4,2,6,8],'Machinegunner|Launcher Crew|Redleg','ABCC','Belt gun','You carry the weapon. Two friends carry the ammunition.'],
 ['Road runner','Kid','D',[5,2,7,6,4,11],'Runner|Archer|Scrounger','BABC','Hunting bow','You grew up taking messages through cordons.'],
 ['Recovery fitter','Mechanic','D',[8,2,3,5,7,4],'Mechanic|Gunsmith|Combat Engineer','BBAC','Service rifle','You decide which vehicle is worth the last spare axle.'],
 ['Field medic','Medic','C',[10,2,11,7,5,6],'Combat Medic|Field Surgeon|General Practitioner','CCBA','Sidearm','You keep the injured alive between relief houses.'],
 ['Column officer','Officer','C',[9,4,11,6,3,7],'Tactician|Intelligence|Sidearms','CCBA','Sidearm','You put names to orders and answer for those who never arrive.'],
 ['Pathfinder','Operator','B',[6,4,7,5,0,2],'Infiltrator|Combat Awareness|Sniper','CABC','Service rifle','You go ahead on foot and mark a route for the column.'],
 ['Field agent','Spook','B',[11,6,4,8,0,5],'Intelligence|Killer|Psy Ops','CCBA','Sidearm','You trade information for passage across the lines.']
]
const youth=[
 ['Market alleys',[0,5,6],'Brawler|Melee|Runner|Infiltrator|Scrounger|Locksmith'],
 ['Well settlement',[3,4,7],'Biker|Racer|Sniper|Farmer|Hunter|Quartermaster'],
 ['Mill housing',[0,2,8],'Brawler|Builder|Load Carrier|Scrounger|Blacksmith|Mechanic'],
 ['Archive school',[8,10,11],'Historian|Communications|Teacher|Scientist|Linguist|Musician'],
 ['Garrison',[2,5,4],'Brawler|Martial Artist|Ranger|Mountaineer|Runner|Rifleman'],
 ['Merchant house',[5,9,11],'Boatman|Rider|Runner|Linguist|Musician|Trader']
]
const careers=[
 ['Freight crew',[8,7,0],0,'Load Carrier|Racer|Mechanic|Scrounger|Builder|Quartermaster'],
 ['Salvage diver',[7,6,8],0,'Boatman|Fisher|Scout|Ranger|Forager|Runner'],
 ['Field hospital',[10,11],5,'Combat Medic|Field Surgeon|General Practitioner|Counselor|Linguist|Veterinarian','EMP C+'],
 ['Guard company',[0,1,4,6],1,'Rifleman|Redleg|Tanker|Machinegunner|Launcher Crew|Combat Engineer','STR or AGL B+',true],
 ['Signals detail',[6,7,8],8,'Intelligence|Linguist|Communications|NBC|Psy Ops|Interrogator','INT B+',true],
 ['Recovery section',[10,8],4,'Mechanic|Gunsmith|Electrician|Builder|Combat Medic|Field Surgeon','',true],
 ['Ranger patrol',[0,4,6,7],7,'Ranger|Infiltrator|Combat Awareness|Sniper|Scout|Rifleman','Prior guard or infantry term, STR and AGL B+, INT C+',true],
 ['Charter office',[9,11,8],6,'Teacher|Logistician|Trader|Linguist|Historian|Quartermaster','INT and EMP C+']
]
const weapons={'Hunting rifle':['Hunting rifle','Long ball',5,5,1,3,4,10,0,1],'Service rifle':['Assault rifle','Service ball',30,5,6,2,3,5,0,1],'Sidearm':['Pistol','Pistol ball',15,5,2,1,2,2,1,.5],'Belt gun':['LMG','Service ball',200,5,6,2,3,6,0,2],'Hunting bow':['Bow','Arrow',1,5,1,2,4,4,1,1]}
const names=['Origin','Training','Record','Bonds','Issue','Review']
let s
function start(){
 s={job:0,page:0,name:'',origin:'local',background:0,community:'Farm household',home:'Siding Farm',language:'Trade',unit:'Siding watch',method:'Archetype',role:1,age:24,base:'ABCC',steps:3,history:[],a:[],specials:[],cuf:'D',extra:issue.local}
 preset()
}
function preset(){
 const r=roles[s.role]
 s.a=skills.map((_,i)=>'BCCDDD'[r[3].indexOf(i)]||'F')
 s.special=r[4].split('|')[0];s.base=r[5];s.cuf=r[2];s.specials=[r[4].split('|')[0]]
 s.rank=['Civilian','Private','Corporal','Courier','Specialist','Sergeant','Lieutenant','Sergeant','Agent'][s.role]
 s.weapon=r[6]
}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{dlg.querySelector('output').textContent='Draft cannot be saved here'}}
const options=a=>a.map(v=>Array.isArray(v)?v:[v,v])
const field=(k,title,list,ph='')=>'<label>'+title+(list?'<select data-f="'+k+'">'+options(list).map(([v,n])=>'<option value="'+esc(v)+'" '+(String(s[k])===String(v)?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>':'<input maxlength="128" data-f="'+k+'" value="'+esc(s[k])+'" placeholder="'+esc(ph)+'" '+(k==='home'?'list="birthplaces"':k==='buddy'?'list="team"':'')+'>')+'</label>'
const note=(k,t,ph='')=>'<label>'+t+'<textarea data-f="'+k+'" placeholder="'+esc(ph)+'">'+esc(s[k])+'</textarea></label>'
const list=(id,a)=>'<datalist id="'+id+'">'+a.map(n=>'<option value="'+esc(n)+'">').join('')+'</datalist>'
const btn=(a,t)=>'<button data-act="'+a+'">'+t+'</button>'
const summary=()=>'<p>'+ak.map((k,i)=>k+' '+s.base[i]).join(' · ')+'<br>CUF '+s.cuf+' · '+esc(s.age)+' years</p><p>'+skills.map((k,i)=>s.a[i]!=='F'?k+' '+s.a[i]:'').filter(Boolean).join(' · ')+'</p><p>'+s.specials.join(' · ')+'</p>'
const life=()=>s.method==='Life path'
const power=()=>{const p=posts[s.origin],v=current();return v?[p[0],p[1],v[2],v[3],p[4]]:p}
const log=()=>s.history.map(r=>'<p><b>'+esc(r[1])+'</b> · '+esc(r[4])+'</p>').join('')
const grade=(i,k,v,arr)=>'<div class="grade">'+field(k+i,v,arr.map(g=>[g,g==='F'?'—':g+' / D'+die[g]]))+'</div>'
// Match each posting to an existing skill package. Keep role and career IDs stable.
const postingNames={
 vardessia:['Wreck picker','Landing guard','Airship gunner','Tower runner','Winch fitter','Flight medic','Escort officer','Landing scout','Dispatch agent'],
 industrial:['Tunnel salvager','Rail guard','Guard car gunner','Platform courier','Traction fitter','Carriage medic','Watch officer','Track scout','Circuit investigator'],
 kharadi:['Salt scavenger','Caravan guard','Convoy gunner','Water courier','Pump fitter','Household medic','Caravan captain','Night guide','Household envoy'],
 banners:['Wreck diver','Boarding hand','Deck gunner','Ransom runner','Engine fitter','Crew medic','Prize master','Route scout','Fence'],
 local:['Salvager','Settlement guard','Convoy gunner','Road runner','Recovery fitter','Field medic','Watch captain','Pathfinder','Trade broker']
}
const termNames={
 vardessia:['Lift crew','Wreck recovery','Chapter infirmary','Landing guard','Tower watch','Hangar workshop','High pass patrol','Dispatch office'],
 industrial:['Freight cars','Flooded bore crew','Infirmary car','Rail guard','Tunnel signals','Overhaul shop','Iron Wolves','Circuit claims'],
 kharadi:['Salt carriers','Cistern divers','Guest house clinic','Caravan guard','Night signals','Pump repair','Desert scouts','Warrant keepers'],
 banners:['Tanker crew','Wreck divers','Shore infirmary','Boarding crew','Lookout watch','Repair yard','Advance scouts','Prize accounts']
}
const youthNames={
 vardessia:['Hangar stalls','Foothill farm','Foundry quarters','Chapter school','Mooring watch','Freight household'],
 industrial:['Market car','Filter beds','Yard housing','Carriage school','Guard platform','Exchange family'],
 kharadi:['Public exchange','Cistern court','Kiln household','Reckoners’ school','Caravan camp','Guest household'],
 banners:['Ransom market','Shore camp','Ropewalk','Ship’s school','Escort camp','Prize household']
}
const roleName=i=>postingNames[s.origin]?.[i]||roles[i][0]
const termName=i=>termNames[s.origin]?.[i]||careers[i][0]
const youthName=()=>youthNames[s.origin]?.[s.y]||youth[s.y][0]
const career=()=>[termName(s.job),...careers[s.job].slice(1)]
const eligible=()=>{const [x,y,z,w]=[...s.base].map(c=>die[c]);return [true,true,w>=8,x>=10||y>=10,z>=10,true,x>=10&&y>=10&&z>=8&&s.line,z>=8&&w>=8]}
const pool=()=>s.war?skills.map((_,i)=>i):[...new Set([...career()[1],2,5,3,...(career()[5]&&!s.served?[4]:[]),...(s.promotions>=2?[9]:[])])]
function prepare(){
 if(!s.war&&!eligible()[s.job])s.job=0
 const a=pool().filter(i=>s.a[i]!=='A')
 s.one=!s.war&&career()[5]&&!s.served&&s.a[4]!=='A'?4:a[0]
 s.two=a.find(i=>i!==s.one)??s.one;s.test=0
}
let batch
function cast(label,n,allowed){
 const value=batch.values[label]
 if(!value)batch.dice.push([label,n,allowed])
 return value||allowed?.[0]||1
}

function advance(){
 const j=career(),a=+s.one,b=+s.two,m=j[5]
 if(!s.war&&m&&!s.served&&s.a[4]!=='A'&&a!==4&&b!==4)return 'First military term requires Ranged Combat.'
 if(s.war&&a===b)return 'Choose two different skills.'
 if(s.a[a]==='A'||s.a[b]==='A'||a===b&&s.a[a]==='B')return 'A is the maximum skill grade.'
 for(const i of [a,b])s.a[i]=grades[grades.indexOf(s.a[i])+1]
 let msg=[a,b].map(i=>skills[i]+' '+s.a[i]).join(' · ')
 const gain=table=>{
 const choices=table.split('|')
 let v=''
 if(choices.some(x=>!s.specials.includes(x))){
 const face=cast('Specialty',6,choices.flatMap((x,i)=>s.specials.includes(x)?[]:[i+1]))
 v=choices[face-1];batch.special=v
 }
 if(v){s.specials.push(v);msg+=' · '+v}
 }
 if(s.war){
 batch.title='Call-up';gain(m?'Brawler|Ranger|NBC|Rifleman|Scrounger|Improvised Munitions':'Scout|Fisher|Forager|Scrounger|Frontline Leader|Interrogator')
 batch.report='Mobilised · '+msg;s.history.push([s.age,'The call-up',s.rank,s.home,msg]);s.page++;return
 }
 const i=+s.test?b:a,d1=cast(ak[Math.floor(i/3)],die[s.base[Math.floor(i/3)]]),d2=cast('Skill',die[s.a[i]])
 msg+=' · '+skills[i]+' check ['+d1+', '+d2+']'
 if(m&&!s.served){s.served=true;s.rank='Private'}
 if(s.job===3)s.line=true
 if(Math.max(d1,d2)>=6){
 msg+=' · Promoted';gain(j[3])
 if(m){s.promotions++;s.rank=['Private','Senior private','Corporal','Sergeant','Staff sergeant','Sergeant major'][Math.min(5,s.promotions)];s.cuf=grades[Math.min(4,grades.indexOf(s.cuf)+1)]}
 }
 const yrs=cast('Years',6),term=s.history.length,age=cast('Ageing',8),war=cast('Call-up',8)
 s.age+=yrs;s.reduce=age<term;s.war=war<term
 batch.title='Term '+term+' · '+j[0]
 batch.report=skills[i]+' ['+d1+', '+d2+'] · '+(Math.max(d1,d2)>=6?'PROMOTED':'NO PROMOTION')+(batch.special?' · '+batch.special:'')+'\n'+yrs+' yr · Age '+s.age+(s.reduce?' · Attribute loss':'')+' · '+(s.war?'CALL-UP':'Continue service')
 s.history.push([s.age,j[0],m?s.rank:'Civilian',s.home,msg+' · '+yrs+' yr · Age die '+age+' · Call-up die '+war])
 s.role=j[2];s.weapon=roles[s.role][6];prepare()
}
function halfReloads(){return s.role!==8&&(life()?!career()[5]:[0,3].includes(s.role))}
function loadout(){
 const [type,ammo,mag,rel,rof,damage,crit,range,mod,weight]=weapons[s.weapon]
 const belt=type==='LMG',bow=type==='Bow',military=life()?!!career()[5]:[1,2,4,5,6,7].includes(s.role)
 const arms=[[s.weapon,type,ammo,mag,mag,rel,rof,damage,crit,'—',range,mod,weight,'Combat',power()[2]]]
 const gear=[['Road mask',1,.5,'Combat','Dust filter'],['Water ration',s.water,.5,'Backpack','Clean'],['Field ration',s.food,.25,'Backpack',''],[power()[4],1,0,'Tiny','Origin'],['Aid satchel',s.role===5?s.med:1,.25,'Combat','Personal kit'],[s.extra,1,s.extra==='Field radio'?2:s.extra==='Binoculars'?.5:1,'Backpack',''],['Backpack',1,0,'Combat','']]
 const qty=halfReloads()?Math.ceil(s.ammo/2):s.ammo
 gear.push([belt?'Ammo belt':bow?'Arrow bundle':'Spare magazine',qty,belt?1:.25,'Backpack',ammo+(belt?' · includes loaded belt':'')])
 if(life())gear.push(['Trade rounds',s.cash,0,'Tiny','Currency'])
 if(military)gear.push(['Flak jacket',1,1,'Combat','Torso 1'],['Helmet',1,1,'Combat','Head 1'])
 if(s.role===4)gear.push(['Tool roll',1,1,'Backpack','Vehicle repair'])
 if(s.role===5)gear.push(['Surgical instruments',1,1,'Backpack',''])
 return {arms,gear,pack:true,armTorso:military?'Flak jacket · 1':'',armHead:military?'Helmet · 1':''}
}
function file(){
 const f={...blank(),...loadout(),power:factions[s.origin],nationality:s.community||s.home,role:life()?career()[0]:roleName(s.role),special:s.specials.join(', '),carrier:s.specials.includes('Load Carrier'),CUF:s.cuf,morale:s.morale||s.a[9],status:(life()?!career()[5]:[0,3].includes(s.role))?'Civilian':'Active'}
 for(const k of ['name','age','unit','rank','language','home','call','perm','bio','code','dream','buddy','appearance','turning','ties'])f[k]=s[k]??''
 ak.forEach((k,i)=>f[k]=s.base[i]);skills.forEach((k,i)=>f[k]=s.a[i])
 f.service=s.history.map(([age,t,r,h,msg])=>[(200-s.age+age)+' A.S.',t,r,h,msg])
 f.service.push(['200 A.S.',life()?'Mobilisation':'First posting',s.unit+' · '+s.rank,s.post||s.home,s.ties||'Joined the group at '+(s.post||s.home)+'.'])
 return f
}
function check(){
 if(!s.page&&(!s.name.trim()||!s.home?.trim()||!s.language.trim()))return 'Enter a name, home and language.'
 if(s.page===1){
 const used=[...s.base].reduce((n,g)=>n+grades.indexOf(g)-2,0)
 if([...s.base].filter(g=>g==='D').length>1)return 'Only one attribute can drop to D.'
 if(used!==s.steps)return 'Spend exactly '+s.steps+' increases. Current total '+used+'.'
 if(!life()){
 if(s.a.slice().sort().join('')!=='BCCDDDFFFFFF')return 'Assign one B, two C and three D skills.'
 if(!roles[s.role][3].slice(0,3).includes(s.a.indexOf('B')))return 'The B skill must be one of the three marked skills.'
 }
 }
 if(s.page===2&&!life()&&(!Number.isInteger(+s.age)||+s.age<12||+s.age>100||!s.rank.trim()))return 'Enter an age from 12 to 100 and a rank or civilian title.'
 if(s.page===3&&(!s.code?.trim()||!s.dream?.trim()))return 'Give your character a moral code and a dream.'
}
function render(){
 const r=roles[s.role],origin=power(),m=life(),job=career(),f=file()
 const sel=(i)=>[i,skills[i]],profile=backgrounds[s.origin]
 let a='',b='',next='Continue',prev=true
 switch(s.page){
 case 0:{
 const badge=insignia[s.origin]||(s.origin!=='local'&&s.origin!=='league'?'/devices/'+s.origin+'.webp':'')
 a=field('method','Creation method',['Archetype','Life path'])+'<p>'+(m?'Begin at 18. Roll for childhood, work through career terms and see when your community calls you back.':'Pick one of nine roles. Adjust your training and take a posting.')+'</p>'+field('name','Full name')+field('call','Call sign')+affiliation()+(profile?field('background','Upbringing',[...profile[2].map((v,i)=>[i,v[0]+' · '+v[1]]),[-1,'Custom background']]):'')+field('community','Home community',null,s.home)+field('home','Birthplace · chart or custom')+list('birthplaces',[...new Set([...(profile?.[2]||[]).map(v=>v[1]),...homeList()])])+field('language','Languages')
 const ref=s.origin==='local'?'survivors':s.origin
 b=(badge?'<img alt="" class="badge" src="'+badge+'">':'')+'<h2>'+esc(f.power)+'</h2>'+(profile?'<p class="pencil">'+esc(profile[0])+'</p>':'')+'<p>'+esc(origin[3])+'</p><h3 id="originName">'+esc(s.home)+'</h3><p id="originStory">'+esc(homeStory())+'</p><p class="pencil">Keep this with your papers — '+esc(origin[4])+'.</p>'+'<a target="_blank" rel="noopener" href="/archives#'+encodeURIComponent(ref)+'">Read the file ↗</a>'
 prev=false;break}
 case 1:{
 const y=youth[s.y]
 a=m?'<h2>Childhood · D6 rolled '+(s.y+1)+'</h2><p>'+youthName()+' · '+y[2].split('|')[s.ys]+'</p>'+field('child','First skill · D',y[1].map(sel)):field('role','Archetype',roles.map((v,i)=>[i,roleName(i)+' · '+v[1]]))+'<p>'+r[7]+'</p>'+field('special','Specialty',r[4].split('|').concat(['league','free-ports','banners'].includes(s.origin)?['Boatman']:[]))
 a+='<h2>Attributes · '+s.steps+' increases</h2><p>Start at C. Lowering one to D frees a step. Maximum A.</p><div class="pairs">'+ak.map((k,i)=>grade(i,'base',attrs[k][0],'DCBA'.split(''))).join('')+'</div><p>Spent '+[...s.base].reduce((n,g)=>n+grades.indexOf(g)-2,0)+' / '+s.steps+' · CUF '+s.cuf+'</p>'
 b=m?'<h2>Service terms</h2><p>Each term lasts D6 years. Pick two skill increases and test one for promotion. Each die succeeds on 6 or more.</p><p>After each term, separate D8 rolls below your term count trigger ageing and mobilisation. Your final term is the call-up.</p><p>Starting steps · 2D3 = '+s.steps+'</p><p>Starting service locks your origin and attributes.</p>':'<h2>Skill register</h2><p>One B from ★, two C and three D. Leave the rest blank.</p><div class="pairs">'+skills.map((k,i)=>grade(i,'skill',(r[3].slice(0,3).includes(i)?'★ ':'')+k,['F','D','C','B'])).join('')+'</div>'+btn('preset','Restore role training')
 break}
 case 2:
 if(m){
 prev=false
 a='<h2>'+esc(s.name)+' · '+esc(s.rank)+'</h2>'+summary()+'<h3>Term ledger</h3>'+log()
 if(s.reduce){
 b='<h2>Ageing</h2>'+field('loss','Reduce one attribute',ak.map((k,i)=>[i,attrs[k][0]]).filter(([i])=>s.base[i]!=='D'));next='Apply ageing'
 }else{
 const choices=pool().map(sel)
 b=s.war?'<h2>Call-up · 200 A.S.</h2><p>Choose two distinct skills. Your last career determines your kit.</p>':field('job','Career · term '+s.history.length,careers.map((v,i)=>[i,termName(i)]).filter(([i])=>eligible()[i]))+'<p>'+(job[4]||'Open entry')+(job[5]&&!s.served?' · First military term requires Ranged Combat.':'')+'</p><details><summary>Entry requirements</summary>'+careers.map(c=>'<p>'+c[0]+' · '+(c[4]||'Open')+'</p>').join('')+'</details>'
 b+=field('one','First increase',choices)+field('two','Second increase',choices)+(s.war?'':field('test','Promotion test',[[0,'First skill'],[1,'Second skill']]))
 next=s.war?'Complete call-up':'Roll term'
 }
 }else{
 a=field('age','Age')+field('rank','Rank or civil title')+field('unit','Unit or employer')+field('post','Posting',null,s.home)
 b='<h2>'+roleName(s.role)+'</h2>'+summary()+'<p>'+esc(power()[3])+'</p>'
 }
 break
 case 3:
 prev=!m
 a=(m?field('unit','Unit or employer')+field('post','Posting',null,s.home):'')+note('code','Moral code','What order would you refuse?')+note('dream','Big dream','What would make you put down your pack?')+field('buddy','Buddy · choose now or at the table')+list('team',companions())+field('morale','Highest Command in your unit',Array.from('FDCBA').filter(g=>grades.indexOf(g)>=grades.indexOf(s.a[9])))
 b='<p>'+esc(power()[3])+'</p>'+note('turning','Turning point',profile?.[1]||'Who still holds you responsible?')+note('ties','How you met the group')+note('bio','Family and upbringing')+field('appearance','Identifying marks')
 break
 case 4:{
 const choices=[...new Set([r[6],...[0,3,5,6,8].includes(s.role)?['Sidearm','Hunting rifle']:['Service rifle','Hunting rifle']])]
 a=field('weapon','Primary weapon',choices)+field('extra','Additional issue',[issue[s.origin],'Blanket','Binoculars','Field radio'])+'<h2>Supply rolls</h2><p>Food '+s.food+' · Water '+s.water+' · Permanent rads '+s.perm+'</p><p>These are Eshara issue packs. Agree on a vehicle and shared stores with the group.</p>'
 b='<h2>Quartermaster’s receipt</h2>'+f.gear.map(row=>'<div class="receipt">'+esc(row[0])+' <b>× '+row[1]+'</b></div>').join('')+loads(f)
 break}
 case 5:
 a='<h2>'+esc(s.name)+'</h2><p>'+esc(f.power)+' · '+esc(f.role)+'</p><p>'+esc([f.nationality,f.home,f.unit].filter(Boolean).join(' · '))+'</p>'+summary()+loads(f)+'<p>Hit capacity '+Math.ceil((die[f.STR]+die[f.AGL])/4)+' · Stress capacity '+Math.ceil((die[f.INT]+die[f.EMP])/4)+' · Rads '+f.perm+'</p>'+noteView(f)
 b='<h2>Service record</h2>'+f.service.map(row=>'<p>'+esc(row[0]+' · '+row[1]+' · '+row[2])+'</p>').join('')+'<p>'+esc(s.weapon)+' · '+esc(s.extra)+'</p><p>Public filing saves every tab, including your journal, on the server. Anyone can read it. Only this browser can edit it.</p>'+btn('local','Keep as local draft')
 next='File publicly'
 }
 if(m&&s.page===0&&!s.rolled)next='Roll childhood'
 if(s.page===3&&!s.food)next='Roll issue'
 if(m&&s.page===2&&!s.reduce&&!s.war)b+='<p>Promotion requires 6+ on either die. Ageing and call-up trigger below '+s.history.length+'.</p>'
 dlg.innerHTML='<div class="intop">PERSONNEL OFFICE　 /　 200 A.S. '+btn('pause','Save & close')+'</div><div class="steps">'+names.map((n,i)=>'<span class="'+(s.page===i?'here':'')+'">0'+(i+1)+' '+n+'</span>').join('')+'</div><div class="forms"><div class="leaf">'+a+'</div><div class="leaf">'+b+'</div></div><div class="bottom">'+btn('reset','Restart')+(prev?btn('back','Back'):'')+'<output role="alert"></output>'+btn('next',next+' ›')+'</div>'
 save()
}
function noteView(f){return '<p class="pencil">'+esc(f.dream)+'</p>'}
function loads(f){
 const limit=die[f.STR]+(f.carrier?4:0)
 return ['Combat','Backpack'].map((k,i)=>{
 const n=f.gear.reduce((sum,v)=>sum+(v[3]===k?v[1]*v[2]:0),i?0:f.arms[0][12])
 return '<p>'+k+' '+n+' / '+limit+(n>limit?' · Over limit — redistribute after filing':'')+'</p>'
 }).join('')
}
function warn(msg){dlg.querySelector('output').textContent=msg}
dlg.oninput=e=>{
 const k=e.target.dataset.f
 if(!k||e.target.tagName==='SELECT')return
 s[k]=e.target.value
 if(k==='home'){
 dlg.querySelector('#originName').textContent=s.home
 dlg.querySelector('#originStory').textContent=homeStory()
 }
 save()
}
dlg.onchange=e=>{
 const k=e.target.dataset.f,v=e.target.value
 if(!k)return
 if(k==='home')return
 if(e.target.tagName!=='SELECT')return
 if(k.startsWith('base')){const a=[...s.base];a[+k.slice(4)]=v;s.base=a.join('')}
 else if(k.startsWith('skill'))s.a[+k.slice(5)]=v
 else if(k==='special'){s.special=v;s.specials=[v]}
 else s[k]=['job','role','one','two','test','loss','child'].includes(k)?+v:v
 if(k==='origin'||k==='background'){
 if(k==='origin'){s.background=backgrounds[s.origin]?0:-1;s.extra=issue[s.origin];s.language=posts[s.origin][1]}
 const p=power(),v=current()
 if(v||k==='origin'){s.community=v?.[0]||'';s.home=v?.[1]||nodes[p[0]][2];s.unit=p[2]}
 if(k==='origin'&&s.special==='Boatman'&&!life()&&!['league','free-ports','banners'].includes(s.origin)){s.special=roles[s.role][4].split('|')[0];s.specials=[s.special]}
 }
 if(k==='role'||k==='method'){preset();s.lifePrepared=false;s.age=life()?18:24}
 if(k==='job')prepare()
 render()
}
async function complete(pub){
 if(!await finishFile(file(),pub))return
 dlg.close();try{localStorage.removeItem(key)}catch{};s=null
}
dlg.onclick=async e=>{
 const action=e.target.closest('button')?.dataset.act
 if(!action)return
 if(action==='pause'){save();dlg.close();return}
 if(action==='reset'){if(!await ask('Discard this unfinished intake and start over?'))return;start()}
 if(action==='preset')preset()
 if(action==='back')s.page--
 if(action==='local')return complete(false)
 if(action!=='next'){render();dlg.scrollTop=0;sound();return}
 if(s.page===5)return complete(true)
 intakeRoll()
}
// Run against a copy to discover required dice. Only commit a complete throw.
function intakeRoll(){
 const original=s
 const values=original.pendingRoll||{}
 function resolve(){
 s=structuredClone(original)
 delete s.pendingRoll
 batch={dice:[],values}
 const error=applyStep()
 if(error){s=original;warn(error);return}
 if(batch.dice.length){
 s=original
 return batch
 }
 render();dlg.scrollTop=0
 return batch
 }
 const plan=resolve()
 if(!plan)return
 if(!plan.dice.length){sound();return}
 tray(plan,([key,n,allowed])=>{
 const value=allowed?allowed[roll(allowed.length)-1]:roll(n)
 values[key]=value
 original.pendingRoll=values;save()
 return value
 },resolve,sound,values)
}
function applyStep(){
 {
 const why=check();if(why)return why
 if(s.page===3&&!s.food){
 s.food=cast('Food',6);s.water=cast('Water',6);s.perm=cast('Rads',6);s.ammo=cast('Reloads',6)
 if(life())s.cash=cast('Currency',6)
 if(s.role===5)s.med=cast('Aid kits',6)
 batch.title='Quartermaster'
 batch.report='Food × '+s.food+' · Water × '+s.water+' · Permanent rads '+s.perm+'\nReloads × '+loadout().gear[7][1]+(halfReloads()?' (half roll, rounded up)':'')+(s.med?' · Aid kits × '+s.med:'')+(s.cash?' · Trade rounds × '+s.cash:'')
 }
 if(s.page===3&&s.role===5&&!s.med){s.med=cast('Aid kits',6);batch.title='Medical stores';batch.report='Aid kits × '+s.med}
 if(s.page===0&&life()){
 if(!s.rolled){
 s.rolled=cast('Growth I',3)+cast('Growth II',3)
 s.y=cast('Childhood',6)-1;s.ys=cast('Specialty',6)-1
 batch.title='Early years'
 batch.report=youthName()+' · '+youth[s.y][2].split('|')[s.ys]+'\n'+s.rolled+' attribute increases available.'
 }
 s.steps=s.rolled
 if(!s.lifePrepared)s.base=['BBCC','ABCC','AACC','AABC','AABB'][s.steps-2]
 s.lifePrepared=true;s.child??=youth[s.y][1][0];s.cuf='D';s.a=skills.map(()=> 'F');s.specials=[]
 }else if(s.page===0)s.steps=3
 if(s.page===1&&life()){
 s.rank='Civilian';s.age=18;s.promotions=0;s.a[s.child]='D';s.specials=[youth[s.y][2].split('|')[s.ys]]
 s.history=[[18,youthName(),'Civilian',s.home,skills[s.child]+' D · '+s.specials[0]]]
 prepare()
 }
 if(s.page===2&&life()){
 if(s.reduce){
 const a=[...s.base];a[s.loss]=grades[grades.indexOf(a[s.loss])-1];s.base=a.join('')
 s.history.at(-1)[4]+=' · '+ak[s.loss]+' reduced';s.reduce=false;prepare()
 }else{
 const msg=advance();if(msg)return msg
 s.loss=[...s.base].findIndex(g=>g!=='D')
 if(s.loss<0)s.reduce=false
 }
 }else s.page++
 if(s.page===3&&(!s.morale||grades.indexOf(s.morale)<grades.indexOf(s.a[9])))s.morale=s.a[9]
 }

}
return ()=>{
 if(!s)try{s=JSON.parse(localStorage.getItem(key))}catch{}
 if(!s)start()
 if(s.background==null)s.background=-1
 render();dlg.showModal();sound('drawer');if(s.pendingRoll)intakeRoll()
}
}
