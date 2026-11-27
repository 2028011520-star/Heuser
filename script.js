/**
 * Interactive Creative Studio - Portfolio Interactions
 * Adds subtle mouse-driven parallax to floating studio objects on desktop
 * and smooth keyboard/pointer accessibility.
 */

document.addEventListener('DOMContentLoaded', () => {
  const objects = document.querySelectorAll('.studio-object');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Subtle interactive tilt/parallax on desktop pointers
  if (objects.length > 0 && !prefersReducedMotion && window.innerWidth > 920) {
    document.addEventListener('mousemove', (event) => {
      const { clientX, clientY } = event;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const offsetX = (clientX - centerX) / centerX;
      const offsetY = (clientY - centerY) / centerY;

      objects.forEach((obj, index) => {
        const depth = (index % 2 === 0 ? 1 : -1) * 6;
        obj.style.marginLeft = `${offsetX * depth}px`;
        obj.style.marginTop = `${offsetY * depth}px`;
      });
    });
  }
});
