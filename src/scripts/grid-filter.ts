interface GridFilterConfig {
  pageSelector: string;
  itemSelector: string;
  emptySelector?: string;
}

function normalizeText(value: string) {
  return value.toLocaleLowerCase('zh-CN').replace(/\s+/g, '');
}

export function initGridFilters({
  pageSelector,
  itemSelector,
  emptySelector = '[data-empty-state]',
}: GridFilterConfig) {
  document.querySelectorAll<HTMLElement>(pageSelector).forEach((page) => {
    const items = Array.from(page.querySelectorAll<HTMLElement>(itemSelector));
    const filters = Array.from(page.querySelectorAll<HTMLButtonElement>('[data-filter-value]'));
    const input = page.querySelector<HTMLInputElement>('[data-search-input]');
    const clearButton = page.querySelector<HTMLButtonElement>('[data-search-clear]');
    const count = page.querySelector<HTMLElement>('[data-result-count]');
    const empty = page.querySelector<HTMLElement>(emptySelector);

    if (!items.length || !filters.length) return;

    let activeFilter = 'all';

    const update = () => {
      const query = normalizeText(input?.value ?? '');
      let visibleCount = 0;

      items.forEach((item) => {
        const categoryMatch =
          activeFilter === 'all' || item.dataset.category === activeFilter;
        const searchMatch = !query || normalizeText(item.dataset.search ?? '').includes(query);
        const visible = categoryMatch && searchMatch;

        item.hidden = !visible;
        item.classList.toggle('is-filtered-out', !visible);
        if (visible) visibleCount += 1;
      });

      if (count) {
        count.textContent = `显示 ${visibleCount} 项`;
      }

      if (empty) {
        empty.hidden = visibleCount !== 0;
      }

      if (clearButton) {
        clearButton.hidden = !input?.value;
      }
    };

    filters.forEach((filter) => {
      filter.addEventListener('click', () => {
        activeFilter = filter.dataset.filterValue ?? 'all';
        filters.forEach((candidate) => {
          const active = candidate === filter;
          candidate.classList.toggle('is-active', active);
          candidate.setAttribute('aria-pressed', String(active));
        });
        update();
      });
    });

    input?.addEventListener('input', update);

    clearButton?.addEventListener('click', () => {
      if (!input) return;
      input.value = '';
      input.focus();
      update();
    });

    update();
  });
}
