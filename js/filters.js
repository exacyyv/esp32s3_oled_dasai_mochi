// filters.js — tag/status/category filtering for archive page

function initFilters(allIdeas, gridEl, countEl) {
  // Track active filters
  const active = {
    status: 'all',
    category: 'all',
  };

  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type  = btn.dataset.filterType;
      const value = btn.dataset.filterValue;

      // Update active state for this filter type
      active[type] = value;

      // Update button visual state within its row only
      filterBtns.forEach(b => {
        if (b.dataset.filterType === type) {
          b.classList.toggle('active', b === btn);
        }
      });

      applyFilters();
    });
  });

  function applyFilters() {
    const filtered = allIdeas.filter(idea => {
      const statusOk   = active.status   === 'all' || idea.status   === active.status;
      const categoryOk = active.category === 'all' || idea.category === active.category;
      return statusOk && categoryOk;
    });
    renderGrid(filtered, gridEl, countEl);
  }
}
