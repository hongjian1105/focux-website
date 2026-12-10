(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function placeLens(lens, item, rail) {
    const frame = rail.getBoundingClientRect();
    const bounds = item?.getBoundingClientRect();
    if (!bounds?.width || !bounds.height) return;
    lens.style.setProperty('--lens-x', `${bounds.left - frame.left - rail.clientLeft}px`);
    lens.style.setProperty('--lens-y', `${bounds.top - frame.top - rail.clientTop}px`);
    lens.style.setProperty('--lens-width', `${bounds.width}px`);
    lens.style.setProperty('--lens-height', `${bounds.height}px`);
    if (!lens.classList.contains('is-positioned')) {
      lens.classList.add('is-positioned');
      requestAnimationFrame(() => lens.classList.add('is-moving'));
    }
  }

  function reflectPointer(surface, glass = surface) {
    let frame = 0;
    let position;
    surface.addEventListener('pointermove', event => {
      if (reduceMotion.matches || event.pointerType !== 'mouse') return;
      position = [event.clientX, event.clientY];
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = glass.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const percentage = (value, start, size) => `${Math.max(0, Math.min(100, 100 * (value - start) / size))}%`;
        glass.style.setProperty('--light-x', percentage(position[0], bounds.x, bounds.width));
        glass.style.setProperty('--light-y', percentage(position[1], bounds.y, bounds.height));
      });
    }, {passive: true});
    surface.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      glass.style.removeProperty('--light-x');
      glass.style.removeProperty('--light-y');
    });
  }

  const header = document.querySelector('.lg-header');
  if (header) {
    const nav = header.querySelector('#main-nav');
    const lens = document.createElement('span');
    lens.className = 'lg-nav-lens';
    lens.setAttribute('aria-hidden', 'true');
    nav.prepend(lens);

    const links = Array.from(nav.querySelectorAll('a'));
    const currentLink = () => links.find(link => location.hash && link.hash === location.hash && link.getClientRects().length)
      || nav.querySelector('a[aria-current="page"]');
    const restore = () => placeLens(lens, currentLink(), nav);
    nav.addEventListener('pointerover', event => {
      const link = event.target.closest('a');
      if (link && event.pointerType !== 'touch') placeLens(lens, link, nav);
    });
    nav.addEventListener('pointerleave', restore);
    nav.addEventListener('focusin', event => placeLens(lens, event.target.closest('a'), nav));
    nav.addEventListener('focusout', event => { if (!nav.contains(event.relatedTarget)) restore(); });
    window.addEventListener('hashchange', restore);
    new ResizeObserver(restore).observe(nav);
    reflectPointer(nav, lens);

    const syncScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', syncScroll, {passive: true});
    syncScroll();
    restore();
  }

  const gallery = document.querySelector('.lg-gallery-page .product-gallery');
  if (gallery) {
    const rail = gallery.querySelector('.product-thumbs');
    const lens = document.createElement('span');
    lens.className = 'lg-thumb-lens';
    lens.setAttribute('aria-hidden', 'true');
    rail.append(lens);

    const positionSelection = () => placeLens(lens, rail.querySelector('.product-thumb[aria-current="true"]'), rail);
    new MutationObserver(positionSelection).observe(rail, {subtree: true, attributes: true, attributeFilter: ['aria-current']});
    new ResizeObserver(positionSelection).observe(rail);
    positionSelection();
    gallery.querySelectorAll('.product-gallery-arrow').forEach(button => reflectPointer(button));

    const count = gallery.querySelector('.product-count');
    let pulse;
    new MutationObserver(() => {
      if (reduceMotion.matches) return;
      pulse?.cancel();
      pulse = count.animate([{scale: '.94'}, {scale: '1.08', offset: .46}, {scale: '1'}], {
        duration: 280,
        easing: 'ease-out',
      });
    }).observe(count, {childList: true});
  }
})();
