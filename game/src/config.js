// RHYME RUSH — every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second. */
export const STEP = 1 / 60;

/** Seconds on the clock when a round starts. */
export const START_TIME = 60;
/** The clock never grows past this many seconds. */
export const TIME_CAP = 60;
/** Seconds a valid rhyme adds to the clock. */
export const TIME_PER_RHYME = 2;
/** Seconds a wrong guess costs. */
export const TIME_PER_MISS = 1;
/** Seconds a level-up adds to the clock. */
export const TIME_PER_LEVEL = 5;
/** Valid rhymes before the two families change and the level rises. */
export const RHYMES_PER_LEVEL = 8;

/** Base points for one valid rhyme. */
export const POINTS_BASE = 10;
/** Multiplier when a rhyme switches to the other family ("weave"). */
export const WEAVE_MULTIPLIER = 2;
/** Multiplier for a golden word (stacks with the weave multiplier). */
export const GOLDEN_MULTIPLIER = 5;
/** Points a hint costs. */
export const HINT_COST = 10;
/** Longest word the input line accepts. */
export const MAX_INPUT = 12;

/** How long on-screen feedback stays up, in seconds. */
export const FEEDBACK_SECONDS = 2.2;
/** How long the level-up banner shows, in seconds. */
export const LEVEL_BANNER_SECONDS = 1.6;

export const PALETTE = {
  backdrop: '#171226',
  backdropEdge: '#100c1c',
  panel: '#221b38',
  panelEdge: '#3a2f5e',
  ink: '#f7f3ea',
  muted: '#a89ec4',
  familyA: '#ffb020',
  familyB: '#37e0a0',
  good: '#4ade80',
  bad: '#ff5a5a',
  gold: '#ffd94d',
  timerFull: '#4ade80',
  timerMid: '#ffb020',
  timerLow: '#ff5a5a',
  chip: '#2e2450',
  chipEdge: '#4a3d78',
  button: '#ffb020',
  buttonInk: '#241a05',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'rhyme-rush.best';
