const $ = id => document.getElementById(id), stage = document.querySelector('.stage'), buttons = [...document.querySelectorAll('.roster button')];
let at = 0;
function pick(i) {
  at = i; const h = HEROES[i];
  buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  stage.style.setProperty('--c', h.color);
  $('face').src = `art/heroes/${h.id}.webp`; $('face').alt = h.name;
  $('hName').textContent = h.name; $('hTitle').textContent = h.title; $('hLine').textContent = h.line; $('hJob').textContent = h.job; $('hHard').textContent = h.difficulty;
  $('hSkills').replaceChildren(...h.skills.map(s => Object.assign(document.createElement('li'), { textContent: s })));
  $('alive').hidden = !h.alive; if (h.alive) $('alive').src = `art/alive/${h.id}.webp`;
}
buttons.forEach((b, i) => { b.onclick = () => pick(i); });
document.querySelector('.roster').addEventListener('keydown', e => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return;
  e.preventDefault(); pick((at + step + HEROES.length) % HEROES.length); buttons[at].focus();
});
// The heroes at the top lean a little with the mouse, the near ones more.
if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  const pack = [...document.querySelectorAll('.pack img')];
  document.querySelector('.open').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5; for (const p of pack) p.style.translate = `${x * -9 * p.dataset.z}px 0`; });
}

// The page links to an installer already. If GitHub knows a newer one, the buttons take that.
fetch('https://api.github.com/repos/adamareberg/blood-arena-download/releases/latest', { cache: 'no-cache' }).then(async res => {
  const file = res.ok && (await res.json()).assets.find(a => /^Blood-Arena-Setup-[\d.]+\.exe$/.test(a.name));
  if (!file) return;
  const v = /-(\d+\.\d+\.\d+)\.exe$/.exec(file.name)[1];
  for (const b of document.querySelectorAll('.get')) {
    b.href = file.browser_download_url;
    const small = b.querySelector('small'); if (small) small.textContent = `Version ${v}, ${(file.size / 1e9).toFixed(1)} GB, Windows 10 and 11`;
  }
}).catch(() => {});
