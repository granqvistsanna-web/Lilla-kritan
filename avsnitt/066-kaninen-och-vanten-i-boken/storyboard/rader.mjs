// 066: en tidsbas för bild och ljud. Röstlängderna ersätts med mätningar av forbered-rost.py.
import { ROST, UPPSKATTAD } from './rostdata.mjs';
export { ROST, UPPSKATTAD };
export const TITEL='Kaninen och vanten i boken', ROSTMAPP='kaninen-och-vanten-i-boken';
export const MATTA=['vinterljud/vinterljud-2',0.24], GLES=0.38;
export const L=n=>ROST[n-1][1];
const vy=n=>n<=2?'bord':n<=4?'in':n<=14?'start':n<=22?'ak':n===23?'ak':n<=25?'trad':n===26?'uppslag':n<=28?'vante':n<=48?'pall':n<=65?'fika':n<=69?'mat':n===70?'trad':n===71?'uppslag':'hejda';
const MIN={3:2.8,5:3.9,10:7.2,14:2.6,23:5.0,26:5.0,29:2.4,34:7.2,38:2.0,39:2.0,41:2.0,42:2.6,43:1.8,44:2.5,45:3.0,46:3.7,47:2.8,51:4.6,53:7.2,59:3.0,60:2.5,61:4.3,63:2.4,66:4.4,67:3.2};
const TYST=new Set([63]);   // repliken borttagen (Sanna 30/11); kaninen sänker muggen utan röst
const sounds={5:[['kanin-gullig/kanin-hej-4',0.8]],6:[['kanin-ny/kanin-ny-fortjust-2',L(6)+0.5]],11:[['glitter/glitter-1',0.3]],13:[['kanin-tack/kanin-tack-1',0.6]],18:[['swoosh/swoosh-1',0.3]],23:[['fagel-pip/fagel-pip-1',0]],24:[['fagel-pip/fagel-pip-2',0.8]],35:[['glitter/glitter-1',0.2]],38:[['landa-mjuk/landa-mjuk-1',0.7]],39:[['landa-mjuk/landa-mjuk-1',0.7]],42:[['sno-duns/sno-duns-1',0.7]],54:[['glitter/glitter-1',0.2]],64:[['fagel-pip/fagel-pip-3',0]],66:[['glitter/glitter-1',4.8]],69:[['fagel-pip/fagel-pip-1',0.3]]};
export const RADER=ROST.map((r,i)=>{const n=i+1,delay=n===1?0.2:[16,17,18].includes(n)?0.15:0.22,extra=[23,26].includes(n)?3:0,tail=[16,17].includes(n)?0.10:GLES;
  return {id:String(n).padStart(2,'0'),d:Math.max(MIN[n]||0,delay+(TYST.has(n)?0:L(n))+tail+extra),malin:TYST.has(n)?[]:[[n,delay]],ljud:sounds[n]||[],
    bild:r[2],s:{vy:vy(n),plats:n<19?'start':n<49?'trad':'stopp'}};});
RADER.push({id:'slut',d:3.05,bild:'Boken stängs',ljud:[['prassel-tyg/prassel-tyg-1',0.8],['landa-mjuk/landa-mjuk-1',1.3]],s:{vy:'bord',plats:'stopp'}});
