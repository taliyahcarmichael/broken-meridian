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
