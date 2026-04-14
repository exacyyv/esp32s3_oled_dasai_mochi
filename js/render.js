// render.js — build HTML from idea objects

// Status → symbol mapping
const STATUS_SYMBOLS = {
  spark:        '·',
  parked:       '—',
  growing:      '○',
  prototyping:  '□',
  paused:       '△',
  archived:     '◇',
  'complete-ish': '◇',
};

// Escape HTML to prevent XSS
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Render a status badge element
function renderStatusBadge(status) {
  const slug = (status || 'parked').replace(/[^a-z-]/g, '');
  return `<span class="status-badge status-badge--${escapeHtml(slug)}">${escapeHtml(status)}</span>`;
}

// Render a single idea card element
function renderCard(idea) {
  const el = document.createElement('a');
  el.className = 'idea-card scanline-hover';
  el.href = `idea.html?id=${encodeURIComponent(idea.slug || idea.id)}`;
  el.setAttribute('data-id', idea.id);
  el.setAttribute('data-status', idea.status || '');
  el.setAttribute('data-category', idea.category || '');
  el.setAttribute('data-tags', (idea.tags || []).join(','));

  const symbol = STATUS_SYMBOLS[idea.status] || '·';
  const tagsHtml = (idea.tags || []).slice(0, 3)
    .map(t => `<span class="tag">${escapeHtml(t)}</span>`)
    .join('');

  el.innerHTML = `
    <div class="idea-card__annotation">${escapeHtml(idea.category)} · ${escapeHtml(idea.date_created || '')}</div>
    <div class="idea-card__header">
      <h3 class="idea-card__title">${escapeHtml(idea.title)}</h3>
      ${renderStatusBadge(idea.status)}
    </div>
    <p class="idea-card__summary">${escapeHtml(idea.summary)}</p>
    <div class="idea-card__meta">
      <div class="tags">${tagsHtml}</div>
      <span class="idea-card__category" style="font-size:1rem;color:var(--ink-mid)">${symbol}</span>
    </div>
  `;

  return el;
}

// Render a grid of ideas into a container element
function renderGrid(ideas, containerEl, countEl) {
  containerEl.innerHTML = '';

  if (!ideas.length) {
    containerEl.innerHTML = '<div class="empty-state">No fragments match this filter</div>';
    if (countEl) countEl.textContent = '0';
    return;
  }

  ideas.forEach(idea => containerEl.appendChild(renderCard(idea)));
  if (countEl) countEl.textContent = ideas.length;
}
