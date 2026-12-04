// Keyboard and mouse input: typing, submitting, hints, restarts, buttons.
// This file only translates events into world calls; it draws nothing.

import { FIELD } from './config.js';
import {
  SCREEN_OVER,
  SCREEN_PLAY,
  SCREEN_TITLE,
  eraseLetter,
  hint,
  startRound,
  submitWord,
  typeLetter,
} from './world.js';
import { AGAIN_BUTTON, HINT_BUTTON, START_BUTTON } from './render.js';

function inside(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

/** Wire the window's keyboard and the canvas's mouse to `state`. */
export function attachInput(state, canvas) {
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (state.screen === SCREEN_TITLE) {
      if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        startRound(state);
      }
      return;
    }
    if (state.screen === SCREEN_OVER) {
      if (key === 'Enter' || key === ' ' || key === 'r' || key === 'R') {
        event.preventDefault();
        startRound(state);
      }
      return;
    }
    if (state.screen !== SCREEN_PLAY) return;
    if (key === 'Enter') {
      event.preventDefault();
      if (state.input.length > 0) {
        submitWord(state, state.input);
        state.input = '';
      }
    } else if (key === 'Backspace') {
      event.preventDefault();
      eraseLetter(state);
    } else if (key === 'h' || key === 'H') {
      hint(state);
    } else if (key === 'r' || key === 'R') {
      startRound(state);
    } else if (key === 'Escape') {
      state.screen = SCREEN_TITLE;
    } else if (/^[a-zA-Z]$/.test(key)) {
      typeLetter(state, key.toUpperCase());
    }
  });

  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * FIELD.width;
    const y = ((event.clientY - rect.top) / rect.height) * FIELD.height;
    if (state.screen === SCREEN_TITLE && inside(START_BUTTON, x, y)) {
      startRound(state);
    } else if (state.screen === SCREEN_PLAY && inside(HINT_BUTTON, x, y)) {
      hint(state);
    } else if (state.screen === SCREEN_OVER && inside(AGAIN_BUTTON, x, y)) {
      startRound(state);
    }
  });
}
