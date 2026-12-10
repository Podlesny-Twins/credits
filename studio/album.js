const strip = document.querySelector('.frames');
const frames = [...strip.children];
const thumbs = [...document.querySelectorAll('.thumbs a')];
const caption = document.querySelector('.caption');
const count = document.querySelector('.count');
const format = n => String(n).padStart(2, '0');

function select(index) {
  strip.scrollTo({left: frames[index].offsetLeft - frames[0].offsetLeft});
}

function showCaption() {
  const index = Math.min(frames.length - 1, Math.max(0, Math.round(strip.scrollLeft / strip.clientWidth)));
  for (const [i, thumb] of thumbs.entries()) {
    if (i === index) thumb.setAttribute('aria-current', 'true');
    else thumb.removeAttribute('aria-current');
  }
  caption.textContent = thumbs[index].dataset.caption;
  count.textContent = format(index + 1) + ' / ' + format(frames.length);
}

thumbs.forEach((thumb, i) => thumb.addEventListener('click', event => {
  event.preventDefault();
  select(i);
}));
strip.addEventListener('scroll', showCaption, {passive: true});
strip.addEventListener('keydown', event => {
  const delta = {ArrowLeft: -1, ArrowRight: 1}[event.key];
  if (!delta) return;
  event.preventDefault();
  const index = Math.round(strip.scrollLeft / strip.clientWidth);
  select(Math.max(0, Math.min(frames.length - 1, index + delta)));
});
