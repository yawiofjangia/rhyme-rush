// The rules of RHYME RUSH, with no drawing and no input in here: a pure
// state machine the renderer reads and the screenshot autopilot drives.
//
// The round: two rhyme families are on the table (say MOON and NIGHT).
// Type a word that rhymes with either one. A valid new rhyme scores points
// and adds time; rhyming with the OTHER family than your last rhyme doubles
// the points (a "weave"); each family hides one golden word worth 5x. A
// wrong guess breaks your streak and costs a second. Every 8 valid rhymes
// the level rises and two fresh families arrive. The round ends when the
// clock hits zero.

import {
  FEEDBACK_SECONDS,
  GOLDEN_MULTIPLIER,
  HINT_COST,
  LEVEL_BANNER_SECONDS,
  MAX_INPUT,
  POINTS_BASE,
  RHYMES_PER_LEVEL,
  START_TIME,
  TIME_CAP,
  TIME_PER_LEVEL,
  TIME_PER_MISS,
  TIME_PER_RHYME,
  WEAVE_MULTIPLIER,
} from './config.js';
import { FAMILIES, familiesOfTier, wordSet } from './words.js';
import { intBelow, makeRandom } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** A fresh world. `seed` drives every random choice in the round. */
export function createWorld(seed) {
  const state = {
    screen: SCREEN_TITLE,
    seed,
    random: makeRandom(seed),
    level: 1,
    families: [FAMILIES[0], FAMILIES[1]],
    sets: [wordSet(FAMILIES[0]), wordSet(FAMILIES[1])],
    found: new Set(),
    foundByFamily: [0, 0],
    chain: [],
    score: 0,
    best: loadBest(),
    newBest: false,
    streak: 0,
    bestStreak: 0,
    lastFamily: null,
    validThisLevel: 0,
    goldenFound: 0,
    hintsUsed: 0,
    timeLeft: START_TIME,
    elapsed: 0,
    input: '',
    feedback: null,
    banner: null,
    shakeUntil: 0,
    missed: [],
  };
  pickFamilies(state, true);
  return state;
}

function loadBest() {
  try {
    const raw = localStorage.getItem('rhyme-rush.best');
    const n = raw === null ? 0 : Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    localStorage.setItem('rhyme-rush.best', String(score));
  } catch {
    // Private mode or file:// without storage: the round still counts.
  }
}

/** Choose two different families for the current level's difficulty. */
function pickFamilies(state, first) {
  const pool =
    state.level <= 1
      ? familiesOfTier(1)
      : state.level === 2
        ? FAMILIES
        : familiesOfTier(2);
  let a = intBelow(state.random, pool.length);
  let b = intBelow(state.random, pool.length);
  while (b === a) b = intBelow(state.random, pool.length);
  // Never repeat a family from the pair just played.
  if (!first) {
    while (pool[a] === state.families[0] || pool[a] === state.families[1]) a = intBelow(state.random, pool.length);
    while (b === a || pool[b] === state.families[0] || pool[b] === state.families[1]) b = intBelow(state.random, pool.length);
  }
  state.families = [pool[a], pool[b]];
  state.sets = [wordSet(pool[a]), wordSet(pool[b])];
  state.found = new Set();
  state.foundByFamily = [0, 0];
  state.lastFamily = null;
  state.validThisLevel = 0;
}

/** Start (or restart) a round from the title or game-over screen. */
export function startRound(state) {
  state.screen = SCREEN_PLAY;
  state.level = 1;
  state.chain = [];
  state.score = 0;
  state.newBest = false;
  state.streak = 0;
  state.bestStreak = 0;
  state.goldenFound = 0;
  state.hintsUsed = 0;
  state.timeLeft = START_TIME;
  state.elapsed = 0;
  state.input = '';
  state.feedback = null;
  state.banner = null;
  state.missed = [];
  pickFamilies(state, true);
}

/** Advance the clock and expire transient messages. */
export function step(state, dt) {
  state.elapsed += dt;
  if (state.screen !== SCREEN_PLAY) return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    finishRound(state);
  }
  if (state.feedback !== null && state.elapsed > state.feedback.until) state.feedback = null;
  if (state.banner !== null && state.elapsed > state.banner.until) state.banner = null;
}

function finishRound(state) {
  state.screen = SCREEN_OVER;
  state.input = '';
  state.feedback = null;
  state.banner = null;
  state.missed = state.families.flatMap((family) =>
    family.words.filter((word) => !state.found.has(word)).slice(0, 6),
  );
  if (state.score > state.best) {
    state.best = state.score;
    state.newBest = true;
    saveBest(state.score);
  }
}

/** Words in family `index` the player has not found yet. */
export function unfound(state, index) {
  return state.families[index].words.filter((word) => !state.found.has(word));
}

/** Judge one typed word. Returns what happened, for feedback and scoring. */
export function submitWord(state, raw) {
  const word = String(raw).trim().toUpperCase();
  if (word.length < 2) {
    return say(state, 'Type a word, then ENTER', 'info');
  }
  if (!/^[A-Z]+$/.test(word)) {
    return say(state, 'Letters only — no numbers or spaces', 'bad');
  }
  if (state.found.has(word)) {
    return say(state, `${word} is already in your chain`, 'info');
  }
  const family = state.sets[0].has(word) ? 0 : state.sets[1].has(word) ? 1 : -1;
  if (family === -1) {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - TIME_PER_MISS);
    state.shakeUntil = state.elapsed + 0.35;
    return say(
      state,
      `${word} rhymes with neither ${state.families[0].seed} nor ${state.families[1].seed}`,
      'bad',
    );
  }
  const weave = state.lastFamily !== null && family !== state.lastFamily;
  const golden = word === state.families[family].golden;
  let points = POINTS_BASE;
  if (weave) points *= WEAVE_MULTIPLIER;
  if (golden) points *= GOLDEN_MULTIPLIER;
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.timeLeft = Math.min(TIME_CAP, state.timeLeft + TIME_PER_RHYME);
  state.found.add(word);
  state.foundByFamily[family] += 1;
  state.chain.push({ word, family, points, golden, weave });
  state.lastFamily = family;
  state.validThisLevel += 1;
  if (golden) state.goldenFound += 1;
  let text = `${word}  +${points}`;
  if (golden) text += '  ★ GOLDEN WORD!';
  else if (weave) text += '  — WEAVE ×2!';
  else if (state.streak >= 3) text += `  — streak ×${state.streak}`;
  const result = say(state, text, golden ? 'gold' : 'good');
  if (state.validThisLevel >= RHYMES_PER_LEVEL) levelUp(state);
  return result;
}

function levelUp(state) {
  state.level += 1;
  state.timeLeft = Math.min(TIME_CAP, state.timeLeft + TIME_PER_LEVEL);
  pickFamilies(state, false);
  state.banner = {
    text: `LEVEL ${state.level} — fresh rhymes!  +${TIME_PER_LEVEL}s`,
    until: state.elapsed + LEVEL_BANNER_SECONDS,
  };
}

/** Spend points to reveal one unfound word. Returns the hint, or null. */
export function hint(state) {
  const pool = [0, 1].flatMap((index) =>
    unfound(state, index).map((word) => ({ word, family: index })),
  );
  if (pool.length === 0) return null;
  const pick = pool[intBelow(state.random, pool.length)];
  state.score = Math.max(0, state.score - HINT_COST);
  state.hintsUsed += 1;
  say(state, `Hint (−${HINT_COST}): ${pick.word} rhymes with ${state.families[pick.family].seed}`, 'info');
  return pick;
}

/** Put a message on screen for a while; returns it for the caller too. */
function say(state, text, kind) {
  const message = { text, kind, until: state.elapsed + FEEDBACK_SECONDS };
  state.feedback = message;
  return message;
}

/** Append a letter to the input line (at most MAX_INPUT letters). */
export function typeLetter(state, letter) {
  if (state.input.length < MAX_INPUT) state.input += letter;
}

/** Remove the last letter from the input line. */
export function eraseLetter(state) {
  state.input = state.input.slice(0, -1);
}
