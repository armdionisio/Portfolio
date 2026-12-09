{
  const root = document.documentElement;
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
    const t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const fromHash = location.hash === '#en' ? 'en' : location.hash === '#fr' ? 'fr' : null;
  setLang(fromHash || saved || 'fr');
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

  const menu = document.querySelector('.menu'), nav = document.querySelector('.nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Image');
  const lbImg = document.createElement('img');
  lb.appendChild(lbImg);
  document.body.appendChild(lb);
  const close = () => lb.classList.remove('on');
  lb.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.querySelectorAll('figure.fig-card img').forEach(img => img.addEventListener('click', () => {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lb.classList.add('on');
  }));

  document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    document.querySelectorAll('[data-comps]').forEach(el => {
      el.hidden = !(f === 'all' || el.dataset.comps.split(' ').includes(f));
    });
  }));
}
