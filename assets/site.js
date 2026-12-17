'use strict';

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const section = document.getElementById(link.hash.slice(1));
    if (section?.hasAttribute('tabindex')) {
      requestAnimationFrame(() => section.focus({ preventScroll: true }));
    }
  });
});

const lightbox = document.querySelector('#lightbox');
const shots = Array.from(document.querySelectorAll('[data-gallery] a[href][data-caption]'));
if (lightbox && shots.length && typeof lightbox.showModal === 'function') {
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  const previous = lightbox.querySelector('[data-prev]');
  const next = lightbox.querySelector('[data-next]');
  const close = lightbox.querySelector('[data-close]');
  let current = 0;
  let trigger;
  const show = (position) => {
    current = (position + shots.length) % shots.length;
    const shot = shots[current];
    image.src = shot.href;
    image.alt = shot.querySelector('img')?.alt ?? '';
    caption.textContent = shot.dataset.caption;
  };
  previous.disabled = next.disabled = shots.length < 2;
  shots.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      show(index);
      lightbox.showModal();
      close.focus();
    });
  });
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  close.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => {
    image.removeAttribute('src');
    trigger?.focus();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

document.querySelectorAll('[data-slideshow]').forEach((slideshow) => {
  const stage = slideshow.querySelector('[data-stage]');
  const slides = Array.from(slideshow.querySelectorAll('.hero-slide'));
  const dots = Array.from(slideshow.querySelectorAll('[data-slide-index]'));
  const controls = slideshow.querySelector('.slide-controls');
  const caption = slideshow.querySelector('[data-caption]');
  const toggle = slideshow.querySelector('[data-toggle]');
  const dialog = slideshow.querySelector('dialog');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let userPaused = reducedMotion.matches;
  let hover = false;
  let touch;
  let ignoreClickUntil = 0;

  if (!slides.length) return;
  const updateDialog = () => {
    const slide = slides[current];
    const image = dialog.querySelector('img');
    image.src = slide.href;
    image.alt = slide.querySelector('img').alt;
    dialog.querySelector('figcaption').textContent = image.alt;
  };
  const schedule = () => {
    clearTimeout(timer);
    if (slides.length < 2 || userPaused || hover || document.hidden ||
        dialog.open || slideshow.contains(document.activeElement)) return;
    timer = setTimeout(() => show(current + 1), 5000);
  };
  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, n) => {
      const active = n === current;
      slide.classList.toggle('is-active', active);
      slide.toggleAttribute('inert', !active);
      slide.tabIndex = active ? 0 : -1;
      if (active) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
      if (active) dots[n]?.setAttribute('aria-current', 'true');
      else dots[n]?.removeAttribute('aria-current');
    });
    caption.textContent = slides[current].querySelector('img').alt;
    if (dialog.open) updateDialog();
    schedule();
  };
  const setPaused = (paused) => {
    userPaused = paused;
    toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
    schedule();
  };
  controls.hidden = slides.length < 2;
  setPaused(userPaused);
  show(0);
  slideshow.addEventListener('mouseenter', () => { hover = true; schedule(); });
  slideshow.addEventListener('mouseleave', () => { hover = false; schedule(); });
  slideshow.addEventListener('focusin', schedule);
  slideshow.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', (event) => setPaused(event.matches));
  toggle.addEventListener('click', () => {
    setPaused(!userPaused);
    if (!userPaused && document.activeElement === toggle && !toggle.matches(':focus-visible')) toggle.blur();
  });
  slideshow.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  dots.forEach((dot, n) => dot.addEventListener('click', () => show(n)));

  const swipe = (surface) => {
    surface.addEventListener('touchstart', (event) => {
      touch = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : undefined;
      clearTimeout(timer);
    }, { passive: true });
    surface.addEventListener('touchend', (event) => {
      if (touch && event.changedTouches.length === 1) {
        const end = event.changedTouches[0];
        const x = end.clientX - touch[0];
        const y = end.clientY - touch[1];
        if (Math.abs(x) >= 45 && Math.abs(x) > 1.3 * Math.abs(y)) {
          ignoreClickUntil = performance.now() + 400;
          show(current + (x < 0 ? 1 : -1));
        }
      }
      touch = undefined;
      schedule();
    }, { passive: true });
    surface.addEventListener('touchcancel', () => { touch = undefined; schedule(); }, { passive: true });
  };
  swipe(stage);
  swipe(dialog.querySelector('figure'));
  slideshow.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  slides.forEach((slide) => slide.addEventListener('click', (event) => {
    if (performance.now() < ignoreClickUntil) { event.preventDefault(); return; }
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    updateDialog();
    dialog.showModal();
    dialog.querySelector('[data-close]').focus();
    schedule();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    dialog.querySelector('img').removeAttribute('src');
    requestAnimationFrame(() => slides[current].focus());
    schedule();
  });
});
