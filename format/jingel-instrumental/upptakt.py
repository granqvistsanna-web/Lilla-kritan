# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["numpy", "soundfile"]
# ///
"""c2: två slags upptakt före tagning C, så att introt har musik från början som det svenska (Sanna 2026-12-22: "c is ok but it starts too late").
Originalen är orörda, och tagningen ligger hel och oförändrad ovanpå upptakten.
Kör: uv run upptakt.py  (skriver media/jingel-en-v2-c2.m4a och media/jingel-instr-c2.m4a i intro-craten).
Engelska: ../jingel-en-v2/upptakt-c.wav är C:s egna 0–1,3 s utan röst (demucs htdemucs: mixen minus rösten).
Instrumentala: C:s egna slag 6 och 7 (3,68–4,93 s, ta-da:t och ackordet på C), och slag 8 (F) som klingar över in i insatsen."""
import subprocess, tempfile, pathlib, numpy as np, soundfile as sf
HAR = pathlib.Path(__file__).parent; MEDIA = HAR / "../../produktion/youtube/sang-intro-v2/fframes/media"; SR = 44100
def las(p, t):
    w = f"{t}/{p.stem}.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-ar", str(SR), "-ac", "2", w], check=True); return sf.read(w)[0]
def bygg(tagning, kalla, tyst, flytt, fran, ton, sank, db, ut):
    """tyst: tystnad före tagningen. flytt: källans tid minus introts. fran: där upptakten börjar i källan. ton: uttoningen i introts tid. sank: upptakten lägre (dB). db: hela jingelns nivå"""
    with tempfile.TemporaryDirectory() as t:
        x, u = las(tagning, t), las(kalla, t)
        n0 = round(tyst * SR); y = np.zeros((n0 + len(x), 2)); y[n0:] = x
        a, b = round(fran * SR), round((ton[1] + flytt) * SR); b = min(b, len(u)); tid = np.arange(a, b) / SR - flytt
        f = np.cos(np.clip((tid - ton[0]) / (ton[1] - ton[0]), 0, 1) * np.pi / 2) ** 2 * np.clip((tid - tid[0]) / 0.008, 0, 1)
        i = round((fran - flytt) * SR); y[i:i + b - a] += u[a:b] * f[:, None] * 10 ** (-sank / 20)
        w = f"{t}/ut.wav"; sf.write(w, y * 10 ** (db / 20), SR, subtype="FLOAT")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", w, "-ar", "48000", "-c:a", "aac", "-b:a", "256k", MEDIA / ut], check=True)
        print(ut, f"upptakten börjar {fran - flytt:.3f} s, topp {np.abs(y).max() * 10 ** (db / 20):.2f}")
bygg(HAR / "../jingel-en-v2/jingel-en-v2-c.mp3", HAR / "../jingel-en-v2/upptakt-c.wav", 1.33, 1.2245 - 1.33, 0.0, (1.315, 1.35), 0, -2.6, "jingel-en-v2-c2.m4a")
bygg(HAR / "jingel-instr-c.mp3", HAR / "jingel-instr-c.mp3", 1.35, 4.886 - 1.35, 3.685, (1.45, 2.0), 4, -0.5, "jingel-instr-c2.m4a")
