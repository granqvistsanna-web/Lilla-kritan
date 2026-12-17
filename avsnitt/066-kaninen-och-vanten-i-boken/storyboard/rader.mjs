// 066: en tidsbas för bild och ljud. Röstlängderna ersätts med mätningar av forbered-rost.py.
import { ROST as ROST_SV, UPPSKATTAD } from './rostdata.mjs';
// EN: engelska versionen (?en i sidan, EN=1 i node). Shannys repliker ur en/rost.txt, mätta med verktyg/rostdata.mjs → rostdata-en.mjs (2026-12-04).
// Uppslag.js ger varje rad med replik 0,6 s extra (PAUS_EN), SLAG_EN nedan lägger reaktionsslag ovanpå. Rösten saktas aldrig ner.
// DE: tyska (?de, DE=1): Mamas längder i rostdata-de.mjs (node verktyg/rostdata.mjs … --sprak de), 2026-12-15. EN är sann även för tyska: samma pauser och reaktionsslag.
export const DE = globalThis.process?.env.DE === '1' || new URLSearchParams(globalThis.location?.search).has('de');
// PL: polska (?pl, PL=1), Julias längder i rostdata-pl.mjs (node verktyg/rostdata.mjs … --sprak pl), 2026-12-15. Som DE: EN är sann, samma pauser och reaktionsslag.
export const PL = globalThis.process?.env.PL === '1' || new URLSearchParams(globalThis.location?.search).has('pl');
export const EN = DE || PL || globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');
export const ROST = PL ? (await import('./rostdata-pl.mjs')).ROST : DE ? (await import('./rostdata-de.mjs')).ROST : EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV;
export { UPPSKATTAD };
// Ord inne i replikerna (s in i röstfilen) som bilden väntar på: 16 "åk"/"go", 47 andra vanten ("Två"/"Two"), 72 fågeln, 73 trädet, 75 pulkan.
// sv: README/ljud/16-ord.json och boken.js (Sanna 2/12); en: whisper -ml 1 på Shannys filer.
// de: whisper -ml 1 -dtw + silencedetect −32 dB på Mamas filer ("los", "zwei", "Vogel", "Baum", "Schlitten"), 2026-12-15; 16 omtagen 2026-12-18 (fertig betonades fel), los mätt igen
// pl: "jedziemy", "dwie", "ptaszku", "drzewo", "sanki" (whisper -ml 1 -dtw + silencedetect −32 dB på Julias filer, 2026-12-15)
export const ORDTID = PL ? { 16: 2.29, 47: 1.58, 72: 0.40, 73: 0.62, 75: 0.33 } : DE ? { 16: 2.07, 47: 1.16, 72: 0.74, 73: 0.42, 75: 0.37 } : EN ? { 16: 1.69, 47: 1.35, 72: 0.62, 73: 0.6, 75: 0.72 } : { 16: 1.98, 47: 1.1, 72: 1.25, 73: 0.95, 75: 1.05 };
export const TITEL='Kaninen och vanten i boken', ROSTMAPP='kaninen-och-vanten-i-boken';
export const MATTA=['vinterljud/vinterljud-2',0.24], GLES=0.55;
export const L=n=>ROST[n-1][1];
const vy=n=>n<=2?'bord':n<=4?'in':n<=14?'start':n<=22?'ak':n===23?'ak':n<=25?'trad':n===26?'uppslag':n<=28?'vante':n<=48?'pall':n<=65?'fika':n<=67?'mat':n===68?'uppslag':n<=71?'hejda':n===72?'mat':n===73?'trad':n===74?'uppslag':'hejda';
const MIN={3:2.8,5:5.6,10:7.2,12:2.3,14:2.6,23:5.0,26:5.0,29:2.4,34:7.2,38:2.3,39:2.3,41:2.0,42:2.6,43:1.8,44:3.0,45:3.6,46:3.7,47:2.8,51:3.65,53:7.2,59:3.4,60:2.5,61:4.9,63:2.4,66:4.4,67:3.2};
const TYST=new Set([48,51,63,65]);   // repliker borttagna (Sanna 30/11): bilden berättar (48 varma tassar, 51 går till pulkan, 63 sänker muggen, 65 samma replik som 67)
// Reaktionsslag efter repliken (sekunder utöver GLES): kaninen eller fågeln svarar innan Malin går vidare (Sanna 30/11).
// Rytmen (Sanna 30/11): raderna som hör ihop ligger tätt, rummet ges åt det som händer. Rösten ändras aldrig i fart.
const TATA=new Set([1,19,23,36,41,52,55,57,64,66,70]), TAT=0.35;
// Malin väntar tills hoppet på och av pulkan är klart.
const FORE={14:1.1,19:0.9}, fore=n=>FORE[n]??(n===1?0.2:[16,17,18].includes(n)?0.15:0.22);
export const SLAG={4:0.4,6:1.3,8:1.3,11:1.6,13:0.5,14:1.3,15:1.0,18:0.9,19:1.3,20:1.4,21:1.4,25:1.1,27:1.0,30:1.9,31:1.3,32:0.6,35:1.5,37:0.4,40:0.3,43:1.7,46:0.4,48:1.5,49:1.1,50:0.3,54:2.45,56:0.5,58:0.4,62:1.6,64:0.4,65:0.8,67:2.4,68:0.2,69:1.5,71:0.2,72:0.7,73:0.6,74:0.6,75:0.7,76:1.3}   // 68–76: hej då efter receptet (Sanna 2/12);
const ef=n=>TYST.has(n)?0.25:fore(n)+L(n)+0.2;   // svarsljudet: 0,2 s efter repliken
const LANDA=1.4;   // pulkan landar efter bulan (mäts mot PROV.hopp i boken.js)
// EN: kaninens "Hi!" efter Shannys hälsning (ef), "Bye-bye!" ur kanin-gullig-en/kanin-hejda-2 (uppslag.js LJUD_EN byter mappen; hejda-1 är svensk).
const sounds={4:[['vingflax/vingflax-1',0.5],['fagel-pip/fagel-pip-6',4.05]],5:[['hopp-mjuk/hopp-mjuk-1',0.85],['hopp-mjuk/hopp-mjuk-2',1.45],['hopp-mjuk/hopp-mjuk-3',2.05],['hopp-mjuk/hopp-mjuk-1',2.65],['kanin-gullig/kanin-hej-4',EN?ef(5):3.5]],6:[['kanin-ny/kanin-ny-fortjust-2',L(6)+0.5]],8:[['kanin-ny/kanin-ny-trumpen-1',ef(8)]],11:[['glitter/glitter-1',0.3],['kanin-ny/kanin-ny-jippi-1',ef(11)]],13:[['kanin-tack/kanin-tack-1',0.6]],14:[['kanin-ny/kanin-ny-ja-1',ef(14)]],17:[['landa-mjuk/landa-mjuk-1',LANDA]],18:[['swoosh/swoosh-1',0.3]],20:[['kanin-ny/kanin-ny-trumpen-2',ef(20)]],21:[['kanin-ny/kanin-ny-brr-1',ef(21)]],23:[['fagel-pip/fagel-pip-1',0]],24:[['fagel-pip/fagel-pip-2',0.8]],25:[['fagel-pip/fagel-pip-4',ef(25)]],30:[['hopp-mjuk/hopp-mjuk-2',fore(30)+L(30)+0.35],['hopp-mjuk/hopp-mjuk-3',fore(30)+L(30)+1.05]],31:[['kanin-ny/kanin-ny-trumpen-3',ef(31)]],35:[['glitter/glitter-1',0.2],['kanin-ny/kanin-ny-fortjust-1',ef(35)]],38:[['landa-mjuk/landa-mjuk-1',0.7]],39:[['landa-mjuk/landa-mjuk-1',0.7]],43:[['sno-duns/sno-duns-1',0],['kanin-ny/kanin-ny-fniss-1',ef(43)]],48:[['kanin-ny/kanin-ny-fniss-3',ef(48)]],49:[['kanin-ny/kanin-ny-ja-2',ef(49)]],51:[['hopp-mjuk/hopp-mjuk-1',2.4],['landa-mjuk/landa-mjuk-2',3.1]],54:[['glitter/glitter-1',0.2],['prassel-tyg/prassel-tyg-1',2.72]],62:[['kanin-ny/kanin-ny-mmm-1',ef(62)]],64:[['fagel-pip/fagel-pip-3',0]],67:[['glitter/glitter-1',0.4],['vingflax/vingflax-2',1.0],['fagel-pip/fagel-pip-5',3.5]],69:[['kanin-ny/kanin-ny-ja-3',ef(69)]],72:[['fagel-pip/fagel-pip-1',ef(72)]],75:[['glitter/glitter-1',fore(75)+1.05]],76:[[`kanin-gullig/kanin-hejda-${EN?2:1}`,ef(76)]]};
export const RADER=ROST.map((r,i)=>{const n=i+1,delay=fore(n),extra=[23,26].includes(n)?3:0,tail=[16,17].includes(n)?0.10:TATA.has(n)?TAT:GLES;
  return {id:String(n).padStart(2,'0'),d:Math.max(MIN[n]||0,delay+(TYST.has(n)?0:L(n))+tail+extra+(SLAG[n]||0)),malin:TYST.has(n)?[]:[[n,delay]],ljud:sounds[n]||[],
    bild:r[2],s:{vy:vy(n),plats:n<19?'start':n<49?'trad':'stopp'}};});
RADER.push({id:'slut',d:3.05,bild:'Boken stängs',ljud:[['prassel-tyg/prassel-tyg-1',0.8],['landa-mjuk/landa-mjuk-1',1.3]],s:{vy:'bord',plats:'stopp'}});
