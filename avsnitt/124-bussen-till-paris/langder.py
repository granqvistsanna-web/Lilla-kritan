#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/paris_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-paris/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/paris_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-paris.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-paris'
# raderna som står ordagrant i 110 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.4, '01b': 2.1, '02': 2.55, '03': 1.6, '04': 0.86, '05': 1.82, '06': 0.95, '07': 1.75, '08': 1.6, '09': 1.45, '10': 1.2, '11': 1.05, '12': 2.75, '13': 0.95, '14': 1.6, '15': 2.05, '16': 1.2, '17': 1.1, '18': 2.5, '19': 1.15, '20': 2.9, '21': 1.45, '22': 1.4, '23': 1.35, '24': 1.87, '25': 3.1, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.05, '31': 1.9, '32': 0.96, '33': 1.0, '34': 2.0, '35': 1.12, '36': 1.0, '37': 1.45, '38': 1.0, '39': 0.86, '40': 2.5, '41': 1.1, '42': 1.0, '43': 0.85, '44': 2.1, '45': 2.2, '46': 1.2, '47': 1.35, '48': 2.2, '49': 0.8, '50': 0.8, '51': 1.0, '52': 0.8, '53': 1.05, '54': 0.95, '55': 1.05, '56': 2.9, '57': 1.19, '58': 2.07, '59': 1.22, '60': 1.3, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 124, skrivna av avsnitt/124-bussen-till-paris/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/paris_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
