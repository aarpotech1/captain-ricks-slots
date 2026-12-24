CAPTAIN RICK'S SLOTS
A slot machine built around the Captain's Jackpot, by AARPOTECH.

WHAT SHE IS
-----------
An HTML5 game — a proper HTML game in the MIT engine's own form.
She plays right in her panel (captain-ricks-slots.html): no
install needed to play, on phone, tablet, or computer, portrait
or landscape, full-screen friendly, with big touch targets made
for playing on a tablet all day. The installer in this package
is only for keeping her at home on your own machine, the house
way.

She is built in the form of the MIT-licensed html5-slot-machine
game by Johannes Kronmüller (GitHub: johakr/html5-slot-machine,
fetched whole — see BUILD-NOTES.txt): five tumblers across, three
rows up. Her engine room (slots-core.js) is readable source, and
the panel and the house simulation play the exact same core.

FREE PLAY — CREDITS ONLY, NO CASH. She says so on her face.
No money in, no money out, no prizes, in every country. Credits
are the game, and the ADD 1,000 CREDITS button is free forever.

THE MACHINE
-----------
Five tumblers across, five paylines always on (three straight
rows, a V, and a peak). Bets: 5, 10, 15, 25, or 50 credits a spin,
covering all five lines. Wins pay left to right, longest run only.

She is built AROUND THE JACKPOT. A jackpot meter stands big on
her face, seeded at 1,000 credits and fed 2% of every bet, spin
after spin, until somebody takes her home. Everything else on
the machine is a road to that meter.

THE CAPTAIN'S SYMBOL LAW
------------------------
* RED is for the people of his ship — the crew.
* BLUE is the ship's other division, alongside them.
* GREEN rides with the colors, from the Captain's first word.
* THE CAPTAIN stands in navy blue and gold — his own portrait,
  framed in navy and gold, and the machine's body is dressed
  navy and gold to match. He tops the table: three across pay
  strong (250), four pay 1,000, and FIVE CAPTAINS ACROSS A LINE
  TAKE THE WHOLE JACKPOT METER.
* THE SHIP — his starship, the SS Doober — is the one that wins:
  her picture rides the reels, her line is the biggest number
  under the jackpot (150 / 500 / 1,500), and three or more ships
  anywhere in the window pay a scatter (3x / 10x / 50x your bet)
  and open the ROAD TO THE JACKPOT bonus game: pick one of three
  bridge consoles for 2x, 5x, or 12x your bet.
* The rest of his world rides with them: Deisel, Lane Staley
  the cat, the Tricorder, and a star.

THE PICTURES (all from the Captain's own picture library)
----------------------------------------------------------
* Her face: captain-rick-pointing.jpg (the pointing portrait).
* The gold Captain symbol: captain-rick-transporter-gold.jpg.
* The ship symbol: captain-rick-starship-over-earth.jpg —
  his starship over Earth, him on the bridge.
* The jackpot screen and the About face: captain-rick-action-
  figure-12inch.jpg — the Captain Rick 12-inch figure, navy
  and gold.
The Captain's portrait is the only photograph on the reels
besides his ship; everything else is drawn and labeled in
panel form.

SOUND
-----
Sound on everything: button clicks, the spin whir, a click as
each tumbler stops, a chime for a win, a bigger chime for a big
win, a sting when the ships open the bonus road, and a fanfare
for the jackpot. All of it is made live by the Web Audio road —
no sound files aboard. The first tap anywhere wakes her audio;
the SOUND switch turns her quiet or loud, and its first touch
can never mute her by accident.

HER MEASURED NUMBERS (not promised — measured)
-----------------------------------------------
The house simulation (selftest-sim.js) played 2,000,000 spins
of this exact core — same strips, same lines, same paytable —
at 5 credits a spin:
* Return to player: 94.88% measured
  (line wins 76.02% · ship scatter 6.06% · bonus game 10.80%
   · the jackpot 2.00%)
* The Captain's Jackpot (five Captains across): hit 7 times —
  measured 1 in 285,714 spins; mean jackpot paid 28,558 credits
* The Road to the Jackpot bonus (3+ ships): 34,409 triggers —
  measured 1 in 58 spins (1.72%)
* Winning spins: 8.08%
Run her yourself:  node selftest-sim.js 2000000

PRICE
-----
$0.99 — sold worldwide; the store road reaches the world.
The game herself stays credits-only in every country.
Updates are free (the Captain's law: updates are given away),
through the house update-package system in this folder.

Captain Rick's Slots, by AARPOTECH

A free cookie rides in every package from this house — the Captain's gift, an open invitation. It is offered, never forced: ACCEPT ALL COOKIES takes it, REJECT ALL COOKIES leaves it. See COOKIE-CONSENT.txt.

----------------------------------------------------------------
FINE PRINT
----------------------------------------------------------------
        ******************************************
        *      AARPOTECH · SEAL OF INTEGRITY      *
        ******************************************
        True words in the papers. Honest counts
        on the bench. Nothing forced on anybody.

Everything we sell is a program that we package.

FCC NOTICE — RECEIVE-ONLY SOFTWARE. This program is software only. It contains no radio transmitter and no radio receiver, it emits no radio-frequency energy, and it is not a radio frequency device under 47 CFR 2.801 or 47 CFR Part 15; no FCC equipment authorization is required for this software, none is held for it, and AARPOTECH claims no FCC certification, approval, or endorsement for it. The program reads data published for the public (such as USGS and NASA feeds) and plays, by link, the streams that licensed stations publish for the public, over your own device's internet connection; the stations — not this program — hold the FCC licenses for their transmissions. Any radio hardware you use with this program (your telephone, or a receiver or antenna you supply) is the equipment of its own manufacturer, which is responsible for that hardware's compliance with Part 15 of the FCC Rules; the maker of this software is not the manufacturer of your hardware. Operation of any radio frequency device is subject to the condition that it must not cause harmful interference (47 CFR 15.5). This software is not designed or marketed to receive cellular telephone frequencies, and it must not be used to intercept private communications (47 CFR 15.9 and 15.121; 18 U.S.C. 2511; 47 U.S.C. 605).


THE CAPTAIN'S COMPILED NOTES
----------------------------
The Captain's own notes for this build — compiled and edited
from the note papers in this folder — stand in COMPILED-NOTES.txt,
distributed with her papers under the house Notes Law
(December 23, 2026).

=====================================================================
TESTERS WANTED — CAPTAIN RICK'S SLOTS
=====================================================================
The Captain is asking for testers, and for design help, to bring
her up to par.

What to test: the five tumblers and five paylines; the scatter; the Road to the Jackpot bonus; the jackpot meter; and the sound on every control — on phone, tablet, and computer.

How to report: open an Issue on her GitHub repo and say what you
pressed, what happened, and your device and browser. Design help
is welcome by the same road.

THE CAPTAIN'S PROMISE: testers and design helpers whose work lands
in the build will be mentioned in the final build for their
attributes — your name in her credits, for what you gave.

