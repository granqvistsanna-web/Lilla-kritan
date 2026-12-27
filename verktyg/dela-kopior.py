#!/usr/bin/env python3
"""Sessionernas arbetskopior (.claude/worktrees/*) delar diskutrymme med huvudmappen.

Varje spårad fil som är byte för byte lika i huvudmappen byts mot en APFS-klon: samma
innehåll, samma sökväg, men tar ingen egen plats. Ändras den ena filen påverkas inte den andra.
Inget tas bort och ändrade filer rörs inte.

  python3 verktyg/dela-kopior.py [--prov] [arbetskopians namn ...]   (standard: alla)
"""
import ctypes, filecmp, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

MINST = 64 * 1024
libc = ctypes.CDLL(None, use_errno=True)


def git(mapp, *a):
    return subprocess.run(["git", "-C", str(mapp), *a], capture_output=True, check=True).stdout


def sig(s):
    return (s.st_ino, s.st_size, s.st_mtime_ns, s.st_ctime_ns)


def dela(rel, kopia, huvud, klara, prov):
    a, b = os.path.join(huvud, rel), os.path.join(kopia, rel)
    try:
        if os.path.islink(a) or os.path.islink(b) or os.path.realpath(a) != a or os.path.realpath(b) != b:
            return 0, None
        sa, sb = os.stat(a), os.stat(b)
        if sb.st_ino in klara:
            return 0, sb.st_ino
        if sb.st_size < MINST or sa.st_size != sb.st_size or sa.st_nlink > 1 or sb.st_nlink > 1:
            return 0, None
        if not filecmp.cmp(a, b, shallow=False):
            return 0, None
        if prov:
            return sb.st_blocks * 512, None
        tmp = f"{b}.klon-{os.getpid()}"
        if libc.clonefile(os.fsencode(a), os.fsencode(tmp), 0):
            return 0, None
        try:
            os.chmod(tmp, sb.st_mode & 0o7777)
            os.utime(tmp, ns=(sb.st_atime_ns, sb.st_mtime_ns))
            # Någon hann ändra en av filerna: låt den vara.
            if sig(os.stat(a)) != sig(sa) or sig(os.stat(b)) != sig(sb):
                return 0, None
            ino = os.stat(tmp).st_ino
            os.replace(tmp, b)
            return sb.st_blocks * 512, ino
        finally:
            if os.path.exists(tmp):
                os.unlink(tmp)
    except FileNotFoundError:
        return 0, None


def main():
    prov = "--prov" in sys.argv
    namn = [a for a in sys.argv[1:] if not a.startswith("--")]
    huvud = Path(git(".", "rev-parse", "--path-format=absolute", "--git-common-dir").decode().strip()).parent
    for kopia in sorted((huvud / ".claude/worktrees").iterdir()):
        if not (kopia / ".git").is_file() or (namn and kopia.name not in namn):
            continue
        t = time.time()
        marke = Path(git(kopia, "rev-parse", "--absolute-git-dir").decode().strip()) / "lk-delade"
        klara = {int(x) for x in marke.read_text().split()} if marke.exists() else set()
        filer = [os.fsdecode(f) for f in git(kopia, "ls-files", "-z").split(b"\0") if f]
        with ThreadPoolExecutor(4) as p:
            svar = list(p.map(lambda f: dela(f, str(kopia), str(huvud), klara, prov), filer))
        n, byte = sum(1 for s, _ in svar if s), sum(s for s, _ in svar)
        if not prov:
            marke.write_text("\n".join(str(i) for _, i in svar if i))
            if n:
                git(kopia, "status", "--porcelain")  # git läser om filerna en gång
        print(f"{kopia.name}: {n} filer, {byte / 1e9:.1f} GB {'kan delas' if prov else 'delas nu'} ({time.time() - t:.0f} s)", flush=True)


main()
