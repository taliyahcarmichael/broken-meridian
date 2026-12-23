const nodes=[
[200,220,'Kessel','Shipyard','Drydocks occupy the terraces of an abandoned quarry. The night shift still uses the quarry bells to guide ships through the fog.'],
[405,165,'Orsa','Watch station','Spotters at Orsa record the shadow of the northern spire every noon. This winter it began to move east.'],
[575,290,'Damar','Fuel depot','Three generations of the same family hold the keys to the buried fuel tanks. They insist on payment in copper.'],
[303,419,'Brasswell','Free port','Crews come for water and stay for the auction. At dawn the port sells everything recovered from the salt flats overnight.'],
[538,546,'Veskar','Enclave seat','A few dozen families share the sheltered decks of six grounded carriers. Its parliament meets in the hangar of the oldest ship.'],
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
 [955,2320,'Nine Wells','Water works','Eight wells draw brine. The ninth supplies the public taps along the southern road.'],
 [470,2950,'Marrow','Caravan port','Salt caravans trade their maps here. A fresh copy is printed after every flood.']
);
routes.push([16,15,3],[10,17,18],[1,19,20],[12,21,22]);

// Ground survey, 200 A.S. Append only. Existing station numbers are permanent.
nodes.push(
 [-840,405,'Vardess','Mountain chapter','Steam winches haul the Sky Knights’ vessels into cliff hangars above Vardess. The Grand Master hears petitions in a grounded transport. Dispatch wagons wait beneath its wing.'],
 [-400,330,'Return Post','Relief depot','The last Black Eagle recovery crew keeps a warm room ready for stranded drivers. Beyond the post a household must find its own team to bring a broken lorry home.'],
 [272,414,'Siding Farm','Six households','Six families share a strip of soil beside the abandoned siding. The railway has sent a pump. Its contract takes half the flow before the first household bucket is filled.'],
 [241,450,'West Spring','Disputed water','The overflow can be measured in public. Only the families know where the main channel runs. A signed certificate with the yield left blank is circulating at the exchange.'],
 [278,350,'Ferry Steps','River crossing','The ferryman accepts a freight warrant when the water is low. In flood he takes passengers one at a time and makes the driver stay with the truck.'],
 [-11000,-2950,'Korel','Underground overhaul town','650 residents. Rodina spends its annual overhaul here. Workshops cut new wheel rims while the school and kitchen cars stand on a siding. The capital leaves when the last carriage clears inspection.'],
 [10500,-2400,'Ilyat','High Observatory','The washing yards lie a long climb below the observation rooms. A replacement pump is waiting on the wrong side of the last bridge. The second bell calls for a litter.'],
 [641,815,'Third Cistern','Road hospice','Pilgrims leave their empty cans on the southern wall. The keepers fill them in order of arrival, except when the stretchers come through.'],
 [949,2220,'Ninth Intake','Public intake','Two jars stand on the hearing table. One came from the intake, the other from the last house on the line. The works keeper has yet to explain the difference.']
);
