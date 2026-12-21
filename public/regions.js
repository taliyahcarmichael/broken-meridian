// Coordinates are survey kilometres. Political claims describe specific places.
// Station groups below are a gazetteer, never a polygon of sovereign territory.
const districts=[
 ['brasswell','Brasswell Basin',314,435,610,[3,25,26,27,5],'The exchange rules on freight. The six households draw the water. Veskar wants a filling station and the railway wants half the flow. The only armed party here holds a deed to the rails.','Trace the cart track past Siding Farm to West Spring. A flood at Ferry Steps leaves the northern road open only to foot traffic.','present'],
 ['vardess','Varda’s Road',-620,374,1080,[23,24,15],'Imperial pay and recovery crews reach Return Post. East of the post, a dispatch key buys a hearing at the next kitchen. A driver still needs local help to get home.','The court and its workshops depend on eastbound freight and water from the Bell aquifer. A patrol can cover more ground than the mechanics who keep it moving.','vardessia'],
 ['veskar','Six Decks',505,655,680,[4,6,0],'Veskar’s parliament governs the six grounded carriers. Outer settlements have a seventh voice when the water train is at issue. Low Cairn sells salvaged metal on its own account.','Follow the rail north to Damar or west to Brasswell. A city with dry tanks can bid for the spring without owning the road to it.','seventh-seat'],
 ['north','Northern Road',546,-731,3020,[2,1,19,20,14],'Damar’s tank keys belong to one family. Farther north, settlements burned two stations for heat. The 194 convoy orders remain sealed. Patrol reports disagree over who escorted it.','Grey Watch is seasonal. Beyond its antenna, carry everything needed for the return journey. The ice field has no verified resupply.','sealed-load'],
 ['scar','Gate Country',835,606,900,[7,30,8,12],'The gate keepers can close a crossing. Their writ ends at the road. The imperial bridge crew and the pilgrims both claim priority for the wounded.','Fill cans at Third Cistern. Signal loss near the Scar makes an agreed meeting place more useful than a radio schedule.','meridian'],
 ['sava','Sava Roads',1270,420,780,[10,9,11,13],'The charter court issues warrants on the quay. The Eastern League answers distress calls offshore. A pilot can fulfil one duty and be arrested for it under the other.','The patrol road runs inland through Narim. A clan receipt issued there is only as good as the crew that signed it.','free-ports'],
 ['south','The Brine Road',765,2530,1640,[31,21,22],'The public line from the ninth intake serves the southern settlements. Marrow’s printers sell a fresh map after each flood. Private wells and Kharadi homes are omitted.','Pay for water at the far end of the pipe. The weight leaving the intake is rarely the weight a carrier can deliver.','kharadi'],
 ['cinder','Cinder Wash',-1590,480,1350,[16,15],'The refinery trades with the western works. The night crews decide when loading stops. A Korel purchase order carries little weight when the flame turns white.','Drivers waiting out the storm share the road with the Bell Rock relay teams. The route east is a chain of contracts.','industrial'],
 ['banks','Lantern Passage',2910,480,1550,[17,18],'Keepers answer for the marked lights. No house admits to tending the extra lamp seen in fog. Pilots from Sava disagree about where they first saw it.','Return weather instruments to Haven for fuel. A rescue flag promises assistance, never immunity from the harbour court.','league'],
 ['korel','The Nine Works',-11000,-2950,1300,[28],'Korel sets quotas for the works. A yard that misses two deliveries loses its vote. The extent of the other eight yards has yet to be surveyed.','The coal seam lies west of the main yard. Winter ice can sever the grain trade long before the furnaces cool.','industrial'],
 ['ilyat','The High Houses',10500,-2400,1150,[29],'Ilyat keeps the register and the keys. Outlying houses recognise a prescription from the observatory while retaining a vote over the opening of the sealed library.','The last bridge limits the size of every load. A sick traveller and a replacement pump must both cross it.','synod']
];
const localRule=[
 'Quarry families · independent','Observatory watch · local','Depot household · independent','Exchange court · independent','Republic of Veskar · seat','Railway stewards · independent','Salvage camp · independent','Pass keepers · shared crossing','No standing authority','Garrison · allegiance unverified','Free Ports · charter harbour','Market council · clan contracts','Emergency ground · unattended','Relay staff · local','No standing authority','Relay crew · local','Refinery crews · trade pact','League rescue watch','Weather crew · local','Seasonal watch','Unoccupied ice','Water works · local','Caravan market · independent','Vardessian Empire · seat','Imperial recovery limit','Household tenure · disputed access','Filling rights contested','Ferry household · independent','Iron Republic · seat','Ilyan Theocracy · seat','Pilgrim keepers · local','Water works · disputed allocation'
];
const claims=[
 // Each inked area follows a defensible core or a negotiated corridor.
 ['reach','Vardessian escorts',[[-923,340],[-726,309],[-592,313],[-498,274],[-367,308],[-389,388],[-540,374],[-701,439],[-845,509]]],
 ['seat','Vardess',[[-936,375],[-892,314],[-805,337],[-750,369],[-765,428],[-831,476],[-926,443]]],
 ['reach','Veskar water convoys',[[308,402],[401,420],[470,436],[544,500],[519,582],[430,525],[377,471],[306,451]]],
 ['seat','Six carriers',[[466,518],[523,474],[581,497],[611,559],[564,614],[494,598],[470,559]]],
 ['dispute','Spring claims',[[202,428],[234,392],[281,381],[305,401],[292,439],[259,481],[211,467]]],
 ['reach','Northern fuel contracts',[[353,124],[425,112],[517,204],[601,243],[624,315],[554,334],[475,245],[390,210]]],
 ['seat','Charter quays',[[1262,310],[1288,323],[1302,351],[1286,388],[1255,403],[1227,375],[1233,332]]],
 ['reach','Harbour patrol',[[1234,307],[1269,351],[1236,458],[1161,514],[1184,423],[1183,337]]],
 ['dispute','Ninth supply line',[[915,2198],[963,2184],[995,2265],[982,2348],[927,2359],[913,2280]]],
 ['reach','Winter stores',[[-11390,-3090],[-11164,-3117],[-10960,-3041],[-10820,-2910],[-10997,-2835],[-11205,-2960],[-11368,-2937]]],
 ['seat','Korel',[[-11101,-2972],[-11033,-3050],[-10922,-3009],[-10898,-2918],[-11001,-2868],[-11094,-2903]]],
 ['seat','Ilyat',[[10445,-2469],[10541,-2470],[10580,-2385],[10529,-2323],[10435,-2365]]],
 ['reach','Ward circuit',[[10482,-2370],[10566,-2380],[10622,-2254],[10578,-2130],[10510,-2102],[10547,-2240]]]
];
const trails=[
 [23,[-735,376],[-615,363],[-550,318],24],
 [24,[-202,386],[15,342],[161,370],27,3,25,26],
 [2,[495,236],1,[487,-220],[387,-635],[541,-963],19],
 [4,[613,646],7,[696,786],30],
 [9,[1154,305],10,[1196,492],11],
 [11,[1092,896],[973,1480],[1047,1770],31,21,[810,2540],[588,2690],22],
 [28,[-11120,-3022],[-11300,-3000]],
 [29,[10592,-2244],[10535,-2122]]
];

// Second ground register. Each station keeps its own rights and obligations.
const holdings={};
const enclaves={};
(()=>{
function settle(area,key,x,y,name,type,authority,story){
 const id=nodes.length;
 nodes.push([x,y,name,type,story]);
 localRule[id]=authority;
 holdings[id]=key;
 districts.find(d=>d[0]===area)[5].push(id);
 return id
}
districts.push(['sound','The Hook Sound',3060,550,1280,[],'Three crews hold separate stretches of the eastern shore. They meet at Hull Court to ransom prisoners and settle salvage shares. A safe conduct signed by one captain expires at the next landing.','From Red Slip a foot track runs uphill to the court. The southern track ends at a smokehouse where crews exchange fresh water for a share of the catch.','banners']);
const works=settle.bind(null,'korel','industrial'),house=settle.bind(null,'ilyat','synod'),clan=settle.bind(null,'sound','banners'),port=settle.bind(null,'sava','free-ports'),market=settle.bind(null,'south','kharadi'),road=settle.bind(null,'vardess','vardessia');
const store=works(-11300,-3000,'Rime Yard','Winter stockyard','Iron Republic · stores committee','Families live above the salt sheds. The committee has enough coal to heat the dormitories or keep the points clear until thaw. The night shift has begun cutting up empty wagons for fuel.');
const scale=works(-11120,-3022,'Weighbridge','Rail settlement','Iron Republic · freight audit','A public balance stands between the school and the weighhouse. Last month the children weighed a sealed bread wagon twice and found a difference of eleven sacks. The train guard still draws his pay.');
const kiln=works(-10980,-3280,'Orvek','Refractory works','Iron Republic · kiln council','Orvek fires the bricks that line the southern furnaces. A cracked chimney has filled the workers’ cisterns with grit. The council is offering a winter ration to anyone who can climb it.');
const mill=works(-10690,-3080,'Dren Mill','Rolling mill','Iron Republic · rolling crews','The crews roll plate for water tanks by day. At night they make narrow rail for a village line the council voted down. The missing steel appears in the books as scale.');
const wash=house(10592,-2244,'Lower Wash','Laundry settlement','Ilyan Theocracy · washing order','Two streams turn the paddles. The upper channel washes dressings and the lower one washes the clothes of the dead. A landslip joined them three days ago. The order has recalled every clean bundle.');
const ward=house(10535,-2122,'Nera House','Road hospital','Ilyan Theocracy · ward readers','Patients pay for a bed by tending the next arrival. A convoy of blinded quarrymen has left the ward short of hands. The readers have opened their private rooms to volunteers.');
const lens=house(10210,-2430,'Silen','Lens cutters','Ilyan Theocracy · glass chapter','Every household keeps a tray of ground glass beneath a damp cloth. The best discs go to Ilyat. A scratched one can buy a family a year of clean water from a survey crew.');
const bell=house(10335,-2650,'The Quiet Stair','Bell station','Ilyan Theocracy · calendar house','When both moons disappear into blowing dust, runners carry the hour down the stair. The last two runners arrived together with orders to start the fast on different days.');
const slip=clan(3025,400,'Red Slip','Careening yard','Pirate Clans · Red Slip crew','The yard winches damaged boats across greased sleepers. A captain who cannot pay leaves a crew member behind to work the debt. Half the town arrived that way.');
const court=clan(3170,510,'Hull Court','Ransom market','Pirate Clans · seasonal truce','Prisoners call their names through a speaking tube cut into a wreck. A clerk on the far side checks each voice against a list of missing sailors. This season someone is buying the lists.');
const smoke=clan(3100,910,'Nine Racks','Fishing settlement','Pirate Clans · southern families','Fish smoke hangs in the roof beams through winter. The families feed crews under a standing bargain. Any boat that misses the spring rescue muster loses its berth for a year.');
const rope=clan(3130,200,'Long Walk','Ropewalk','Pirate Clans · tow crews','Children carry bobbins down the old sea wall while adults twist salvage cable into tow lines. A blue strand means the rope has already parted once under load.');
const toll=port(1196,492,'Dry Customs','Caravan station','Free Ports · charter inspectors','Inspectors weigh fish at dawn before the heat takes its share. Two scales stand side by side. Carters may choose either one, provided they accept the same scale on their return.');
const quay=port(1295,400,'Lime Quay','Caulking yard','Free Ports · elected quay bench','The yard sells lamp oil in bottles sealed with chalk. Since the last convoy sank, the bench has kept a sample from every batch under lock in the schoolroom.');
const distill=port(1355,640,'White Kettles','Distillery town','Free Ports · water charter','A mile of cooling pipe feeds the public taps. The charter reserves the first hour of every boil for residents. Sailors have begun renting beds by the hour.');
const salt=market(810,2540,'Split Salt','Seasonal exchange','Kharadi · market stewards','Traders break each block in front of the buyer. Good salt rings clean. Last week a hollow block split open on a roll of imperial journey papers, all bearing the same name.');
const shade=market(588,2690,'Seven Awnings','Caravan court','Kharadi · seven host families','Each awning shelters a public scale and a seat for a witness. When the last awning comes down, outstanding debts travel to Marrow in a sealed leather case.');
const jar=market(680,2850,'Jar Field','Potters’ camp','Kharadi · kiln households','The potters bury their jars to the neck overnight. By morning a dark ring marks any that leak. Broken jars go into the roadbed, where the patterns tell returning traders who worked here last.');
const harness=road(-735,376,'Trace End','Harness workshops','Vardessian Empire · remount office','The old parade ground is cut into drying lanes for leather. The remount office pays by the finished pair. Widows keep a shelf of unmatched boots for men who come home on crutches.');
const span=road(-615,363,'Trestle','Bridge settlement','Vardessian Empire · bridge guard','The bridge guard measures the sag with a string and a lead button. At two fingers the wagons unload. At three the wounded cross on doors taken from the barracks.');
const oven=road(-550,318,'Rusk','March bakery','Vardessian Empire · column stores','Each loaf carries the number of its column. A patrol found fresh bread stamped for a regiment struck from the roll forty years ago. The bakers say the old irons still work.');
trails[0]=[23,harness,span,oven,24];
trails[4]=[9,[1154,305],10,toll,11];
trails[5].splice(-3,2,salt,shade);
trails[6]=[28,scale,store];trails[7]=[29,wash,ward];
trails.push([scale,kiln,[-10860,-3195],mill,28],[29,bell,lens,29],[rope,[3175,300],slip,court,[3170,715],smoke],[10,[1284,373],quay,[1290,520],[1310,612],distill,11],[shade,jar,22]);
function enclave(id,r){
 const [x,y,title]=nodes[id];
 enclaves[title]=[id===24?'vardessia':holdings[id]];
 claims.push(['seat',title,[[-1,-.2],[-.45,-.84],[.4,-1],[.94,-.38],[.75,.63],[-.18,.88],[-.95,.51]].map(([a,b])=>[x+a*r,y+b*r])])
}
for(const id of [store,kiln,mill,ward,lens,bell,slip,court,smoke,rope])enclave(id,38);
for(const id of [wash,scale,span,oven,salt,shade,jar,24])enclave(id,19);
for(const id of [toll,quay,distill])enclave(id,10);
claims.push(['reach','Furnace rail',[[-11153,-3030],[-11017,-3325],[-10852,-3242],[-10636,-3090],[-10965,-2902],[-11008,-2976],[-10779,-3084],[-10963,-3226],[-11096,-3004]]],
 ['reach','Reader circuit',[[10155,-2390],[10312,-2709],[10552,-2420],[10463,-2385],[10345,-2592],[10276,-2452],[10472,-2432],[10490,-2364]]]);
enclaves['Furnace rail']=['industrial'];enclaves['Reader circuit']=['synod'];
})();

// Overseas register. The first station is the regional survey reference.
const overseas=[],regionalSeals=[];
(()=>{
const iron='industrial',ilyan='synod',ports='free-ports',clans='banners',local='local';
const names={[iron]:'Iron Republic',[ilyan]:'Ilyan Theocracy',[ports]:'Free Ports',[clans]:'Pirate Clans',local:'Independent'};
function survey(continent,id,title,key,report,warning,rows,shape,road){
 const posts=rows.map(([x,y,name,type,story,owner=key,r=42])=>{
  const i=nodes.push([x,y,name,type,story])-1;
  holdings[i]=owner;localRule[i]=names[owner]+' · '+type;
  if(owner!==local){
   enclaves[name]=[owner];
   claims.push(['seat',name,[[-1,-.26],[-.58,-.86],[.22,-1],[.96,-.47],[.78,.55],[.05,.88],[-.78,.61]].map(([u,v])=>[x+r*u,y+r*v])]);
  }
  return i
 });
 const xs=rows.map(a=>a[0]),ys=rows.map(a=>a[1]),mid=a=>(Math.min(...a)+Math.max(...a))/2;
 const span=Math.max(1150,(Math.max(...xs)-Math.min(...xs))*1.65,(Math.max(...ys)-Math.min(...ys))*1.95);
 districts.push([id,title,mid(xs),mid(ys),span,posts,report,warning,key]);
 overseas.push({continent,id,key,posts});
 regionalSeals.push([posts[0],key]);
 enclaves[title]=[key];claims.push(['reach',title,shape]);
 for(const line of road)trails.push(line.map(v=>Number.isInteger(v)?posts[v]:v));
}
const west=survey.bind(null,'Vostara'),east=survey.bind(null,'Arkhavia');
west('coal','The Oren Seam',iron,'Korel keeps a winter reserve here beneath a roof of spoil. The pit committees send delegates by the last train before the freeze.','The siding at Toll House belongs to the valley. A coal warrant buys no food there.',[
 [-10860,-5360,'Oren Deep','Pit council','Miners keep a second tally in chalk under the bathhouse benches. It includes the boys who carry lamps and disappear from the official count.',iron,112],
 [-11240,-5540,'Blue Cage','Hoist village','A snapped cable stranded thirty families below. They now send up requests by tapping the water main.'],
 [-10640,-5630,'Lampwick','Oil press','The press renders fat from the winter catch. An extra hour of lamplight costs a household a spoonful of supper.'],
 [-10730,-5050,'Melte','Rail head','Steam from the shunting engines thaws the communal wash trough. A missed train leaves shirts standing upright in ice.'],
 [-11160,-5130,'Toll House','Valley assembly','A stolen weigh ticket gives the assembly a claim to three wagons of coal. The driver is asking for sanctuary.',local]
],[[-11350,-5620],[-10580,-5790],[-10490,-5500],[-10650,-4900],[-10840,-4950],[-11050,-5320],[-11320,-5420]],[[1,0,2],[4,0,3]]);
west('locks','The Furnace Locks',iron,'Three pumping towns keep the old ore canal wet. The Republic holds the machinery while the tow families own the banks.','At low water the lockmaster gives hospital barges first passage. A blue flag means the towpath is flooded.',[
 [-12500,-1130,'Olt Lock','Canal headquarters','Every lock cycle costs the lower ward a cistern of water. The tally hangs over the public pump.',iron,105],
 [-12880,-1270,'Clinker','Slag cutters','Cutters open old slag heaps for trapped nickel. Their best seam runs directly beneath the infirmary.'],
 [-12130,-890,'Downwater','Pump barracks','Pump crews sleep beside the flywheel. Their foreman can tell which bearing needs grease through his pillow.'],
 [-12310,-1390,'The Tins','Packing houses','Every tin carries the fingerprint of the worker who closed it. A batch of spoiled meat bears the print of a dead woman.'],
 [-12730,-780,'Reed End','Tow families','The ferrymen carry children to school for free. Armed travellers pay double and sit facing the bank.',local]
],[[-13000,-1390],[-12270,-1510],[-12010,-950],[-12150,-740],[-12500,-980],[-12950,-1110]],[[1,0,2],[3,0,4]]);
west('pale','Pale Strait Customs',ports,'The charter towns buy Vostaran coal by the dry ton. Republic weighers work inland and challenge every wet shipment.','The freight road forks at Weavers. Take the upper branch when the salt pans flood.',[
 [-7360,1000,'Port Iven','Charter harbour','The quay clock stops when fog closes the channel. A docker serving a sentence in working hours has been here eleven years.',ports,27],
 [-7700,830,'Weavers','Net lofts','The lofts are full of new nets cut to the dimensions of stretcher beds. The harbour board denies ordering them.'],
 [-7600,1280,'Salt Step','Brine pans','Workers wear thick wooden soles. Valuable white flakes collect on the undersides by evening.'],
 [-8050,970,'Rivet Exchange','Coal inspectors','Coal samples are kept in sealed jars. A broker pays children to switch the labels during shift change.',iron,70],
 [-7870,1450,'Last Lintel','Road commune','The only stone doorway left in town frames a public noticeboard of missing carters.',local]
],[[-7840,790],[-7470,800],[-7360,980],[-7490,1210],[-7550,1380],[-7700,1290]],[[3,1,0],[1,2,4]]);
west('table','South Table',iron,'A chain of copper towns sends cable north in guarded batches. The southern wells elect their own watch and ration outsiders by the cup.','Do not follow the poles beyond Saint Wire. The old cable runs straight over a collapsed gallery.',[
 [-9240,2700,'Daska','Copper exchange','Wire offcuts pass for small change. A length from wrist to elbow buys one night under cover.',iron,115],
 [-9580,2380,'Green Run','Ore washers','Blue runoff killed the last pack team. The washers now haul their drinking water uphill from a covered shaft.'],
 [-8900,2460,'Saint Wire','Cable station','The operators whisper the names of missing men into a dead line before the noon test. Yesterday someone answered.'],
 [-9410,2990,'Dull Hammer','Toolmakers','Metalworking stops during the afternoon heat. Quiet hours belong to apprentices learning letters on copper scraps.'],
 [-8850,3060,'Mouthwell','Well council','Each resident owns a numbered cup. The council has just found thirty copies of the oldest number.',local]
],[[-9720,2320],[-9550,2220],[-8820,2340],[-8780,2540],[-9250,2850],[-9350,3130],[-9530,3000]],[[1,0,2],[0,3,4]]);
west('wreck','The Wreck Coast',clans,'Wreck crews hold two sheltered inlets. Inland families lease them a road in exchange for passage out during the winter storms.','A white oar hung across the track suspends the lease. Travellers must negotiate with each crew separately.',[
 [-14820,-1190,'Keel Gate','Salvage court','A hull divided at auction must be marked with a line from stem to stern. Last year two crews bought different halves of the same engine.',clans,46],
 [-14810,-1440,'Copper Beach','Diving camp','Divers share a single air pump. Their widows hold the tally of minutes owed to each household.',clans,30],
 [-14780,-890,'Gull Stairs','Cliff landing','Children on the upper steps identify boats by the rhythm of their pumps. They ring a cracked bell for strangers.'],
 [-14460,-1030,'Pitch House','Tar boilers','The yard seals leaking hulls on credit. Each debtor leaves a hatch cover painted with the name of a relative.'],
 [-14200,-1310,'West Cut','Road families','A stone in every kitchen wall bears the name of a boat obliged to take that family to safety.',local]
],[[-14850,-1520],[-14690,-1430],[-14320,-1060],[-14480,-950],[-14800,-800],[-14860,-1110]],[[1,0,2],[0,3,4]]);
east('winter','The Winter Dial',ilyan,'Northern observatories keep the storm calendar. Their readers can order the refuge doors opened even when stores run low.','The beacon road turns south at Sleet House. Follow the low poles in blowing snow.',[
 [11960,-5080,'Velis','Northern observatory','The junior reader has recorded a noon shadow a thumb too long for six weeks. Her predecessor left the same figures scratched beneath the sill.',ilyan,115],
 [11630,-5390,'Sleet House','Winter refuge','Every visitor must bring in one block of clean snow. The keepers melt it over the dormitory stove.'],
 [12260,-5350,'White Drum','Storm watch','A drum of stretched hide carries farther than a voice in the wind. Two beats mean the road is closed behind you.'],
 [12370,-4770,'Tallow Gate','Candle works','Each lamp burns exactly one watch. A run of short candles has thrown the whole guard rotation out.'],
 [11660,-4810,'Drift Court','Sledge families','The families have impounded a relief sledge after recognising their own missing dogs in the harness.',local]
],[[11520,-5500],[12300,-5470],[12510,-4750],[12260,-4660],[11840,-5010],[11550,-5290]],[[4,1,0,2],[0,3]]);
east('cedar','The Cedar Fold',ilyan,'A narrow stand of clean timber supports three saw benches. The chapter issues cutting rights. The valley families decide which logs leave.','Carters burn a shaving at the gate. A green flame sends the whole load back to the forest.',[
 [7940,980,'Ressa','Timber chapter','A public book gives every standing tree a number. The last page lists stumps still drawing a guard ration.',ilyan,88],
 [7590,810,'Sawpit','Mill village','The great saw runs on a tread wheel. When the teams fell sick, the mill hired men by the turn.'],
 [8250,690,'Grey Veil','Forest quarantine','Inspectors hang a strip of white linen from every returning cart. A brown stain earns six nights outside the fence.'],
 [8120,1270,'Six Roots','Orchard families','Six households share a sheltered orchard. They keep their seed in a locked box at the graveyard to discourage collectors.',local],
 [7720,1350,'Char Hearth','Charcoal camp','Fine carbon from the lowest kiln goes to mask makers. The workers themselves have been waiting for filters since spring.']
],[[7460,810],[8310,570],[8340,850],[7950,1110],[7810,1460],[7600,1370],[7720,980]],[[1,0,2],[0,4,3]]);
east('gulf','Westward Lamps',ports,'The Free Ports maintain a timber port on the Azur Sea. The relief house above the quay answers to Ilyat.','The quarantine road uses the high saddle. The chapter can close it even while the harbour remains open.',[
 [5020,1100,'Ossa Roads','Charter pier','The pier floats on sealed fuel tanks. A salvage claim on the tanks could leave the whole town without a landing.',ports,25],
 [5220,820,'Long Spar','Mast yard','Carpenters cut away the outer growth of every trunk. The discarded timber heats the washhouse all winter.'],
 [5330,1310,'Bale Court','Cargo tribunal','Two sets of weights hang from the rafters. The smaller set is used only when settling compensation for lost fingers.'],
 [5690,1040,'Hearth of Il','Relief house','Patients surrender their papers for delousing. An army clerk has offered the washer a silver tooth for every name.',ilyan,66],
 [5570,700,'Kesh Hollow','Cartwrights','The wheelwrights cut a second groove into every hub to carry a spare bearing through the pass.',local]
],[[5000,1060],[5190,680],[5400,910],[5440,1380],[5170,1400],[5050,1200]],[[4,1,0,[5180,1200],2,3]]);
east('red','The Red Steps',ilyan,'Relief houses keep a chain of covered cisterns across the southern escarpment. Armed collectors have begun following their water wagons.','The old descent at Red Mouth is closed. Take the stair through the lime yards and refill before dusk.',[
 [11450,4550,'Arel Stair','Southern chapter','The chapter reserves one stair in seven for stretcher teams. Porters have carried an empty litter up it every morning since the levy began.',ilyan,113],
 [11130,4240,'Red Mouth','Closed pass','A rockfall exposed an old station platform. The waiting room is full of suitcases with the locks neatly removed.'],
 [11830,4370,'Lime Court','Mortar yards','Lime burns leave the workers with pale fingertips. The reader has waived the requirement to sign by thumbprint.'],
 [11620,4880,'Deep Measure','Cistern house','The keeper measures depth with a knotted cord. Three knots have been moved since the last inspection.'],
 [11020,4800,'Ash Goats','Herders’ council','The herders turn out a single animal ahead of the flock. If it refuses the scrub, the council moves camp before nightfall.',local]
],[[11000,4180],[11910,4240],[11970,4470],[11700,5010],[11490,4930],[11310,4530]],[[1,[11540,4140],2,0,3],[4,0]]);
east('breakers','The East Breakers',clans,'Three captains split the coast by tide. The crew on watch collects pilot fees and must recover survivors before touching the cargo.','The coast road passes through the yards. A salvage receipt is honoured only until the next change of watch.',[
 [14980,4400,'Split Bell','Pilot crews','Half the bell hangs on shore and half aboard the watch boat. The harbour recognises a distress call only when both halves sound.',clans,49],
 [14790,4100,'Low Teeth','Reef fishers','The reef yields fish at low water and scrap brass after a storm. A diver recently brought up an entire drawer of medals.'],
 [14940,4690,'Strand Mill','Breaker yard','Two grounded hulls drive the winches. One still has a working galley that feeds every prisoner on the beach.'],
 [14590,4520,'Crooked Loft','Sail loft','The cutters stitch small pockets into the hems of sails. Freed prisoners find their letters there on the voyage home.'],
 [14310,4270,'High Run','Hill militia','The hill road is held by former convoy guards. They accept payment in lamp oil and refuse all three captains entry.',local]
],[[14680,4040],[14800,4070],[15030,4360],[14990,4790],[14510,4570],[14600,4310]],[[1,[14770,4340],0,2],[0,3,4]]);
survey('Leewards','assize','The Floating Assize',ports,'The harbour court is wintering off the Leewards. Its clerks hear claims from every charter port, including claims against the court itself.','A summons includes the price of the crossing. Anyone asking for a second fare is working for the brokers.',[
 [-9860,6770,'Vey Landing','Court anchorage','The judges sleep aboard ship. Each morning a child draws lots to decide which boat will carry them ashore.',ports,45],
 [-10130,6610,'Scale House','Weights office','A locked room contains the lead weights of seven ports. One bears teeth marks from a hearing over counterfeit metal.'],
 [-10330,6940,'Petition Hill','Hostel families','Families rent their front steps to petitioners who need a place in the queue. Chalk numbers wash away in heavy rain.',local],
 [-9900,7110,'Drift Dock','Floating repairs','A row of patched pontoons can lift a cutter clear of the sea. The yard keeps one empty for the hospital launch.'],
 [-10550,7260,'Oar Bank','Boatbuilders','An oar from this yard carries the maker’s height in brass pins. A lost crew can use it to measure a hull for repairs.']
],[[-10200,6520],[-9830,6700],[-9800,7220],[-10620,7360],[-10530,7160],[-10080,6990]],[[1,0,3,4],[1,2,4]]);
})();
// Long-haul corridors between district surveys. Bends are estimates.
trails.push([56,[-10800,-4190],34],[32,[-11190,-2330],[-11800,-1840],61],[60,[-10800,-660],[-9710,240],66],[66,[-8390,1600],70],[62,[-13620,-960],77],
 [81,[11800,-3720],[11150,-3200],39],[38,[9140,-1410],[8770,-250],85],[89,[6650,890],84],[86,[9410,2680],[10320,3840],94],[95,[13100,4000],102]);
