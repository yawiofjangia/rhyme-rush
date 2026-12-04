// Boot and the animation loop. A screenshot query (?shot=start|play|end)
// stages a fixed scene once and draws it; otherwise the game runs live:
// a fixed-step simulation, keyboard/mouse input, and a canvas scaled to
// the window.

import { FIELD, STEP } from './config.js';
import { createWorld, step } from './world.js';
import { attachInput } from './input.js';
import { draw } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(location.search);
const seedParam = Number(params.get('seed'));
const seed = Number.isFinite(seedParam) && seedParam > 0 ? Math.floor(seedParam) : (Date.now() % 2147483647) + 1;
const shot = params.get('shot');

const world = createWorld(seed);
window.__world = world; // Live inspection handle (score, screen, chain).
attachInput(world, canvas);

function fitCanvas() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.style.width = `${Math.floor(FIELD.width * scale)}px`;
  canvas.style.height = `${Math.floor(FIELD.height * scale)}px`;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = FIELD.width * dpr;
  canvas.height = FIELD.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function announce() {
  // The line screen readers announce: score, clock and last feedback.
  if (world.screen === 'play') {
    status.textContent = `Score ${world.score}. ${Math.ceil(world.timeLeft)} seconds left. Level ${world.level}. ${world.feedback ? world.feedback.text : ''}`;
  } else if (world.screen === 'over') {
    status.textContent = `Time's up. Final score ${world.score}, ${world.chain.length} rhymes found. Press R to play again.`;
  } else {
    status.textContent = 'Rhyme Rush. Type a word that rhymes with the seed word. Press Enter to start.';
  }
}

if (shot !== null) {
  // A staged screenshot: draw one fixed frame, then stop.
  fitCanvas();
  stageShot(shot, world);
  draw(world, ctx);
  announce();
  window.__shotReady = true;
} else {
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  let last = performance.now();
  let accumulator = 0;
  let announced = '';
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    accumulator += dt;
    while (accumulator >= STEP) {
      step(world, STEP);
      accumulator -= STEP;
    }
    draw(world, ctx);
    announce();
    if (status.textContent !== announced) announced = status.textContent;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
