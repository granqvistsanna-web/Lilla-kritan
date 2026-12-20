// 101 Var är mamma? MANUS 4 (manus-4.md, 20/12): bilderboken, uppläst av Brage (var-ar-mamma-4/, eleven_v4, stability 0,4).
// Sanna 20/12: "put Brage's manus 4 into the timeline". Byggd ovanpå rader-3.mjs: SAMMA rader och längder, så att animationen i
// utkast-5 (som har många fasta tider från rad 10) stämmer. Bara berättarrösten byts, och repliken läggs efter handlingen.
// Ändrat mot rader-3: rad 21 (räkningen) utan pop/glitter, räknaren av i Rust; rad 42 1,4 s längre för "Snipp, snapp, snut".
// Inte med än: återseendet 41b–41d (41c-dar-var-mamma, 41d-langa-hals, 41e-tillsammans) väntar på sina tre nya bilder.
import * as R3 from './rader-3.mjs';
export const { TITEL, ROSTMAPP, UPPSKATTAD, MATTA, KORTEN } = R3;

// Brages repliker: [fil, längd i s], uppmätta (manus-4.md, "Inspelat")
const BRAGE = [
  ['01-for-lange-sedan', 5.44], ['03-lang-hals', 3.60], ['03b-tre-sma-barn', 1.59], ['04-den-minsta', 3.10], ['05-grona-blad', 3.49],
  ['06-upp-i-tradet', 2.11], ['06b-mamma-ropade', 3.36], ['07-trollslanda', 3.23], ['08-hit-och-dit', 3.69], ['09-flog-ivag', 3.58],
  ['10-var-var-mamma', 2.84], ['11a-dinon-ropade', 2.45], ['11b-svarade-hon', 2.88], ['12-fran-vattenfallet', 2.87], ['13-djupt-andetag', 3.96],
  ['13b-kritan-kom', 1.94], ['14-kritan-ritade-vagen', 4.27], ['15-hoga-ormbunkar', 3.58], ['16-for-kort', 3.41], ['17-tunga-steg', 3.89],
  ['18-tva-horn', 3.34], ['19-snall-triceratops', 2.05], ['20-glatt-leende', 3.43], ['22-varsitt-blad', 2.99], ['23-strackte-sig', 3.58],
  ['24-inte-ens', 3.39], ['25-lite-ledsen', 3.53], ['26-puffade', 3.87], ['27-litet-och-runt', 2.91], ['28-en-sten', 2.77],
  ['29-for-liten', 2.14], ['30-stor-sten', 3.09], ['31-sa-glad', 1.84], ['32-hogre', 2.49], ['33-en-stig', 5.19],
  ['34-mammas-fotspar', 2.91], ['35-hela-vagen', 2.52], ['36-visste-vagen', 1.86], ['37-foljde-med', 2.53], ['38-goda-blad', 4.07],
  ['39-stanna-och-ata', 2.01], ['40-hej-da-tack', 2.84], ['41a-ropade-igen', 2.52], ['41b-alldeles-nara', 2.66], ['42-snipp-snapp', 3.06],
];
export const ROST = [...R3.ROST, ...BRAGE.map(([f, l]) => ['var-ar-mamma-4/' + f, l, ''])];
const B = (fil, o) => { const i = BRAGE.findIndex(([f]) => f.startsWith(fil + '-')); if (i < 0) throw new Error('ingen replik ' + fil); return [R3.ROST.length + i + 1, o]; };

// rad → Brages repliker [fil, s in i raden]; efter handlingen, utan att krocka med ropen och svaren
const LAS = {
  '01': [B('01', 3.6)], '02': [], '03': [B('03', 1.6)], '03b': [B('03b', 1.6)], '04': [B('04', 0.8)], '05': [B('05', 1.2)], '06': [B('06', 2.0)],
  '06b': [B('06b', 3.0)], '06c': [], '07': [B('07', 0.6)], '08': [B('08', 4.6)], '09': [B('09', 0.6)],
  '10': [B('10', 0.1)],
  '11': [B('11a', 3.5), B('11b', 6.1)],   // efter ropet (0,3) och mammas svar (2,0); 11b går 1,5 s in i rad 12
  '12': [B('12', 1.8)], '13': [B('13', 0.3)], '13b': [B('13b', 0.4)], '14': [B('14', 8.0)],
  '15': [B('15', 1.0)], '16': [B('16', 0.4)], '17': [B('17', 1.5)], '18': [B('18', 1.3)], '19': [B('19', 2.2)], '20': [B('20', 0.5)],
  '21': [],                                // räkningen stryks
  '22': [B('22', 1.4)], '23': [B('23', 0.3)], '24': [B('24', 0.0)], '25': [B('25', 2.9)], '26': [B('26', 0.6)],
  '27': [B('27', 1.4)], '28': [B('28', 0.1)], '29': [B('29', 0.3)], '30': [B('30', 2.6)], '31': [B('31', 0.2)], '32': [B('32', 3.6)],
  '33': [B('33', 0.4)], '34': [B('34', 0.4)], '35': [B('35', 0.6)], '36': [B('36', 7.6)], '37': [B('37', 3.0)], '38': [B('38', 0.4)],
  '39': [B('39', 0.3)], '40': [B('40', 0.6)],
  '41': [B('41a', 5.2), B('41b', 8.1)],   // efter ropet (1,6), svaret (3,2) och skuttet
  '42': [B('42', 0.8)],
};
export const RADER = R3.RADER.map(r => {
  if (!(r.id in LAS)) throw new Error('rad utan läsning ' + r.id);
  const n = { ...r, malin: LAS[r.id] };
  if (r.id === '21') n.ljud = [];
  if (r.id === '42') n.d = r.d + 1.4;
  return n;
});
