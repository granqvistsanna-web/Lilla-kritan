#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/flod_rader.rs
Finns rösten i assets/ljud/roster/bussen-till-floden/ mäts den, annars används uppskattningen nedan (samma ord hos Malin i 106–108).
Efter en ny inspelning: kör det här, bygg om, sätt FIKA i stopp/src/flod.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-flod.sh)."""
import re, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; H = Path(__file__).resolve().parent; ROST = R / 'assets/ljud/roster/bussen-till-floden'
GISSAT = {'01': 2.6, '02': 2.55, '03': 1.55, '04': .95, '05': 1.82, '06': 1.13, '06b': 3.0, '07': 1.9, '08': 1.7, '09': 1.15, '10': 1.05, '11': 2.5, '12': 1.3, '12b': 3.0, '13': 2.1, '14': 1.9, '15': 1.35, '16': 1.1,
          '17': 1.8, '18': 1.75, '19': 1.0, '20': 1.25, '21': 2.1, '22': 1.55, '23': 1.75, '24': 1.3, '25': 1.35, '26': 1.87, '27': 2.85, '28': 1.45, '28b': 2.67, '29': 1.1, '30': 1.7, '31': .95, '32': 2.2, '33': .96, '34': .95,
          '35': 1.9, '36': 1.12, '37': 1.25, '38': 1.7, '40': 1.0, '41': .86, '42': 2.7, '43': 1.2, '44': 2.0, '45': 1.9, '46': 1.6, '47': 1.35, '48': 1.35, '49': 2.2, '50': 1.05, '51': 1.2, '52': 1.2, '53': 1.15, '54': 1.0,
          '55': 1.0, '56': 1.7, '57': 2.96, '58': 1.19, '59': 2.07, '60': 1.22, '61': 1.11, '62': 1.93}

def rader():
    """[(nummer, filnamn, text, längd, inspelad)] i filmens ordning"""
    ut = []
    for i in ('1', '2', '3-fika', '4', '5'):
        for l in (H / f'rost-{i}.txt').read_text().splitlines():
            m = re.match(r'((\d+b?)-\S+)\s+(?:\[[^\]]*\]\s*)?(.+)', l)
            if not m: continue
            f = ROST / f'{m[1]}.m4a'; fin = f.exists()
            n = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout) if fin else GISSAT[m[2]]
            ut.append((m[2], m[1], m[3], round(n, 2), fin))
    return ut

if __name__ == '__main__':
    r = rader(); assert {x[0] for x in r} == set(GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 110, skrivna av avsnitt/110-bussen-till-floden/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/flod_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
