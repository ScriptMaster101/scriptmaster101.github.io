'use strict';

document.documentElement.classList.add('js');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
menu.hidden = false;
function menuState(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => menuState(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menuState(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    menuState(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) menuState(false);
});
const modal = document.querySelector('#pro-info');
document.querySelector('#upgrade').addEventListener('click', () => modal.showModal());
modal.addEventListener('click', e => {
  if (e.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom) modal.close();
});

// The preview is self-contained. It never reads or changes installed extensions.
const player = document.querySelector('#player');
const control = document.querySelector('#switch');
const notice = document.querySelector('#notice');
const ad = player.querySelector('.ad');
let active = true;
let countdown;
function playBreak() {
  clearInterval(countdown);
  control.setAttribute('aria-checked', String(active));
  document.querySelector('#toggle-label').textContent = active ? 'on' : 'off';
  player.classList.toggle('show-ad', !active);
  player.classList.remove('playing');
  void player.offsetWidth;
  player.classList.add('playing');
  ad.hidden = active;
  if (active) {
    notice.textContent = 'Ad break skipped';
    return;
  }
  let seconds = 5;
  notice.textContent = 'Ad · 5s';
  countdown = setInterval(() => {
    seconds -= 1;
    if (seconds > 0) {
      notice.textContent = 'Ad · ' + seconds + 's';
    } else {
      clearInterval(countdown);
      ad.hidden = true;
      notice.textContent = 'Ad finished';
    }
  }, 1000);
}
control.addEventListener('click', () => { active = !active; playBreak(); });
document.querySelector('#replay').addEventListener('click', playBreak);
document.querySelector('#try').addEventListener('click', () => {
  active = true;
  playBreak();
});
