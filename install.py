"""CAPTAIN RICK'S SLOTS — the house installer.

Copies the program from this folder into the owner's chosen home
(default: ~/CaptainRicksSlots, or the folder named on the command
line), verifies every copied file's SHA-256 against its source,
and writes the install record (.slots-manifest.json +
INSTALL-REPORT.txt) into the installed copy. The uninstaller reads
that same record and removes exactly what the installer placed —
nothing else.

She is an HTML5 game: the installed copy plays by opening
captain-ricks-slots.html. No install is needed to play her in the
panel or the Space — this installer is for keeping her at home
on the owner's own machine, the house way.

Run:  python3 install.py [target-folder]
"""

import hashlib
import json
import os
import shutil
import sys
import time

FILES = [
    "captain-ricks-slots.html",
    "slots-core.js",
    "selftest-sim.js",
    "captain-rick-pointing-small.jpg",
    "captain-gold-symbol.jpg",
    "ss-doober-symbol.jpg",
    "captain-rick-figure-small.jpg",
    "updater.py",
    "make_update_package.py",
    "install.py",
    "uninstall.py",
    "README.txt",
    "LICENSE.txt",
    "DRIVERS.txt",
    "LISTING.txt",
    "BUILD-NOTES.txt",
    "updates/index.json",
    "updates/shelf.json",
    "updates/incoming/README.txt",
    "updates/refused/README.txt",
]

HERE = os.path.dirname(os.path.abspath(__file__))
MANIFEST_NAME = ".slots-manifest.json"


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    target = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/CaptainRicksSlots")
    target = os.path.abspath(target)
    placed = []
    for rel in FILES:
        src = os.path.join(HERE, rel)
        dst = os.path.join(target, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)
        if sha256_file(src) != sha256_file(dst):
            print(f"REFUSED: {rel} failed its checksum after copying — install stopped.")
            return 1
        placed.append(rel)
    manifest = {"program": "captain-ricks-slots",
                "installed_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
                "target": target, "files": placed}
    with open(os.path.join(target, MANIFEST_NAME), "w") as f:
        json.dump(manifest, f, indent=2)
    with open(os.path.join(target, "INSTALL-REPORT.txt"), "w") as f:
        f.write("CAPTAIN RICK'S SLOTS — INSTALL REPORT\n")
        f.write(f"Installed to: {target}\n")
        f.write(f"Files placed and checksum-verified: {len(placed)}\n")
        for rel in placed:
            f.write(f"  {rel}\n")
        f.write("Play: open captain-ricks-slots.html — she is an HTML5 game.\n")
        f.write("Uninstall: run uninstall.py in this folder — it removes\n"
                "exactly the files named in the install record.\n")
    print(f"Installed {len(placed)} files to {target} — every file checksum-verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
