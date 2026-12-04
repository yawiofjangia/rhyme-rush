// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh world for a fixed amount of game time, steered
// by a simple autopilot (it types real rhymes from the families on the
// table, alternating them to earn weave bonuses), so every frame is what a
// short game really looks like — and the same seed always gives the same
// frame.

import { STEP } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, startRound, step, submitWord, unfound } from './world.js';

const START_SECONDS = 5;
const PLAY_SECONDS = 26;
const END_LIMIT_SECONDS = 90;
const PLAY_RHYMES = 9;
const END_RHYMES = 7;

/** The autopilot's next rhyme: an unfound word from the family it did not just use. */
function nextRhyme(state, lastFamily) {
  const order = lastFamily === 0 ? [1, 0] : [0, 1];
  for (const index of order) {
    const open = unfound(state, index);
    if (open.length > 0) return { word: open[0], family: index };
  }
  return null;
}

/** Play forward, typing `rhymes` valid rhymes, then letting the clock run. */
function playForward(state, rhymes, seconds) {
  let typed = 0;
  let lastFamily = null;
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) {
    if (typed < rhymes) {
      const pick = nextRhyme(state, lastFamily);
      if (pick !== null) {
        submitWord(state, pick.word);
        lastFamily = pick.family;
        typed += 1;
      }
    }
    step(state, STEP);
    if (state.screen === SCREEN_OVER) break;
  }
  return { typed, lastFamily };
}

/**
 * Set `world` to the named scene (start, play or end; any other name is
 * start) and return the screen to draw over it.
 */
export function stageShot(name, world) {
  world.screen = SCREEN_TITLE;
  if (name !== 'play' && name !== 'end') {
    for (let i = 0; i < START_SECONDS / STEP; i += 1) step(world, STEP);
    return { screen: SCREEN_TITLE };
  }
  startRound(world);
  if (name === 'play') {
    const { lastFamily } = playForward(world, PLAY_RHYMES, PLAY_SECONDS);
    // One last rhyme right before the frame, so the feedback line is fresh,
    // and a half-typed next rhyme in the input line, as if mid-thought.
    const pick = nextRhyme(world, lastFamily);
    if (pick !== null) {
      submitWord(world, pick.word);
      const following = nextRhyme(world, pick.family);
      if (following !== null) world.input = following.word.slice(0, 3);
    }
    step(world, 0.1);
    return { screen: world.screen === SCREEN_OVER ? SCREEN_OVER : SCREEN_PLAY };
  }
  playForward(world, END_RHYMES, END_LIMIT_SECONDS);
  return { screen: SCREEN_OVER };
}
