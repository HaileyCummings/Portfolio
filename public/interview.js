(() => {
  const cats = window.VIDEO_CATEGORIES || [];
  const videos = window.VIDEOS || [];
  const bar = document.getElementById('video-cats');
  const out = document.getElementById('videos');
  if (!bar || !out || !cats.length) return;

  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter(Boolean));
    return n;
  };

  function player(v) {
    const box = el('div', { className: 'player' });
    const load = () => {
      let media;
      if (v.embed) {
        media = el('iframe', { src: v.embed, title: v.title, allow: 'fullscreen; picture-in-picture' });
      } else {
        media = el('video', { controls: true, autoplay: true, playsInline: true, src: v.src });
        if (v.captions) media.append(el('track', { kind: 'captions', src: v.captions, srclang: 'en', label: 'English', default: true }));
      }
      box.replaceChildren(media);
      media.focus();
    };
    const button = el('button', { type: 'button' },
      v.thumbnail && el('img', { src: v.thumbnail, alt: '', loading: 'lazy', decoding: 'async' }),
      el('span', { textContent: 'Play: ' + v.title }));
    button.addEventListener('click', load);
    box.append(button);
    return box;
  }

  function card(v) {
    const links = [...(v.links || []), ...(v.transcript ? [{ label: 'Transcript', url: v.transcript }] : [])];
    const p = links.length && el('p');
    if (p) links.forEach((l, i) => p.append(i ? ' · ' : '', el('a', { href: l.url, textContent: l.label, rel: 'noopener' })));
    return el('article', { className: 'video' },
      (v.src || v.embed) ? player(v) : null,
      el('h4', { textContent: v.title }),
      el('p', { className: 'meta', textContent: [v.duration, ...(v.skills || [])].filter(Boolean).join(' · ') }),
      el('p', { textContent: v.description || '' }),
      p || null);
  }

  function show(cat) {
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === cat.id)));
    const mine = videos.filter((v) => v.category === cat.id);
    out.replaceChildren(
      el('div', { className: 'cat-head' }, el('h3', { textContent: cat.title }), el('p', { textContent: cat.about })),
      mine.length
        ? el('div', { className: 'video-grid' }, ...mine.map(card))
        : el('p', { className: 'empty', textContent: 'Not recorded yet. In the meantime, the written answers are below.' }));
  }

  cats.forEach((cat) => {
    const b = el('button', { type: 'button', textContent: cat.title });
    b.dataset.id = cat.id;
    b.addEventListener('click', () => show(cat));
    bar.append(b);
  });
  const first = cats.find((c) => videos.some((v) => v.category === c.id)) || cats[0];
  show(first);

  const hero = document.getElementById('hero-interview');
  if (hero && videos.length) hero.hidden = false;
})();
