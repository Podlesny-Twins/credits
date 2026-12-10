const viewer = document.querySelector('.viewer');
const links = [...document.querySelectorAll('.enlarge')];
const stage = viewer.querySelector('.viewer-stage');
const statusLine = viewer.querySelector('.viewer-status');
let selected = 0;
let origin = null;

function display(index) {
  selected = (index + links.length) % links.length;
  const link = links[selected];
  const photo = new Image();
  photo.alt = link.querySelector('img').alt;
  photo.src = link.dataset.portrait && matchMedia('(max-width:640px)').matches
    ? link.dataset.portrait : link.href;
  stage.replaceChildren(photo);
  statusLine.textContent = (selected + 1) + ' / ' + links.length + ' · ' + photo.alt;
}

links.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    origin = link;
    display(index);
    viewer.showModal();
  });
});
viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());
viewer.querySelector('.back').addEventListener('click', () => display(selected - 1));
viewer.querySelector('.forward').addEventListener('click', () => display(selected + 1));
viewer.addEventListener('close', () => origin?.focus({preventScroll: true}));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    display(selected + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

let start;
stage.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
stage.addEventListener('touchcancel', () => {start = null});
stage.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy)) display(selected + (dx < 0 ? 1 : -1));
  start = null;
}, {passive: true});
