export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function spawnSealHearts(originEl: HTMLElement | null): void {
  if (prefersReducedMotion() || !originEl || typeof document === 'undefined') return;

  const rect = originEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const count = 12;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'seal-heart-particle';
    heart.setAttribute('aria-hidden', 'true');
    heart.innerHTML = '&#10084;';

    const hx = (Math.random() - 0.5) * 160;
    const hy = -(65 + Math.random() * 120);

    heart.style.left = `${centerX}px`;
    heart.style.top = `${centerY}px`;
    heart.style.fontSize = `${12 + Math.random() * 10}px`;
    heart.style.setProperty('--hx', `${hx}px`);
    heart.style.setProperty('--hy', `${hy}px`);

    document.body.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, 1450);
  }
}

export function launchSoftConfetti(originEl: HTMLElement | null): void {
  if (prefersReducedMotion() || !originEl || typeof document === 'undefined') return;

  const rect = originEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const colors = ['#FCE7F3', '#FBCFE8', '#F9A8D4', '#E8A0BF', '#C9789F', '#F3E8FF'];
  const particleCount = 26;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.className = 'confetti-particle';
    particle.setAttribute('aria-hidden', 'true');

    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 115;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 40;
    const rot = (Math.random() - 0.5) * 360;

    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.backgroundColor = colors[i % colors.length];
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.setProperty('--rot', `${rot}deg`);

    document.body.appendChild(particle);

    window.setTimeout(() => {
      particle.remove();
    }, 1700);
  }
}
