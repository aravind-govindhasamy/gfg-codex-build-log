// Hash links work from disk and from any hosting subdirectory.
(() => {
  const groups = globalThis.ghostGuide;
  const pages = groups.flatMap(group => group.pages);
  const get = id => document.getElementById(id);
  const tour = get('tour');
  const title = document.title;
  const go = page => { location.hash = 'screen-' + page.id; };
  let currentGroup;
  let active;
  for (const group of groups) {
    const button = document.createElement('button');
    button.textContent = group.name;
    button.onclick = () => go(group.pages[0]);
    get('groups').append(button);
  }
  function render() {
    const hash = location.hash;
    const page = hash === '#screens' ? pages[0] : pages.find(p => '#screen-' + p.id === hash);
    const entering = tour.hidden;
    tour.hidden = !page;
    get('exercise').hidden = !!page;
    get('screensLink').setAttribute('aria-current',page ? 'page' : 'false');
    document.querySelector('nav').hidden = !!page;
    if (!page) {
      document.title = title;
      if (hash === '#demo' || hash === '#film') get(hash.slice(1)).scrollIntoView();
      else if (!entering) window.scrollTo(0,0);
      return;
    }
    document.querySelector('.film-story video').pause();
    active = pages.indexOf(page);
    const group = groups.find(g => g.pages.includes(page));
    document.title = page.title + ' · Ghost Companion screen guide';
    get('build').textContent = group.build;
    get('render').src = page.image;
    get('render').alt = page.title + ' on the BOX-3';
    get('screenName').textContent = page.title;
    get('path').textContent = page.path;
    get('copy').textContent = page.body;
    get('count').textContent = String(active + 1).padStart(2,'0') + ' / ' + pages.length;
    if (group !== currentGroup) {
      currentGroup = group;
      Array.from(get('groups').children).forEach((button,i) =>
        button.setAttribute('aria-pressed', group === groups[i]));
      get('thumbnails').replaceChildren(...group.pages.map(p => {
        const link = document.createElement('a');
        link.href = '#screen-' + p.id;
        const img = new Image(112,84);
        img.alt = '';
        img.src = p.image;
        link.append(img,p.title);
        return link;
      }));
    }
    Array.from(get('thumbnails').children).forEach((link,i) =>
      link.setAttribute('aria-current',group.pages[i] === page ? 'page' : 'false'));
    if (entering) window.scrollTo(0,0);
  }
  const step = amount => go(pages[(active + amount + pages.length) % pages.length]);
  get('prevScreen').onclick = () => step(-1);
  get('nextScreen').onclick = () => step(1);
  get('thumbnails').addEventListener('click', event => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey)
      document.querySelector('.feature').scrollIntoView({block:'start'});
  });
  window.addEventListener('keydown', event => {
    if (tour.hidden || document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  });
  window.addEventListener('hashchange',render);
  render();
})();
