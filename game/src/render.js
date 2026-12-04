// Everything the player sees, drawn on one canvas in a fixed 1280x720
// logical field. Three screens: the title (the how-to lives here, so the
// cover screenshot teaches the game), the round in progress, and the end
// of a round. No images, no web fonts — flat colour and big type only,
// so the game renders identically offline.

import { FIELD, FONT, PALETTE, START_TIME } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, unfound } from './world.js';

/** Clickable rects, in logical coordinates; input.js reads these. */
export const START_BUTTON = { x: 440, y: 556, w: 400, h: 72 };
export const HINT_BUTTON = { x: 966, y: 348, w: 150, h: 56 };
export const AGAIN_BUTTON = { x: 440, y: 556, w: 400, h: 72 };

const FAMILY_COLORS = [PALETTE.familyA, PALETTE.familyB];

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function text(ctx, str, x, y, size, color, weight = 700, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function panel(ctx, x, y, w, h, fill = PALETTE.panel, edge = PALETTE.panelEdge) {
  rr(ctx, x, y, w, h, 18);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = edge;
  ctx.stroke();
}

/** Draw `state` onto `ctx` (already scaled to the logical field). */
export function draw(state, ctx) {
  ctx.save();
  if (state.elapsed < state.shakeUntil) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8);
  }
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(-20, -20, FIELD.width + 40, FIELD.height + 40);
  // Giant faint letters behind everything, the game's wallpaper.
  ctx.fillStyle = 'rgba(255, 176, 32, 0.05)';
  ctx.font = `900 340px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Aa', 880, 620);
  ctx.fillStyle = 'rgba(55, 224, 160, 0.05)';
  ctx.fillText('Zz', 60, 130);
  if (state.screen === SCREEN_TITLE) drawTitle(state, ctx);
  else if (state.screen === SCREEN_PLAY) drawPlay(state, ctx);
  else drawOver(state, ctx);
  ctx.restore();
}

function drawTitle(state, ctx) {
  // Two-tone title: measure and paint each word side by side.
  ctx.font = `900 96px ${FONT}`;
  const w1 = ctx.measureText('RHYME ').width;
  const w2 = ctx.measureText('RUSH').width;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.familyA;
  ctx.fillText('RHYME', 640 - (w1 + w2) / 2, 104);
  ctx.fillStyle = PALETTE.familyB;
  ctx.fillText('RUSH', 640 - (w1 + w2) / 2 + w1, 104);
  ctx.textAlign = 'center';
  text(ctx, 'Two rhyme families. One racing clock. How many can you chain?', 640, 178, 26, PALETTE.ink, 600);

  panel(ctx, 240, 216, 800, 268);
  text(ctx, 'HOW TO PLAY', 640, 248, 22, PALETTE.muted, 800);
  const steps = [
    ['1', 'TYPE a word that rhymes with the seed word —', 'MOON → NOON, SOON, SPOON'],
    ['2', 'ALTERNATE the two families — every switch', 'DOUBLES your points (WEAVE ×2)'],
    ['3', 'BEAT the clock — each rhyme adds 2 seconds.', 'Find the ★ golden word in a family for 5×'],
  ];
  steps.forEach(([num, line1, line2], i) => {
    const y = 296 + i * 62;
    ctx.fillStyle = i === 1 ? PALETTE.familyB : PALETTE.familyA;
    ctx.beginPath();
    ctx.arc(292, y, 20, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, num, 292, y + 1, 22, '#241a05', 900);
    text(ctx, line1, 326, y - 13, 22, PALETTE.ink, 600, 'left');
    text(ctx, line2, 326, y + 13, 22, i === 1 ? PALETTE.familyB : PALETTE.familyA, 800, 'left');
  });

  text(ctx, 'ENTER submit  ·  H hint (−10 pts)  ·  R restart  ·  keyboard to type, mouse to click', 640, 514, 20, PALETTE.muted, 600);
  rr(ctx, START_BUTTON.x, START_BUTTON.y, START_BUTTON.w, START_BUTTON.h, 16);
  ctx.fillStyle = PALETTE.button;
  ctx.fill();
  text(ctx, '▶  START — press ENTER', 640, START_BUTTON.y + 37, 26, PALETTE.buttonInk, 900);
  if (state.best > 0) text(ctx, `Best score: ${state.best}`, 640, 664, 20, PALETTE.muted, 600);
}

function drawPlay(state, ctx) {
  // Top bar: title, score, level, best.
  text(ctx, 'RHYME RUSH', 40, 34, 24, PALETTE.muted, 900, 'left');
  text(ctx, `SCORE  ${state.score}`, 640, 34, 30, PALETTE.ink, 900);
  text(ctx, `LEVEL ${state.level}`, 1000, 34, 22, PALETTE.familyA, 800, 'left');
  text(ctx, `BEST ${state.best}`, 1240, 34, 22, PALETTE.muted, 800, 'right');

  // Timer bar.
  const frac = Math.max(0, state.timeLeft / START_TIME);
  rr(ctx, 40, 62, 1200, 22, 11);
  ctx.fillStyle = PALETTE.chip;
  ctx.fill();
  const timerColor = frac > 0.5 ? PALETTE.timerFull : frac > 0.25 ? PALETTE.timerMid : PALETTE.timerLow;
  if (frac > 0.005) {
    rr(ctx, 40, 62, 1200 * frac, 22, 11);
    ctx.fillStyle = timerColor;
    ctx.fill();
  }
  text(ctx, `${Math.ceil(state.timeLeft)}s`, 1240, 96, 20, timerColor, 800, 'right');

  // The two family cards.
  state.families.forEach((family, index) => {
    const x = index === 0 ? 40 : 660;
    const color = FAMILY_COLORS[index];
    panel(ctx, x, 116, 580, 188, PALETTE.panel, color);
    text(ctx, `RHYMES WITH  ${family.tag}`, x + 290, 146, 20, color, 800);
    text(ctx, family.seed, x + 290, 208, 84, PALETTE.ink, 900);
    const total = family.words.length;
    const found = state.foundByFamily[index];
    text(ctx, `found ${found} of ${total}`, x + 290, 260, 20, PALETTE.muted, 600);
    const goldenFound = state.found.has(family.golden);
    text(
      ctx,
      goldenFound ? '★ GOLDEN WORD FOUND!' : '★ a golden word hides in this family',
      x + 290,
      288,
      18,
      PALETTE.gold,
      800,
    );
  });

  // Input line + hint button.
  panel(ctx, 300, 348, 640, 56, '#0f0b1d', PALETTE.panelEdge);
  const shown = state.input.length > 0 ? state.input : 'type a rhyme…';
  const caret = state.screen === SCREEN_PLAY && Math.floor(state.elapsed * 2) % 2 === 0;
  text(ctx, `> ${shown}${caret && state.input.length > 0 ? '▌' : ''}`, 320, 377, 30, state.input.length > 0 ? PALETTE.ink : PALETTE.muted, 700, 'left');
  rr(ctx, HINT_BUTTON.x, HINT_BUTTON.y, HINT_BUTTON.w, HINT_BUTTON.h, 12);
  ctx.fillStyle = PALETTE.chip;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.chipEdge;
  ctx.stroke();
  text(ctx, '💡 HINT −10', HINT_BUTTON.x + 75, HINT_BUTTON.y + 29, 19, PALETTE.ink, 800);

  // Feedback on the last guess.
  if (state.feedback !== null) {
    const color =
      state.feedback.kind === 'good'
        ? PALETTE.good
        : state.feedback.kind === 'gold'
          ? PALETTE.gold
          : state.feedback.kind === 'bad'
            ? PALETTE.bad
            : PALETTE.muted;
    text(ctx, state.feedback.text, 640, 438, 28, color, 800);
  }

  // Chain so far.
  text(ctx, `CHAIN  ${state.chain.length} words  ·  STREAK ×${state.streak}`, 640, 480, 20, PALETTE.muted, 700);
  drawChain(state, ctx);

  // Level-up banner.
  if (state.banner !== null) {
    panel(ctx, 340, 216, 600, 64, 'rgba(23, 18, 38, 0.95)', PALETTE.gold);
    text(ctx, state.banner.text, 640, 249, 26, PALETTE.gold, 900);
  }
}

function drawChain(state, ctx) {
  const recent = state.chain.slice(-14);
  let x = 40;
  let y = 512;
  ctx.font = `800 20px ${FONT}`;
  for (const entry of recent) {
    const w = ctx.measureText(entry.word).width + 30;
    if (x + w > 1240) {
      x = 40;
      y += 52;
      if (y > 620) break;
    }
    const color = FAMILY_COLORS[entry.family];
    rr(ctx, x, y, w, 40, 20);
    ctx.fillStyle = entry.golden ? PALETTE.gold : PALETTE.chip;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = entry.golden ? PALETTE.gold : color;
    ctx.stroke();
    ctx.fillStyle = entry.golden ? '#241a05' : color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(entry.golden ? `★ ${entry.word}` : entry.word, x + w / 2, y + 21);
    x += w + 10;
  }
  if (state.chain.length === 0) {
    text(ctx, 'Your rhymes will chain up here — first one rhymes with either seed word.', 640, 532, 20, PALETTE.muted, 600);
  }
}

function drawOver(state, ctx) {
  text(ctx, "TIME'S UP!", 640, 104, 84, PALETTE.ink, 900);
  if (state.newBest) text(ctx, '★ NEW BEST SCORE! ★', 640, 168, 28, PALETTE.gold, 900);
  text(ctx, `${state.score}`, 640, 268, 120, PALETTE.familyA, 900);
  text(ctx, 'POINTS', 640, 330, 20, PALETTE.muted, 800);

  const stats = [
    ['WORDS', String(state.chain.length)],
    ['BEST STREAK', `×${state.bestStreak}`],
    ['LEVEL', String(state.level)],
    ['★ GOLDEN', String(state.goldenFound)],
  ];
  stats.forEach(([label, value], i) => {
    const x = 240 + i * 205;
    panel(ctx, x, 368, 185, 96);
    text(ctx, label, x + 92, 396, 18, PALETTE.muted, 800);
    text(ctx, value, x + 92, 432, 34, PALETTE.ink, 900);
  });

  if (state.missed.length > 0) {
    text(ctx, `You missed: ${state.missed.slice(0, 10).join(' · ')}`, 640, 500, 20, PALETTE.muted, 600);
  }
  rr(ctx, AGAIN_BUTTON.x, AGAIN_BUTTON.y, AGAIN_BUTTON.w, AGAIN_BUTTON.h, 16);
  ctx.fillStyle = PALETTE.button;
  ctx.fill();
  text(ctx, '↻  PLAY AGAIN — press R', 640, AGAIN_BUTTON.y + 37, 26, PALETTE.buttonInk, 900);
  text(ctx, `Best score: ${state.best}`, 640, 664, 20, PALETTE.muted, 600);
}
