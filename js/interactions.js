// interactions.js — cursor, hover reveals, subtle animations

function initInteractions() {
  // Custom crosshair cursor via CSS class on body
  document.body.style.cursor = 'crosshair';

  // Restore default cursor on interactive elements
  document.querySelectorAll('a, button, .filter-btn').forEach(el => {
    el.style.cursor = 'crosshair';
  });

  // Stagger card entrance animation
  const cards = document.querySelectorAll('.idea-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(8px)';
    card.style.transition = `opacity 300ms ease ${i * 40}ms, transform 300ms ease ${i * 40}ms, box-shadow 200ms ease, transform 200ms ease`;

    // Use rAF to trigger transition after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    });
  });

  // Soft blink on status badges
  document.querySelectorAll('.status-badge--prototyping, .status-badge--growing').forEach(badge => {
    badge.querySelector
      ? null
      : null;
    // Add a subtle pulse to the indicator dot via a CSS animation
    const dot = document.createElement('style');
    if (!document.querySelector('#status-pulse-style')) {
      dot.id = 'status-pulse-style';
      dot.textContent = `
        .status-badge--prototyping::before,
        .status-badge--growing::before {
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.8); }
        }
      `;
      document.head.appendChild(dot);
    }
  });
}
