#!/usr/bin/env python3
"""Replikernas längder till koden, mätta i rösten: python3 langder.py  ->  produktion/kritans-resa/stopp/src/australien_rader.rs
Efter en omtagning: kör det här, bygg om, sätt FIKA i stopp/src/australien_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-australien.sh)."""
import subprocess
from pathlib import Path
R = Path(__file__).resolve().parents[2]; ut = []
for f in sorted((R / 'assets/ljud/roster/bussen-till-australien').glob('*.m4a')):
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])); ut.append(f'pub const R{f.name.split("-")[0].upper()}: f64 = {d:.2f};')
assert len(ut) == 61, len(ut)
(R / 'produktion/kritans-resa/stopp/src/australien_rader.rs').write_text('//! Malins längder i 138, skrivna av avsnitt/138-bussen-till-australien/langder.py: ändra inte för hand.\n' + '\n'.join(ut) + '\n')
