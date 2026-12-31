#!/usr/bin/env python3
"""Replikernas längder till koden, mätta i rösten: python3 langder.py  ->  produktion/kritans-resa/stopp/src/polen_rader.rs
Efter en omtagning: kör det här, bygg om, sätt FIKA i stopp/src/polen_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-polen.sh)."""
import subprocess
from pathlib import Path
R = Path(__file__).resolve().parents[2]; ut = []
KLIPPTA = ('01b', '27')          # borta ur filmen efter Sannas not 30/12; inspelningarna ligger kvar
for f in sorted((R / 'assets/ljud/roster/bussen-till-polen').glob('*.m4a')):
    if f.name.split('-')[0] in KLIPPTA: continue
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])); ut.append(f'pub const R{f.name.split("-")[0].upper()}: f64 = {d:.2f};')
assert len(ut) == 59, len(ut)
(R / 'produktion/kritans-resa/stopp/src/polen_rader.rs').write_text('//! Malins längder i 141, skrivna av avsnitt/141-bussen-till-polen/langder.py: ändra inte för hand.\n' + '\n'.join(ut) + '\n')
