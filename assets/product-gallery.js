(() => {
  const gallery = document.querySelector('[data-product-gallery]');
  const track = gallery.querySelector('.product-slides');
  const slides = Array.from(track.querySelectorAll('img'));
  const thumbs = Array.from(gallery.querySelectorAll('[data-product-thumb]'));
  const previous = gallery.querySelector('.product-prev');
  const next = gallery.querySelector('.product-next');
  const count = gallery.querySelector('.product-count');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let scrollFrame;

  function loadImage(image, priority = 'auto') {
    if (!image || !image.dataset.src) return;
    image.fetchPriority = priority;
    image.src = image.dataset.src;
    delete image.dataset.src;
  }

  function preloadAdjacent(index) {
    loadImage(slides[index + 1], 'low');
    loadImage(slides[index - 1], 'low');
  }

  function update(index) {
    current = index;
    count.textContent = `${index + 1} / ${slides.length}`;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    thumbs.forEach((thumb, position) => thumb.setAttribute('aria-current', String(position === index)));
    loadImage(slides[index]);
    if (index > 0 || slides[0].complete) preloadAdjacent(index);
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length) return;
    loadImage(slides[index]);
    const behavior = reducedMotion.matches || Math.abs(index - current) > 1 ? 'instant' : 'smooth';
    track.scrollTo({left: track.clientWidth * index, behavior});
  }

  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => goTo(index)));
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const destination = {ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1};
    goTo(destination[event.key]);
  });
  track.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = undefined;
      const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
      if (index !== current) update(index);
    });
  }, {passive: true});
  const detailImages = document.querySelectorAll('.product-detail-art img[data-src]');
  function prepareRemainingImages() {
    preloadAdjacent(current);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          loadImage(entry.target, 'low');
          observer.unobserve(entry.target);
        }
      }, {rootMargin: '400px 0px'});
      detailImages.forEach(image => observer.observe(image));
    } else {
      detailImages.forEach(image => { image.loading = 'lazy'; loadImage(image); });
    }
  }
  if (slides[0].complete) prepareRemainingImages();
  else {
    slides[0].addEventListener('load', prepareRemainingImages, {once: true});
    slides[0].addEventListener('error', prepareRemainingImages, {once: true});
  }
})();
