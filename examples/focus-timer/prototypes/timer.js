const focusDuration = 10_000;
const breakDuration = 5_000;
const automaticBreak = document.body.dataset.breakStart === 'automatic';

const statusText = document.querySelector('#status');
const timeDisplay = document.querySelector('#time');
const primary = document.querySelector('#primary');
const nextFocus = document.querySelector('#next-focus');
const reset = document.querySelector('#reset');

const labels = {
  ready: ['Ready to focus', 'Start focus'],
  'focus-running': ['Focus in progress', 'Pause'],
  'focus-paused': ['Focus paused', 'Resume'],
  'focus-complete': ['Focus complete', 'Start break'],
  'break-running': [automaticBreak ? 'Focus complete · Break in progress' : 'Break in progress', 'Pause'],
  'break-paused': ['Break paused', 'Resume'],
  'break-complete': ['Break complete', 'Start another focus session'],
};

let state = 'ready';
let remaining = focusDuration;
let deadline = 0;

function render() {
  const [message, action] = labels[state];
  const seconds = Math.ceil(remaining / 1000);
  const display = `00:${String(seconds).padStart(2, '0')}`;

  if (statusText.textContent !== message) statusText.textContent = message;
  if (primary.textContent !== action) primary.textContent = action;
  if (timeDisplay.textContent !== display) timeDisplay.textContent = display;
  nextFocus.hidden = state !== 'focus-complete';
  reset.disabled = state === 'ready';
}

function updateTimer(now = Date.now()) {
  if (state === 'focus-running' && now >= deadline) {
    if (automaticBreak) {
      state = 'break-running';
      deadline += breakDuration;
    } else {
      state = 'focus-complete';
      remaining = 0;
    }
  }

  if (state === 'break-running' && now >= deadline) {
    state = 'break-complete';
    remaining = 0;
  }

  if (state.endsWith('-running')) remaining = deadline - now;
  render();
}

function startFocus(now = Date.now()) {
  state = 'focus-running';
  deadline = now + focusDuration;
  updateTimer(now);
}

primary.addEventListener('click', () => {
  const now = Date.now();
  const previousState = state;
  updateTimer(now);

  // If the timer expired before the click was handled, show the new action first.
  if (state !== previousState) return;

  if (state.endsWith('-running')) {
    state = state.replace('-running', '-paused');
  } else if (state.endsWith('-paused')) {
    state = state.replace('-paused', '-running');
    deadline = now + remaining;
  } else if (state === 'focus-complete') {
    state = 'break-running';
    deadline = now + breakDuration;
  } else {
    startFocus(now);
    return;
  }

  updateTimer(now);
});

nextFocus.addEventListener('click', () => {
  startFocus();
  primary.focus();
});
reset.addEventListener('click', () => {
  state = 'ready';
  remaining = focusDuration;
  render();
  primary.focus();
});

render();
setInterval(updateTimer, 100);
document.addEventListener('visibilitychange', () => updateTimer());
