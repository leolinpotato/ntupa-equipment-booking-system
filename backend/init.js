import attr from './models/attr.js'
import Request from './models/Request.js'

export default async() => {
	const equipment = ['Beta91A', 'Cajon', 'Guitar', 'MG166', 'PG81', 'Speakon', 'TRS', 'TS', 'X32', 'XLR', '主唱麥架', '內場喇叭', '外場喇叭', '外場喇叭架', '雙頭吉他架', 'Battery'];
	const Attr = ['Microphone', 'Instrument', 'Instrument', 'Mixer', 'Microphone', 'Wire', 'Wire','Wire', 'Mixer', 'Wire', 'Stand', 'Speaker', 'Speaker', 'Stand', 'Stand', 'Other'];
	const path = ['/picture/Beta91A.png', '/picture/Cajon.png', '/picture/Guitar.png', '/picture/MG166.png', '/picture/PG81.png', '/picture/Speakon.png', '/picture/TRS.png', '/picture/TS.png', '/picture/X32.png', '/picture/XLR.png', '/picture/主唱麥架.png', '/picture/內場喇叭.png', '/picture/外場喇叭.png', '/picture/外場喇叭架.png', '/picture/雙頭吉他架.png', '/picture/Battery.png'];	
	for (const [i, equip] of equipment.entries()) {
		await attr.updateOne({ equip }, { $setOnInsert: { attr: Attr[i], img: path[i] } }, { upsert: true });
	}
	await Request.updateOne({ ID: 0 }, { $setOnInsert: { ID: 0 } }, { upsert: true });
}
