// 066: en tidsbas för bild och ljud. Röstlängderna ersätts med mätningar av forbered-rost.py.
import { ROST, UPPSKATTAD } from './rostdata.mjs';
export { ROST, UPPSKATTAD };
export const TITEL='Kaninen och vanten i boken', ROSTMAPP='kaninen-och-vanten-i-boken';
export const MATTA=['vinterljud/vinterljud-2',0.24], GLES=0.9;
export const L=n=>ROST[n-1][1];
const vy=n=>n<=2?'bord':n<=4?'in':n<=14?'start':n<=22?'ak':n===23?'ak':n<=25?'trad':n===26?'uppslag':n<=28?'vante':n<=48?'pall':n<=65?'fika':n<=69?'mat':n===70?'trad':n===71?'uppslag':'hejda';
const MIN={3:3.5,5:4.2,10:9.0,14:4.0,16:4.2,17:2.6,18:4.0,23:6.0,26:6.3,29:3.6,34:9.0,38:3.0,39:3.0,41:3.2,42:3.0,43:2.4,44:3.2,45:4.2,46:4.0,47:3.4,51:5.8,53:9.0,59:4.0,60:3.5,61:5.2,63:4.0,66:7.5,67:4.3};
const sounds={5:[['kanin-gullig/kanin-hej-4',0.8]],6:[['kanin-ny/kanin-ny-fortjust-2',L(6)+0.5]],11:[['glitter/glitter-1',0.3]],13:[['kanin-tack/kanin-tack-1',0.6]],18:[['swoosh/swoosh-1',0.3]],23:[['fagel-pip/fagel-pip-1',0]],24:[['fagel-pip/fagel-pip-2',0.8]],35:[['glitter/glitter-1',0.2]],38:[['landa-mjuk/landa-mjuk-1',0.7]],39:[['landa-mjuk/landa-mjuk-1',0.7]],42:[['sno-duns/sno-duns-1',0.7]],54:[['glitter/glitter-1',0.2]],64:[['fagel-pip/fagel-pip-3',0]],66:[['glitter/glitter-1',4.8]],69:[['fagel-pip/fagel-pip-1',0.3]]};
export const RADER=ROST.map((r,i)=>{const n=i+1,delay=n===1?0.3:0.45,extra=[23,26].includes(n)?3:0;
  return {id:String(n).padStart(2,'0'),d:Math.max(MIN[n]||0,delay+L(n)+GLES+extra),malin:[[n,delay]],ljud:sounds[n]||[],
    bild:r[2],s:{vy:vy(n),plats:n<19?'start':n<49?'trad':'stopp'}};});
RADER.push({id:'slut',d:3.05,bild:'Boken stängs',ljud:[['prassel-tyg/prassel-tyg-1',0.8],['landa-mjuk/landa-mjuk-1',1.3]],s:{vy:'bord',plats:'stopp'}});
