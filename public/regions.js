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
