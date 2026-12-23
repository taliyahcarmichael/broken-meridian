// Coordinates are survey kilometres. Political claims describe specific places.
// Station groups below are a gazetteer, never a polygon of sovereign territory.
const districts=[
 ['brasswell','Brasswell Basin',314,435,610,[3,25,26,27,5],'The exchange rules on freight. The six households draw the water. Veskar wants a filling station and the railway wants half the flow. The only armed party here holds a deed to the rails.','Trace the cart track past Siding Farm to West Spring. A flood at Ferry Steps leaves the northern road open only to foot traffic.','present'],
 ['vardess','Varda’s Road',-620,374,1080,[23,24,15],'Black Eagle pay and recovery crews reach Return Post. East of the post, a dispatch key buys a hearing at the next kitchen. A driver still needs local help to get home.','The court and its workshops depend on eastbound freight and water from the Bell aquifer. A patrol can cover more ground than the mechanics who keep it moving.','vardessia'],
 ['veskar','Six Decks',505,655,680,[4,6,0],'Veskar’s parliament governs the six grounded carriers. Outer settlements have a seventh voice when the water train is at issue. Low Cairn sells salvaged metal on its own account.','Follow the rail north to Damar or west to Brasswell. A city with dry tanks can bid for the spring without owning the road to it.','seventh-seat'],
 ['north','Northern Road',546,-731,3020,[2,1,19,20,14],'Damar’s tank keys belong to one family. Farther north, settlements burned two stations for heat. The 194 convoy orders remain sealed. Patrol reports disagree over who escorted it.','Grey Watch is seasonal. Beyond its antenna, carry everything needed for the return journey. The ice field has no verified resupply.','sealed-load'],
 ['scar','Gate Country',835,606,900,[7,30,8,12],'The gate keepers can close a crossing. Their writ ends at the road. The Black Eagle bridge crew and the pilgrims both claim priority for the wounded.','Fill cans at Third Cistern. Signal loss near the Scar makes an agreed meeting place more useful than a radio schedule.','meridian'],
 ['sava','Sava Roads',1270,420,780,[10,9,11,13],'The charter court issues warrants on the quay. The Eastern League answers distress calls offshore. A pilot can fulfil one duty and be arrested for it under the other.','The patrol road runs inland through Narim. A clan receipt issued there is only as good as the crew that signed it.','free-ports'],
 ['south','The Brine Road',765,2530,1640,[31,21,22],'The public line from the ninth intake serves the southern settlements. Marrow’s printers sell a fresh map after each flood. Private wells and Kharazim homes are omitted.','Pay for water at the far end of the pipe. The weight leaving the intake is rarely the weight a carrier can deliver.','kharadi'],
 ['cinder','Cinder Wash',-1590,480,1350,[16,15],'The refinery trades with the western works. The night crews decide when loading stops. A Korel purchase order carries little weight when the flame turns white.','Drivers waiting out the storm share the road with the Bell Rock relay teams. The route east is a chain of contracts.','industrial'],
 ['banks','Lantern Passage',2910,480,1550,[17,18],'Keepers answer for the marked lights. No house admits to tending the extra lamp seen in fog. Pilots from Sava disagree about where they first saw it.','Return weather instruments to Haven for fuel. A rescue flag promises assistance, never immunity from the harbour court.','league'],
 ['korel','Korel Rail Yards',-11000,-2950,1300,[28],'The nine workshops share one heavy repair cradle. Rodina docks in sections while families sleep in the sidings.','The last departure bell sounds before the freight lift closes.','industrial'],
 ['ilyat','The High Houses',10500,-2400,1150,[29],'Ilyat keeps the register and the keys. Outlying houses recognise a prescription from the observatory while retaining a vote over the opening of the sealed library.','The last bridge limits the size of every load. A sick traveller and a replacement pump must both cross it.','synod']
];
const localRule=[
 'Quarry families · independent','Observatory watch · local','Depot household · independent','Exchange court · independent','Republic of Veskar · seat','Railway stewards · independent','Salvage camp · independent','Pass keepers · shared crossing','No standing authority','Garrison · allegiance unverified','Free Ports · charter harbour','Market council · clan contracts','Emergency ground · unattended','Relay staff · local','No standing authority','Relay crew · local','Refinery crews · trade pact','League rescue watch','Weather crew · local','Seasonal watch','Unoccupied ice','Water works · local','Caravan market · independent','The Order of the Black Eagle · seat','Black Eagle recovery limit','Household tenure · disputed access','Filling rights contested','Ferry household · independent','Volkov Federation · overhaul yard','Ilyan Houses · seat','Pilgrim keepers · local','Water works · disputed allocation'
];
const claims=[
 // Each inked area follows a defensible core or a negotiated corridor.
 ['reach','Black Eagle escorts',[[-923,340],[-726,309],[-592,313],[-498,274],[-367,308],[-389,388],[-540,374],[-701,439],[-845,509]]],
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
const store=works(-11300,-3000,'Rime Yard','Winter stockyard','Volkov Federation · stores committee','Families live above the salt sheds. The committee has enough coal to heat the dormitories or keep the points clear until thaw. The night shift has begun cutting up empty wagons for fuel.');
const scale=works(-11120,-3022,'Weighbridge','Rail settlement','Volkov Federation · freight audit','A public balance stands between the school and the weighhouse. Last month the children weighed a sealed bread wagon twice and found a difference of eleven sacks. The train guard still draws his pay.');
const kiln=works(-10980,-3280,'Orvek','Refractory works','Volkov Federation · kiln council','Orvek fires the bricks that line the southern furnaces. A cracked chimney has filled the workers’ cisterns with grit. The council is offering a winter ration to anyone who can climb it.');
const mill=works(-10690,-3080,'Dren Mill','Rolling mill','Volkov Federation · rolling crews','The crews roll plate for water tanks by day. At night they make narrow rail for a village line the council voted down. The missing steel appears in the books as scale.');
const wash=house(10592,-2244,'Lower Wash','Laundry settlement','Ilyan Houses · washing order','Two streams turn the paddles. The upper channel washes dressings and the lower one washes the clothes of the dead. A landslip joined them three days ago. The order has recalled every clean bundle.');
const ward=house(10535,-2122,'Nera House','Road hospital','Ilyan Houses · ward readers','Patients pay for a bed by tending the next arrival. A convoy of blinded quarrymen has left the ward short of hands. The readers have opened their private rooms to volunteers.');
const lens=house(10210,-2430,'Silen','Lens cutters','Ilyan Houses · glass chapter','Every household keeps a tray of ground glass beneath a damp cloth. The best discs go to Ilyat. A scratched one can buy a family a year of clean water from a survey crew.');
const bell=house(10335,-2650,'The Quiet Stair','Bell station','Ilyan Houses · calendar house','When both moons disappear into blowing dust, runners carry the hour down the stair. The last two runners arrived together with orders to start the fast on different days.');
const slip=clan(3025,400,'Red Slip','Careening yard','Pirate Clans · Red Slip crew','The yard winches damaged boats across greased sleepers. A captain who cannot pay leaves a crew member behind to work the debt. Half the town arrived that way.');
const court=clan(3170,510,'Hull Court','Ransom market','Pirate Clans · seasonal truce','Prisoners call their names through a speaking tube cut into a wreck. A clerk on the far side checks each voice against a list of missing sailors. This season someone is buying the lists.');
const smoke=clan(3100,910,'Nine Racks','Fishing settlement','Pirate Clans · southern families','Fish smoke hangs in the roof beams through winter. The families feed crews under a standing bargain. Any boat that misses the spring rescue muster loses its berth for a year.');
const rope=clan(3130,200,'Long Walk','Ropewalk','Pirate Clans · tow crews','Children carry bobbins down the old sea wall while adults twist salvage cable into tow lines. A blue strand means the rope has already parted once under load.');
const toll=port(1196,492,'Dry Customs','Caravan station','Free Ports · charter inspectors','Inspectors weigh fish at dawn before the heat takes its share. Two scales stand side by side. Carters may choose either one, provided they accept the same scale on their return.');
const quay=port(1295,400,'Lime Quay','Caulking yard','Free Ports · elected quay bench','The yard sells lamp oil in bottles sealed with chalk. Since the last convoy sank, the bench has kept a sample from every batch under lock in the schoolroom.');
const distill=port(1355,640,'White Kettles','Distillery town','Free Ports · water charter','A mile of cooling pipe feeds the public taps. The charter reserves the first hour of every boil for residents. Sailors have begun renting beds by the hour.');
const salt=market(810,2540,'Split Salt','Seasonal exchange','Kharazim · market stewards','Traders break each block in front of the buyer. Good salt rings clean. Last week a hollow block split open on a roll of Black Eagle journey papers, all bearing the same name.');
const shade=market(588,2690,'Seven Awnings','Caravan court','Kharazim · seven host families','Each awning shelters a public scale and a seat for a witness. When the last awning comes down, outstanding debts travel to Marrow in a sealed leather case.');
const jar=market(680,2850,'Jar Field','Potters’ camp','Kharazim · kiln households','The potters bury their jars to the neck overnight. By morning a dark ring marks any that leak. Broken jars go into the roadbed, where the patterns tell returning traders who worked here last.');
const harness=road(-735,376,'Trace End','Harness workshops','The Order of the Black Eagle · remount office','The old parade ground is cut into drying lanes for leather. The remount office pays by the finished pair. Widows keep a shelf of unmatched boots for men who come home on crutches.');
const span=road(-615,363,'Trestle','Bridge settlement','The Order of the Black Eagle · bridge guard','The bridge guard measures the sag with a string and a lead button. At two fingers the wagons unload. At three the wounded cross on doors taken from the barracks.');
const oven=road(-550,318,'Rusk','March bakery','The Order of the Black Eagle · column stores','Each loaf carries the number of its column. A patrol found fresh bread stamped for a regiment struck from the roll forty years ago. The bakers say the old irons still work.');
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
const minorPowers={
 rill:['Rill Cantons','RC','#39726a','Gherazan','Sluice Country','Nations','Minor nation','Speaker Ada Noll','163 A.S.','The Order of the Black Eagle','vardessia',
 'Four canal towns share one supply of clean water. A majority can open the gates. Closing them requires the consent of the last town downstream.',
 'Carry two receipts for a water purchase. The gate clerk keeps one and the downstream inspector takes the other.',
 [[-2400,-2100,'Rill','Assembly lock','The assembly meets on a platform suspended above the spillway. At full discharge even the speaker has to vote by hand.'],
 [-2670,-2240,'Sedge Bank','Filter beds','A family earns its share by washing gravel. Newcomers take the bottom layer, where the dust collects in black ribbons.'],
 [-2160,-2260,'Brick Stoop','Kiln town','A baker found the Black Eagle survey mark on a brick made last week. The mould came from a wagon nobody remembers unloading.'],
 [-2260,-1870,'Endwater','Lower gate','Each dawn a child walks the dry channel with a stick. The first wet mark determines how much work the upper towns owe.']],
 'The cantons began with a funeral. When a fever reached Endwater, the upstream towns shut their gates to keep the sick from coming up the towpath. By the time a burial party arrived, the living had gone into the channel to dig for seepage. The first article of the charter gives Endwater custody of the closing wheel.',
 'A vote lasts as long as a bucket takes to empty. Each town sends a gate worker and a householder. A third seat belongs to the people sleeping under canvas along that stretch of bank. Their delegate changes every market day.',
 'The watch carries long hooks for lifting the grilles. Six rifles stay locked in the flour store until two towns send for them. Last winter the watch pulled a Black Eagle survey party out of a flooded cut and kept its measuring chain as payment.',
 'Ada Noll has accepted an offer of iron pipe from Vardess. In return the Order wants first draw for its hospital wagons. Endwater will sign if the army takes its wounded home by the same road. Three hundred convalescents are still living in tents beside the lower gate.',
 'Gate book, Endwater','Four hospital wagons in. Four empty wagons out. Please count the people next time.'],
 stave:['Stave Union','SU','#806131','Arkhavia','The Stave Valleys','Nations','Minor nation','Convenor Isen Ar','181 A.S.','Ilyan Houses','synod',
 'The Union guarantees a roof to anyone who can raise one for the next family. Its passes supply the eastern relief houses with seasoned barrel wood.',
 'A white notch on a lintel means the house owes a traveller shelter. Ask before lighting a stove.',
 [[13250,-1400,'Dovren','Union hall','The roof of the meeting house rests on beams from thirty settlements. Two have split. The villages that sent them are empty.'],
 [12920,-1260,'Winter Stack','Seasoning sheds','Stacks of dry oak stand under armed guard. The sawyers are allowed to burn only bark, even in the bunkhouse.'],
 [13430,-1660,'Hinge Pass','Pack station','The western stair is wide enough for one loaded mule. A bell at each end settles direction until someone cuts the cord.'],
 [13580,-1220,'Tarn Row','Coopers’ street','Each workshop floats a sealed barrel overnight with the apprentice inside. The guild has lost two volunteers to panic this year.']],
 'A winter of roof failures brought the valleys together. A relief column from Ilyat had left nails and canvas at Hinge Pass, but every settlement sent its strongest backs to fetch the same load. At home the roofs came down under wet ash. The survivors drew up a travelling work roster.',
 'Every hearth owes twelve days a year outside its own valley. The work book follows the worker. A person leaving an abusive household can present it at any union hall and claim lodging in their own name. Some elders have spent years trying to repeal that clause.',
 'The pass wardens expect a blockade to last until the first snowfall. They keep flour, rope and dry socks in cupboards cut into the stair. The only crew trained to repair the cable lift is currently serving its twelve days three valleys away.',
 'Isen Ar promised Ilyat four hundred casks before thaw. A beetle has got into the dry stack. The union can meet the order by dismantling the upper galleries of its own hall. The elders want an inspection of the chapter granaries before they give up a single plank.',
 'Notice on the hall door','If you brought your own axe, have the handle marked. We have buried three good handles with the wrong men.'],
 ninth:['Ninth Rail Battalion','IX','#445669','Vostara','The Snow Cut','Military','Military remnant','Major Tesa Vol','192 A.S.','Volkov Federation','industrial',
 'Twenty-six railway veterans keep the northern cut open under their old battalion colours. Four supply sheds honour their ration slips.',
 'Show the guard the number stamped on the axle. Freight papers alone will leave a wagon standing until daylight.',
 [[-12800,-4590,'Cut Nine','Battalion quarters','The off-duty watch sleeps in a single heated coach. The colonel’s compartment is a maternity room.'],
 [-13080,-4800,'Spade Camp','Snow clearance','Crews sew a bell to the back of every coat. In a whiteout the foreman counts bells before he calls for the plough.'],
 [-12510,-4750,'Blue Signal','Dispatch tower','The operator has answered the same request for a relief engine every morning for eight years. The brass key is worn through.'],
 [-12630,-4340,'Sleeper Town','Dependants’ camp','A former pay clerk teaches sums with cancelled ration slips. Some of the children have started issuing their own.']],
 'Korel ordered the Ninth to hold the cut until the last evacuation train crossed. The train arrived in three parts. The front section carried wounded, the second held frozen coal and the third never came. Eight years later the battalion still lists the operation as incomplete.',
 'Of the four hundred names on the morning roll, barely a quarter can stand a full watch. A widow may answer for a dead sapper if she takes his place on the shovel line. Tesa Vol came up through the laundry detail and can splice a broken brake line in the dark.',
 'The battalion keeps an armoured plough and two serviceable engines. Its real leverage is a warm shed long enough to thaw a whole train. Korel freight crews pay for the shed in lamp oil, boots and letters carried south without inspection.',
 'Blue Signal has received an authenticated order to return the engines. It offers back pay to every soldier on the original roll. Vol has pinned it beside the names of the fifty-seven children born since the evacuation. The next train is due in six days.',
 'Reply drafted at Cut Nine','Advise which wagon is to carry the school. The desks fold flat.'],
 lanterns:['Fourth Beacon Guard','IV','#716041','Arkhavia','The Blind March','Military','Military remnant','Captain Orel Sen','186 A.S.','Ilyan Houses','synod',
 'The surviving companies of a disbanded border guard maintain the beacon road. Each tower town elects the soldier who keeps its lamp.',
 'Two lights indicate an open road. A single light is a call for a physician. The old army handbook reverses these signals.',
 [[7730,3420,'Fourth Beacon','Signal headquarters','A mirror hangs over the mess table. In clear weather the captain can read the western tower in it without getting up.'],
 [7440,3220,'Low Glass','Mirror works','Children sift broken lenses from the sand after every storm. A clear piece the size of a thumb earns a fresh egg.'],
 [8000,3180,'Rag Fort','Border refuge','The wind has stripped every flag to a fringe. Refugees sew their names into the cloth before moving on.'],
 [7920,3650,'Underhill','Lamp depot','The keeper seals each oil jar with a different coin. Three jars arrived this morning bearing the same impression.']],
 'The Fourth marched home after the border commission abolished its post. On the second night the rear company saw a distress lamp behind them. They turned back and found two hundred travellers trapped in a dust front. By dawn the rest of the regiment had gone.',
 'The original quartermaster divided the lamp stores into shares and gave one to every family willing to stay. A share entitles the household to flour and a voice at muster. It also binds somebody in that household to climb the tower in a storm.',
 'The guard can put sixty walkers on the road and keep them supplied for five nights. Rifles are carried wrapped in felt to keep grit out of the actions. Every patrol takes a litter and a pair of spare boots in the common sizes.',
 'A reader from Ilyat has asked for the names sewn into the flags at Rag Fort. She is tracing a fever carried across the pass. Sen has offered to send his own runners instead. Several names belong to deserters the chapter agreed to shelter.',
 'Signal amendment, copied in red','We changed the lights because a sick man can usually manage one match.'],
 kord:['Kord’s Column','KC','#8c4e29','Gherazan','The Axle Road','Personnel','Warlord','Marshal Vek Kord','195 A.S.','The Order of the Black Eagle','vardessia',
 'Vek Kord holds the repair pits on the southern road. Drivers pay his toll in working parts. His guarantee runs as far as the next painted axle.',
 'Have a mechanic witness the inventory before the bonnet comes up. The column treats any unlisted part as abandoned salvage.',
 [[-1550,2170,'Kord’s Yard','Motor pool','A row of front axles marks the boundary of the yard. Each bears the names of the crew that walked away from it.'],
 [-1810,1930,'Black Jack','Recovery post','A crane on solid tyres lifts wrecks out of the wash. Its driver takes payment in messages carried to his daughter at Cinder.'],
 [-1250,2020,'Oilcloth','Road market','A woman in a patched coat sells guaranteed gaskets. Her guarantee consists of following the buyer to the next stop.'],
 [-1370,2410,'Last Wheel','Toll barracks','The guard feeds stranded families from the toll kitchen. The cook keeps a separate count of the children left behind.']],
 'Vek Kord was a corporal in a Black Eagle recovery section. When his lieutenant ordered him to leave two immobilised ambulances, he stripped the command car to get them moving. The lieutenant walked back to Vardess. The drivers stayed with Kord.',
 'He took the title of marshal from a brass plate on a parade vehicle. He still sleeps in the cab of his first truck. Anyone may knock on the door at dawn to dispute a toll, provided the disputed part can be set on the running board.',
 'The column has fourteen towing vehicles and drivers for nine. Mechanics serve a season in exchange for papers that let their families travel free. A mechanic who leaves early must repay every mile the household has ridden. The debt passes to the eldest child.',
 'A Black Eagle captain has brought a pardon and a list of stolen vehicles. Two ambulances on the list are now the only working pumps at Last Wheel. Kord has invited the captain to remove them in person, in daylight, while the families are drawing water.',
 'Chalk on the yard gate','No charge for carrying the dead. Put the living in the cab first.'],
 mira:['Mira of the Weir','MW','#69495b','Vostara','The Flood Stairs','Personnel','Warlord','Mira Dask','197 A.S.','Volkov Federation','industrial',
 'Mira Dask commands the sluice crews and the armed ferries. Her writ reaches every village that depends on a scheduled release of water.',
 'A red ladder laid flat on the bank means a release is overdue. Move livestock above the last rung cut into the stone.',
 [[-10300,600,'Weir House','Gate command','The largest room in the house contains a working model of the basin. Dask uses dried peas to represent the villages.'],
 [-10590,390,'Chain Ferry','Ferry crew','A chain runs through the kitchen of the ferryman’s house. His mother feels each crossing through the soles of her feet.'],
 [-10010,470,'Mud Chapel','Clay cutters','Flood marks reach the choir loft. The oldest is a handprint made by a child now in charge of the armed ferry.'],
 [-10460,850,'Bottom Stair','Lower pumps','The last pump draws silt for an hour after every release. The fever ward keeps its own barrel under lock.']],
 'Mira Dask learned the gates as a diver clearing wire from the intakes. When the Federation requisitioned the ferries for an ore convoy, she sank the first boat across the channel. The other crews gave her the keys. The wreck still catches driftwood at low water.',
 'Her sister died carrying a petition to Korel. Mira now hears complaints herself on the ferry, one passenger each way. The return fare is a written account of what she decided. Copies circulate through the lower villages faster than orders from Weir House.',
 'Three armed ferries patrol the basin. The crews are paid in hours of water released to their home banks. During a dry month every extra patrol takes an hour from somebody downstream. Bottom Stair has had no night release in seven weeks.',
 'A fitter from the Furnace Locks has arrived with a replacement gate screw and instructions to fit it only under Federation supervision. Dask has given him a room and a guard. At night someone has been chalking the depth of the lower cistern on his door.',
 'Passenger statement','She heard me out and gave us Thursday. I asked which Thursday. By then we had reached the bank.']
};

const overseas=[],regionalSeals=[];
(()=>{
const iron='industrial',ilyan='synod',ports='free-ports',clans='banners',local='local';
const names={[iron]:'Volkov Federation',[ilyan]:'Ilyan Houses',[ports]:'Free Ports',[clans]:'Pirate Clans',local:'Independent'};
function survey(continent,id,title,key,report,warning,rows,shape,road){
 const posts=rows.map(([x,y,name,type,story,owner=key,r=42])=>{
  const i=nodes.push([x,y,name,type,story])-1;
  holdings[i]=owner;localRule[i]=(owner===iron?'Volkov contract':names[owner])+' · '+type;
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
west('coal','The Oren Seam',iron,'The pit families keep a coal reserve under contract to Korel. Two weighers come up from the yard before the freeze.','The siding at Toll House belongs to the valley. A coal warrant buys no food there.',[
 [-10860,-5360,'Oren Deep','Pit council','Miners keep a second tally in chalk under the bathhouse benches. It includes the boys who carry lamps and disappear from the official count.',iron,112],
 [-11240,-5540,'Blue Cage','Hoist village','A snapped cable stranded three miners below. They now send up requests by tapping the water main.'],
 [-10640,-5630,'Lampwick','Oil press','The press renders fat from the winter catch. An extra hour of lamplight costs a household a spoonful of supper.'],
 [-10730,-5050,'Melte','Rail head','Steam from the shunting engines thaws the communal wash trough. A missed train leaves shirts standing upright in ice.'],
 [-11160,-5130,'Toll House','Valley assembly','A stolen weigh ticket gives the assembly a claim to three wagons of coal. The driver is asking for sanctuary.',local]
],[[-11350,-5620],[-10580,-5790],[-10490,-5500],[-10650,-4900],[-10840,-4950],[-11050,-5320],[-11320,-5420]],[[1,0,2],[4,0,3]]);
west('locks','The Furnace Locks',iron,'Three pumps keep a short reach of the ore canal wet. Tow families work the locks in exchange for Volkov spare parts.','At low water the lockmaster gives hospital barges first passage. A blue flag means the towpath is flooded.',[
 [-12500,-1130,'Olt Lock','Canal headquarters','Every lock cycle costs the lower ward a cistern of water. The tally hangs over the public pump.',iron,105],
 [-12880,-1270,'Clinker','Slag cutters','Cutters open old slag heaps for trapped nickel. Their best seam runs directly beneath the infirmary.'],
 [-12130,-890,'Downwater','Pump barracks','Pump crews sleep beside the flywheel. Their foreman can tell which bearing needs grease through his pillow.'],
 [-12310,-1390,'The Tins','Packing houses','Every tin carries the fingerprint of the worker who closed it. A batch of spoiled meat bears the print of a dead woman.'],
 [-12730,-780,'Reed End','Tow families','The ferrymen carry children to school for free. Armed travellers pay double and sit facing the bank.',local]
],[[-13000,-1390],[-12270,-1510],[-12010,-950],[-12150,-740],[-12500,-980],[-12950,-1110]],[[1,0,2],[3,0,4]]);
west('pale','Pale Strait Customs',ports,'The charter towns buy Vostaran coal by the dry ton. Federation weighers work inland and challenge every wet shipment.','The freight road forks at Weavers. Take the upper branch when the salt pans flood.',[
 [-7360,1000,'Port Iven','Charter harbour','The quay clock stops when fog closes the channel. A docker serving a sentence in working hours has been here eleven years.',ports,27],
 [-7700,830,'Weavers','Net lofts','The lofts are full of new nets cut to the dimensions of stretcher beds. The harbour board denies ordering them.'],
 [-7600,1280,'Salt Step','Brine pans','Workers wear thick wooden soles. Valuable white flakes collect on the undersides by evening.'],
 [-8050,970,'Rivet Exchange','Coal inspectors','Coal samples are kept in sealed jars. A broker pays children to switch the labels during shift change.',iron,70],
 [-7870,1450,'Last Lintel','Road commune','The only stone doorway left in town frames a public noticeboard of missing carters.',local]
],[[-7840,790],[-7470,800],[-7360,980],[-7490,1210],[-7550,1380],[-7700,1290]],[[3,1,0],[1,2,4]]);
west('table','South Table',iron,'A handful of scrap crews strip cable for Volkov buyers. The southern wells elect their own watch and ration outsiders by the cup.','Do not follow the poles beyond Saint Wire. The old cable runs straight over a collapsed gallery.',[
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
const frontiers={
 rill:[[-2750,-2290],[-2440,-2200],[-2100,-2350],[-2070,-2180],[-2290,-2070],[-2170,-1840],[-2340,-1810],[-2500,-2020],[-2730,-2170]],
 stave:[[12810,-1300],[13120,-1500],[13450,-1750],[13510,-1590],[13380,-1420],[13680,-1320],[13610,-1140],[13240,-1280],[12920,-1180]],
 ninth:[[-13210,-4800],[-13010,-4900],[-12840,-4710],[-12450,-4850],[-12400,-4700],[-12690,-4520],[-12510,-4290],[-12720,-4260],[-12910,-4520]],
 lanterns:[[7310,3160],[7500,3100],[7730,3290],[8020,3070],[8110,3240],[7880,3400],[8020,3680],[7830,3740],[7640,3470],[7390,3330]],
 kord:[[-1910,1960],[-1760,1810],[-1550,2060],[-1240,1920],[-1170,2080],[-1440,2200],[-1280,2420],[-1430,2510],[-1660,2220]],
 mira:[[-10700,410],[-10560,300],[-10320,480],[-9970,360],[-9910,510],[-10210,680],[-10390,960],[-10550,810],[-10460,620]]
};
for(const [id,[name,,,land,region,,,,,,,report,advice,rows]] of Object.entries(minorPowers)){
 names[id]=name;
 survey(land,id,region,id,report,advice,rows.map((row,i)=>[...row,id,i?36:93]),frontiers[id],[[1,0,2],[0,3]]);
}
})();
// Long-haul corridors between district surveys. Bends are estimates.
trails.push([56,[-10800,-4190],34],[32,[-11190,-2330],[-11800,-1840],61],[60,[-10800,-660],[-9710,240],66],[66,[-8390,1600],70],[62,[-13620,-960],77],
 [81,[11800,-3720],[11150,-3200],39],[38,[9140,-1410],[8770,-250],85],[89,[6650,890],84],[86,[9410,2680],[10320,3840],94],[95,[13100,4000],102]);

// Outer roads to the established network.
trails.push([111,[-1760,-1310],[-1350,-460],15],[113,[12350,-1860],29],[118,[-11720,-4830],57],[121,[7380,2240],87],[125,[-1800,1240],16],[130,[-9590,460],66]);

// Fixed survey posts only. The moving capital has a route, never a permanent fix.
const greatCircuit=(()=>{
 const ids={korel:28}, legs=[], stops=[28];
 function post(key,x,y,name,type,pop,report,continent,group){
  const i=nodes.length;ids[key]=i;stops.push(i);
  nodes.push([x,y,name,type,pop+' residents. '+report]);
  holdings[i]='industrial';localRule[i]='Volkov Federation · '+group;
  districts.push(['rail-'+key,name,x,y,820,[i],report,type+' · '+pop+' residents','industrial']);
  overseas.push({id:'rail-'+key,continent,key:'industrial',posts:[i]});
 }
 const west='Vostara',centre='Gherazan',east='Arkhavia';
 post('severny',-10000,-6650,'Severny','Underground garrison',320,'The northern command trains the Iron Wolves below the frost line. An advance locomotive leaves here before Rodina to sound the deep crossing.',west,'Northern command');
 post('novograd',-2500,-4400,'Novograd','Underground farm town',480,'Filter beds feed the reservoirs above the mushroom vaults. The council keeps a sealed reserve of seed aboard Rodina against a second flood.',centre,'Water cooperative');
 post('zarya',8700,2400,'Zarya','Surface exchange',190,'The summer market opens when the signal mast turns green. A loading ramp takes whole trucks and residential trailers. Freight closes one bell before boarding.',east,'Trade office');
 post('bereza',-8400,-4500,'Bereza','Tunnel village',62,'The village refits traction motors before the long western bore. Spare axles occupy the old school platform.',west,'Maintenance');
 post('medny',-600,-2800,'Medny','Copper village',54,'Battery shuttles bring copper and replacement wire to the Novograd junction. The old lift takes six passengers.',centre,'Branch line');
 post('iskra',2200,-4700,'Iskra','Relay village',43,'A family of cable splicers keeps the eastern crossing lit. No one enters the bore without their countersign.',centre,'Maintenance');
 post('most',8800,-3200,'Kamenny Most','Bridge village',57,'The village checks every wheel before the first open viaduct. Families queue here to open their shutters at the second whistle.',east,'Maintenance');
 post('sosny',-2100,2400,'Sosny','Sleeper mill',48,'A branch engine exchanges timber and rail ties for flour at the south junction. The saw crew sleeps under the platform.',centre,'Branch line');
 post('ugol',-9100,1800,'Ugol','Mining village',46,'Coal from Ugol heats the stationary depots. The pit railway doubles as a refuge during herd crossings.',west,'Supply');
 post('north',-10200,-7650,'Post 12','Signal outpost',6,'The northern spur ends at an iced switch. The family here still signals the abandoned line at dusk.',west,'Signals');
 post('east',12700,-2700,'Post 41','Listening post',5,'An eastbound freight branch ends at a welded door. Some nights the board beyond it requests clearance for Prizrak.',east,'Signals');
 post('south',1500,3900,'Post 63','Pressure station',4,'Four keepers monitor the undersea gates. A red lamp holds the train at Zarya until both seals answer.',centre,'Signals');
 post('home',-10900,-180,'Home Signal','Inspection post',6,'Inspectors board here for the last run into Korel. A blue flag requests space in the infirmary.',west,'Signals');
 post('fork',-1500,3400,'South Junction','Switch cabin',5,'A timber shuttle meets Rodina here from Sosny. The crew heats the points before every change of line.',centre,'Branch line');
 const link=(kind,...points)=>legs.push({kind,points:points.map(v=>typeof v==='string'?ids[v]:v)});
 link('deep','korel',34,[-10600,-4600],'severny');
 link('deep','severny',[-9250,-6050],'bereza',[-6900,-4200],[-5100,-4860],'novograd');
 link('deep','novograd',[-1250,-4880],[420,-5100],[1370,-4650],'iskra',[3450,-4200],[5200,-4380],[7360,-3750],'most');
 link('open','most',[9700,-3050],[9920,-2180],[9480,-1110],[9000,-260],[9320,980],'zarya');
 link('deep','zarya',[7450,2860],[6080,2620],[3900,3520],'south',[120,3570],'fork',[-3950,3610],[-6800,2440],'ugol');
 link('open','ugol',[-9860,1190],[-10100,420],'home');
 link('deep','home',[-10560,-1250],[-10780,-2350],'korel');
 link('spur','korel',33,32);link('spur',34,35,'korel');
 link('spur','severny','north');link('spur','novograd',[-1780,-3690],'medny');
 link('spur','most',[10600,-3700],[11700,-3380],'east');
 link('spur','fork','sosny');
 return {ids,legs,stops,major:stops.slice(0,4)};
})();
