/*
 * CAPTAIN RICK'S SLOTS — the house measurement.
 * Runs the shipped game core (slots-core.js) through a long,
 * honest simulation and prints the MEASURED numbers: return to
 * player, the Captain's Jackpot frequency, and the Road to the
 * Jackpot bonus trigger rate. Nothing here is theoretical — the
 * sim plays the same strips, lines, and paytable the panel plays.
 *
 * Run:  node selftest-sim.js [spins]
 */
"use strict";
const Core = require("./slots-core.js");

const SPINS = parseInt(process.argv[2] || "2000000", 10);
const BET = 5; // total credits per spin (line bet 1) — RTP is bet-scale free

let meter = Core.JACKPOT_SEED;
let wagered = 0, returned = 0;
let lineReturned = 0, scatterReturned = 0, bonusReturned = 0, jackpotReturned = 0;
let jackpots = 0, bonusTriggers = 0, winningSpins = 0;
let shipLineWins = 0, captainLineWins = 0;
const jackpotGaps = [];
let sinceJackpot = 0;

for (let i = 0; i < SPINS; i++) {
  const stops = Core.spinStops(Math.random);
  const grid = Core.windowFromStops(stops);
  const res = Core.evaluate(grid, BET, meter);
  meter = res.meterAfter;
  wagered += BET;
  let ret = res.totalWin;
  lineReturned += res.lineWinTotal;
  scatterReturned += res.scatterPay;
  if (res.jackpotHit) {
    jackpots++;
    jackpotReturned += res.jackpotAmount;
    jackpotGaps.push(sinceJackpot + 1);
    sinceJackpot = 0;
  } else sinceJackpot++;
  if (res.bonusTriggered) {
    bonusTriggers++;
    const prize = Core.bonusPrize(Math.random) * BET;
    bonusReturned += prize;
    ret += prize;
  }
  for (const w of res.lineWins) {
    if (w.symbol === "SHIP") shipLineWins++;
    if (w.symbol === "CAPTAIN" && !w.jackpot) captainLineWins++;
  }
  if (ret > 0) winningSpins++;
  returned += ret;
}

const pct = (x) => (100 * x).toFixed(2) + "%";
console.log("CAPTAIN RICK'S SLOTS — MEASURED SIMULATION");
console.log("spins simulated:        " + SPINS.toLocaleString("en-US"));
console.log("bet per spin:           " + BET + " credits (5 lines x 1)");
console.log("total wagered:          " + wagered.toLocaleString("en-US") + " credits");
console.log("total returned:         " + returned.toLocaleString("en-US") + " credits");
console.log("MEASURED RTP:           " + pct(returned / wagered));
console.log("  from line wins:       " + pct(lineReturned / wagered));
console.log("  from ship scatter:    " + pct(scatterReturned / wagered));
console.log("  from bonus game:      " + pct(bonusReturned / wagered));
console.log("  from the jackpot:     " + pct(jackpotReturned / wagered));
console.log("winning spins:          " + winningSpins.toLocaleString("en-US") + " (" + pct(winningSpins / SPINS) + ")");
console.log("JACKPOTS (5 Captains):  " + jackpots + "  ->  1 in " + (jackpots ? Math.round(SPINS / jackpots).toLocaleString("en-US") : "—") + " spins");
if (jackpotGaps.length) {
  const avg = jackpotGaps.reduce((a, b) => a + b, 0) / jackpotGaps.length;
  console.log("  mean spins between jackpots: " + Math.round(avg).toLocaleString("en-US"));
  console.log("  mean jackpot paid:      " + Math.round(jackpotReturned / jackpots).toLocaleString("en-US") + " credits");
}
console.log("BONUS (3+ ships):       " + bonusTriggers.toLocaleString("en-US") + "  ->  1 in " + Math.round(SPINS / bonusTriggers).toLocaleString("en-US") + " spins (" + pct(bonusTriggers / SPINS) + ")");
console.log("ship line wins:         " + shipLineWins.toLocaleString("en-US"));
console.log("captain line wins (3-4): " + captainLineWins.toLocaleString("en-US"));
console.log("final jackpot meter:    " + Math.floor(meter).toLocaleString("en-US") + " credits (still growing, unclaimed)");
