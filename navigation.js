const menuButton = document.querySelector('.mast button');
const chapters = document.querySelector('#chapters');
const compact = matchMedia('(max-width: 900px)');
function showTopics(open) {
  menuButton.hidden = !compact.matches;
  menuButton.setAttribute('aria-expanded', String(open));
  chapters.hidden = compact.matches && !open;
}
menuButton.addEventListener('click', () => showTopics(chapters.hidden));
chapters.addEventListener('click', () => showTopics(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !chapters.hidden) {
    showTopics(false);
    menuButton.focus();
  }
});
compact.addEventListener('change', () => showTopics(false));
showTopics(false);

function markSection() {
  document.querySelectorAll('.lesson-nav a').forEach(link => {
    if (link.hash === location.hash) {
      link.setAttribute('aria-current', 'location');
      const bar = link.parentElement;
      bar.scrollLeft = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
    }
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', markSection);
markSection();
