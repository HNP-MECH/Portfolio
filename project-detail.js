'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
});

/* ── CUSTOM CURSOR ───────────────────────────────────────────── */
function initCursor() {
  // Create cursor elements if they don't exist
  if (!document.getElementById('cursor')) {
    const cursor = document.createElement('div');
    cursor.id = 'cursor';
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
  }
  if (!document.getElementById('cursor-trail')) {
    const trail = document.createElement('div');
    trail.id = 'cursor-trail';
    trail.className = 'cursor-trail';
    document.body.appendChild(trail);
  }

  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');

  let mx = 0, my = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    trail.style.left = mx + 'px';
    trail.style.top = my + 'px';
  });

  // Add hover effect to interactive elements
  const interactives = document.querySelectorAll('a, button, .pd-gallery-item, .pd-highlight-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover-active');
      trail.classList.add('hover-active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover-active');
      trail.classList.remove('hover-active');
    });
  });
}
