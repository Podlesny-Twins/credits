const clip = document.querySelector('video');
const toggle = document.querySelector('.motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !reducedMotion.matches;
let visible = false;

function syncLabel() {
  toggle.textContent = clip.paused ? toggle.dataset.play : toggle.dataset.pause;
}

function applyPlayback() {
  if (visible && enabled && !document.hidden) {
    clip.play().catch(syncLabel);
  } else {
    clip.pause();
  }
}

toggle.hidden = false;
syncLabel();
clip.addEventListener('play', syncLabel);
clip.addEventListener('pause', syncLabel);
toggle.addEventListener('click', () => {
  enabled = clip.paused;
  applyPlayback();
});
reducedMotion.addEventListener('change', () => {
  enabled = !reducedMotion.matches;
  applyPlayback();
});
document.addEventListener('visibilitychange', applyPlayback);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  applyPlayback();
}, {threshold: 0.1}).observe(clip);
