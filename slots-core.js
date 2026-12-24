/*
 * CAPTAIN RICK'S SLOTS — the game core.
 * by AARPOTECH. Readable source, the fleet way.
 *
 * Pure game math: symbols, reel strips, paylines, the paytable,
 * the Captain's Jackpot meter, and the ship-opened Road to the
 * Jackpot bonus game. No DOM in here — the panel drives this core,
 * and the house simulation (selftest-sim.js) measures this exact
 * core, so the numbers in the papers are the numbers she plays.
 *
 * Built in the form of the MIT-licensed html5-slot-machine game
 * by Johannes Kronmüller (see LICENSE.txt) — five tumblers across,
 * three rows up, spinning on the Web Animations road.
 *
 * FREE PLAY: credits only. No cash, no prizes, anywhere.
 */
(function (global) {
  "use strict";

  /* ---------- The symbols (the Captain's symbol law) ----------
   * RED  = the people of his ship, the crew.
   * BLUE = the ship's other division, alongside them.
   * GREEN rides with the colors, from the Captain's first word.
   * THE CAPTAIN in navy blue and gold tops the table.
   * THE SHIP is the one that wins: biggest line under the jackpot,
   * and ships open the road to the jackpot.                        */
  var SYMBOLS = {
    CAPTAIN:   { name: "THE CAPTAIN",  label: "CAPTAIN",   kind: "photo-captain" },
    SHIP:      { name: "SS DOOBER",    label: "SS DOOBER", kind: "photo-ship" },
    DEISEL:    { name: "DEISEL",       label: "DEISEL",    kind: "drawn" },
    LANE:      { name: "LANE STALEY",  label: "LANE",      kind: "drawn" },
    TRICORDER: { name: "TRICORDER",    label: "TRICORDER", kind: "drawn" },
    STAR:      { name: "STAR",         label: "STAR",      kind: "drawn" },
    RED:       { name: "CREW RED",     label: "RED",       kind: "gem-red" },
    GREEN:     { name: "GREEN",        label: "GREEN",     kind: "gem-green" },
    BLUE:      { name: "DIVISION BLUE", label: "BLUE",     kind: "gem-blue" }
  };
  var SYMBOL_IDS = Object.keys(SYMBOLS);

  /* ---------- The reel strips ----------
   * Five tumblers, 32 stops each. The counts ARE the weights:
   * a symbol's count on a reel is how many stops carry it.
   * The strips are dealt from these counts by the balanced
   * dealer below — the same strips in the panel and the sim.   */
  var STRIP_LENGTH = 32;
  var COUNTS = [
    { CAPTAIN: 2, SHIP: 2, DEISEL: 3, LANE: 3, TRICORDER: 4, STAR: 3, RED: 5, GREEN: 5, BLUE: 5 },
    { CAPTAIN: 2, SHIP: 1, DEISEL: 4, LANE: 3, TRICORDER: 3, STAR: 3, RED: 5, GREEN: 5, BLUE: 6 },
    { CAPTAIN: 1, SHIP: 1, DEISEL: 3, LANE: 4, TRICORDER: 3, STAR: 4, RED: 5, GREEN: 6, BLUE: 5 },
    { CAPTAIN: 2, SHIP: 1, DEISEL: 3, LANE: 3, TRICORDER: 4, STAR: 3, RED: 6, GREEN: 4, BLUE: 6 },
    { CAPTAIN: 2, SHIP: 2, DEISEL: 4, LANE: 3, TRICORDER: 3, STAR: 4, RED: 5, GREEN: 5, BLUE: 4 }
  ];

  function buildStrip(counts) {
    /* Balanced dealer: at each stop, deal the symbol with the
     * most stops still owed per slot remaining — spreads every
     * symbol evenly around the tumbler, deterministically. */
    var remaining = {};
    var total = 0;
    SYMBOL_IDS.forEach(function (id) {
      remaining[id] = counts[id] || 0;
      total += remaining[id];
    });
    var strip = [];
    for (var slot = total; slot > 0; slot--) {
      var best = null, bestScore = -1;
      SYMBOL_IDS.forEach(function (id) {
        if (remaining[id] <= 0) return;
        var score = remaining[id] / slot;
        if (score > bestScore) { bestScore = score; best = id; }
      });
      strip.push(best);
      remaining[best]--;
    }
    return strip;
  }
  var STRIPS = COUNTS.map(buildStrip);

  /* ---------- The paylines ----------
   * Five lines across the five tumblers: three straight rows,
   * a V, and a peak. Wins pay left to right, longest run only. */
  var LINES = [
    [0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2],
    [0, 1, 2, 1, 0],
    [2, 1, 0, 1, 2]
  ];

  /* ---------- The paytable (per ONE credit of line bet) ----------
   * The Captain tops the table. Five Captains on a line do not
   * pay a number — they take the JACKPOT METER, the whole road.
   * The ship's line is the biggest number under the jackpot.    */
  var PAYTABLE = {
    CAPTAIN:   { 3: 250, 4: 1000, 5: "JACKPOT" },
    SHIP:      { 3: 150, 4: 500,  5: 1500 },
    DEISEL:    { 3: 70,  4: 180,  5: 600 },
    LANE:      { 3: 60,  4: 150,  5: 500 },
    TRICORDER: { 3: 45,  4: 120,  5: 400 },
    STAR:      { 3: 35,  4: 90,   5: 300 },
    RED:       { 3: 30,  4: 75,   5: 250 },
    GREEN:     { 3: 24,  4: 60,   5: 200 },
    BLUE:      { 3: 18,  4: 50,   5: 150 }
  };

  /* ---------- The ship road ----------
   * Ships anywhere in the window: three or more open the ROAD
   * TO THE JACKPOT bonus game, and pay a scatter on the spot.   */
  var SHIP_SCATTER_PAY = { 3: 3, 4: 10, 5: 50 }; /* x total bet; 5 means 5-or-more */
  var BONUS_PRIZES = [2, 5, 12];                  /* x total bet; one console each */

  /* ---------- The Captain's Jackpot ----------
   * A growing meter on her face. Every spin feeds it 2% of the
   * bet. Five Captains across a line take the whole meter, and
   * she reseeds at the seed and starts growing again.           */
  var JACKPOT_SEED = 1000;
  var JACKPOT_FEED_RATE = 0.02;

  var BET_LEVELS = [5, 10, 15, 25, 50]; /* total credits per spin; 5 lines always on */

  /* ---------- Spinning ---------- */
  function spinStops(rng) {
    var stops = [];
    for (var r = 0; r < 5; r++) stops.push(Math.floor(rng() * STRIP_LENGTH));
    return stops;
  }

  function windowFromStops(stops) {
    /* grid[reel] = [top, middle, bottom] */
    var grid = [];
    for (var r = 0; r < 5; r++) {
      var s = STRIPS[r], p = stops[r];
      grid.push([s[p % STRIP_LENGTH], s[(p + 1) % STRIP_LENGTH], s[(p + 2) % STRIP_LENGTH]]);
    }
    return grid;
  }

  /* ---------- Judging a spin ----------
   * meter is the jackpot meter BEFORE this spin's feed.
   * Returns every win, named, so the panel can show her work.  */
  function evaluate(grid, totalBet, meter) {
    var lineBet = totalBet / LINES.length;
    var result = {
      lineWins: [], lineWinTotal: 0,
      shipCount: 0, scatterPay: 0,
      bonusTriggered: false,
      jackpotHit: false, jackpotAmount: 0,
      totalWin: 0
    };
    var fedMeter = meter + totalBet * JACKPOT_FEED_RATE;

    for (var li = 0; li < LINES.length; li++) {
      var line = LINES[li];
      var sym = grid[0][line[0]];
      var run = 1;
      for (var r = 1; r < 5; r++) {
        if (grid[r][line[r]] === sym) run++; else break;
      }
      if (run >= 3) {
        var pay = PAYTABLE[sym][run];
        if (pay === "JACKPOT") {
          result.jackpotHit = true;
          result.jackpotAmount = Math.floor(fedMeter);
          result.lineWins.push({ line: li + 1, symbol: sym, count: run, amount: result.jackpotAmount, jackpot: true });
        } else {
          var amount = pay * lineBet;
          result.lineWins.push({ line: li + 1, symbol: sym, count: run, amount: amount, jackpot: false });
          result.lineWinTotal += amount;
        }
      }
    }

    for (var rr = 0; rr < 5; rr++)
      for (var row = 0; row < 3; row++)
        if (grid[rr][row] === "SHIP") result.shipCount++;

    if (result.shipCount >= 3) {
      var tier = Math.min(result.shipCount, 5);
      result.scatterPay = SHIP_SCATTER_PAY[tier] * totalBet;
      result.bonusTriggered = true;
    }

    result.totalWin = result.lineWinTotal + result.scatterPay + (result.jackpotHit ? result.jackpotAmount : 0);
    result.meterAfter = result.jackpotHit ? JACKPOT_SEED : fedMeter;
    return result;
  }

  function bonusPrize(rng) {
    /* The player picks one of three consoles; the prizes stand
     * behind them in an order the deal shuffles. The expected
     * prize is the mean — the sim measures the real road. */
    return BONUS_PRIZES[Math.floor(rng() * BONUS_PRIZES.length)];
  }

  var api = {
    SYMBOLS: SYMBOLS, SYMBOL_IDS: SYMBOL_IDS,
    STRIP_LENGTH: STRIP_LENGTH, COUNTS: COUNTS, STRIPS: STRIPS,
    LINES: LINES, PAYTABLE: PAYTABLE,
    SHIP_SCATTER_PAY: SHIP_SCATTER_PAY, BONUS_PRIZES: BONUS_PRIZES,
    JACKPOT_SEED: JACKPOT_SEED, JACKPOT_FEED_RATE: JACKPOT_FEED_RATE,
    BET_LEVELS: BET_LEVELS,
    spinStops: spinStops, windowFromStops: windowFromStops,
    evaluate: evaluate, bonusPrize: bonusPrize
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SlotsCore = api;
})(typeof window !== "undefined" ? window : globalThis);
