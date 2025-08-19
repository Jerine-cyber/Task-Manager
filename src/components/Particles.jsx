import React, { useEffect } from 'react';

export default function Particles() {
  useEffect(() => {
    const container = document.querySelector('.particles');
    if (!container) return;
    container.innerHTML = '';
    const count = 22;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'particle';
      el.style.left = Math.random() * 100 + '%';
      el.style.top = Math.random() * 100 + '%';
      el.style.animationDelay = (Math.random() * 5) + 's';
      el.style.opacity = 0.4 + Math.random() * 0.6;
      container.appendChild(el);
    }
  }, []);
  return null;
}
