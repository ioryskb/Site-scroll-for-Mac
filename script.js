let isScrolling = false;
let startX = 0;
let startY = 0;
let currentX = 0;
let currentY = 0;
let anchorEl = null;
let rafId = null;

document.addEventListener('mousedown', (e) => {
  // Example trigger: Shift + Right Click (button === 2)
  if (e.button === 2 && e.shiftKey) {
    e.preventDefault();
    startAutoscroll(e.clientX, e.clientY);
  } else if (isScrolling) {
    stopAutoscroll();
  }
});

document.addEventListener('mousemove', (e) => {
  if (!isScrolling) return;
  currentX = e.clientX;
  currentY = e.clientY;
});

document.addEventListener('keydown', (e) => {
  if (isScrolling && e.key === 'Escape') stopAutoscroll();
});

function startAutoscroll(x, y) {
  isScrolling = true;
  startX = currentX = x;
  startY = currentY = y;

  anchorEl = document.createElement('div');
  Object.assign(anchorEl.style, {
    position: 'fixed',
    left: `${x - 14}px`,
    top: `${y - 14}px`,
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '2px solid #555',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    zIndex: '2147483647',
    pointerEvents: 'none'
  });
  document.body.appendChild(anchorEl);

  scrollLoop();
}

function scrollLoop() {
  if (!isScrolling) return;

  const deadzone = 10;
  const dx = currentX - startX;
  const dy = currentY - startY;

  const speedX = Math.abs(dx) > deadzone ? (dx - Math.sign(dx) * deadzone) * 0.15 : 0;
  const speedY = Math.abs(dy) > deadzone ? (dy - Math.sign(dy) * deadzone) * 0.15 : 0;

  if (speedX !== 0 || speedY !== 0) {
    window.scrollBy(speedX, speedY);
  }

  rafId = requestAnimationFrame(scrollLoop);
}

function stopAutoscroll() {
  isScrolling = false;
  cancelAnimationFrame(rafId);
  if (anchorEl) {
    anchorEl.remove();
    anchorEl = null;
  }
}