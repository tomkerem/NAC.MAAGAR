(() => {
  const gallery = document.querySelector('.gallery');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!gallery || !window.IntersectionObserver || !Element.prototype.animate) return;
  const moving = new Set();
  const seen = new WeakSet();
  const plaques = [...gallery.querySelectorAll('.plaque')];
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, intersectionRatio} of entries) {
      if (!isIntersecting || intersectionRatio < .3 || reduce.matches) continue;
      seen.add(target);
      observer.unobserve(target);
      const animation = target.animate([
        {transform:'translateY(5px) scale(.975)'},
        {transform:'translateY(0) scale(1)'}
      ], {duration:360, easing:'cubic-bezier(.2,.75,.25,1)'});
      moving.add(animation);
      animation.finished.then(() => moving.delete(animation), () => moving.delete(animation));
    }
  }, {threshold:.3});
  const setMotion = () => {
    observer.disconnect();
    for (const animation of moving) animation.cancel();
    gallery.classList.toggle('cohort-motion', !reduce.matches);
    if (!reduce.matches) for (const plaque of plaques) if (!seen.has(plaque)) observer.observe(plaque);
  };
  reduce.addEventListener?.('change', setMotion);
  setMotion();
})();
