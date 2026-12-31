#!/usr/bin/env python3
"""Replikernas längder till koden, mätta i rösten: python3 langder.py  ->  produktion/kritans-resa/stopp/src/sydpolen_rader.rs
Efter en omtagning: kör det här, bygg om, sätt FIKA i stopp/src/sydpolen_vag.rs till det fikan skriver ut, och rendera."""
import subprocess
from pathlib import Path
R = Path(__file__).resolve().parents[2]; ut = []
for f in sorted((R / 'assets/ljud/roster/bussen-till-sydpolen').glob('*.m4a')):
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])); ut.append(f'pub const R{f.name.split("-")[0].upper()}: f64 = {d:.2f};')
assert len(ut) == 62, len(ut)          # 29 (mjölkkommentaren) är struken 30/12
(R / 'produktion/kritans-resa/stopp/src/sydpolen_rader.rs').write_text('//! Malins längder i 119, skrivna av avsnitt/119-bussen-till-sydpolen/langder.py: ändra inte för hand.\n' + '\n'.join(ut) + '\n')
