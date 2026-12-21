const nodes=[
[200,220,'Kessel','Shipyard','Drydocks occupy the terraces of an abandoned quarry. The night shift still uses the quarry bells to guide ships through the fog.'],
[405,165,'Orsa','Watch station','Spotters at Orsa record the shadow of the northern spire every noon. This winter it began to move east.'],
[575,290,'Damar','Fuel depot','Three generations of the same family hold the keys to the buried fuel tanks. They insist on payment in copper.'],
[303,419,'Brasswell','Free port','Crews come for water and stay for the auction. At dawn the port sells everything recovered from the salt flats overnight.'],
[538,546,'Veskar','Capital','A city built on the decks of six grounded carriers. Its parliament meets in the hangar of the oldest ship.'],
[208,718,'Harrow','Rail terminal','A single freight train crosses the basin each week. The locomotive carries enough water to supply a town.'],
[452,820,'Low Cairn','Salvage camp','The diggers found a row of mooring rings here, eight hundred kilometres from the nearest sea.'],
[742,711,'Pilgrim’s Gate','Pass','Airships crossing the Scar fly single file between two stone beacons. Pilgrims walk the old road beneath them.'],
[988,494,'Spire VII','Meridian ruin','A low tone returns every nineteen minutes. The last survey party cut the power to every radio and could still hear it through the hull.'],
[1102,225,'Talvek','Garrison','Gun crews guard the high road. Every evening they fire a blank round to mark the closing of the gates.'],
[1302,351,'Port Sava','Seaport','The old lighthouse stands inland. Its replacement floats on a barge that follows the retreating shore.'],
[1205,647,'Narim','Trading post','Captains trade weather charts here. A chart signed by two surviving crews is worth twice as much.'],
[1000,855,'Ash Field','Landing strip','An emergency strip of black volcanic glass. At sunset its surface reflects the entire sky.'],
[1430,810,'Rook','Radio station','A relay on the edge of the eastern shelf. Its operator has been answering distress calls dated before the Severance.'],
[812,160,'North Needle','Meridian ruin','A pale shaft of metal rises through the clouds. No expedition has yet recorded its full height.']
];
const routes=[[0,1,2,4,3,0],[2,3,5,6,4,7,12,11,10,9,14,1],[7,11,13,12],[9,8,11],[2,14],[5,4]];
nodes.push(
 [-1170,364,'Bell Rock','Relay','Pilots check their altimeters against the top of the bell tower. Its foundations have yet to be found.'],
 [-1920,645,'Cinder','Refinery','The refinery burns blue at dusk. Its night crews say the flame turns white before a storm.'],
 [2640,605,'Lantern','Offshore platform','A chain of anchored lightships marks the crossing. One more light appears in fog than the charts allow.'],
 [3290,304,'Haven','Weather station','The crew launches a red balloon at sunrise. Couriers return the instruments in exchange for fuel.'],
 [584,-1540,'Grey Watch','Listening post','A winter camp built around a buried antenna. The dishes still turn south each morning.'],
 [984,-2080,'Frostline','Ice field','A survey aircraft lies sealed beneath the ice. The pilot’s name appears on the duty roster at Grey Watch.'],
 [955,2320,'Nine Wells','Water works','Eight wells draw brine. The ninth feeds every settlement on the southern route.'],
 [470,2950,'Marrow','Caravan port','Salt caravans trade their maps here. A fresh copy is printed after every flood.']
);
routes.push([16,15,3],[10,17,18],[1,19,20],[12,21,22]);
