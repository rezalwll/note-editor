// Keep the real form control and supply a listbox only when CSS cannot style its picker.
(() => {
  if (typeof document === 'undefined') return;

  // An authored title suppresses the browser's hover hint for an empty required field.
  /** @param {Event} event */
  function suppressRequiredHint(event) {
    const field = event.target;
    if (field instanceof HTMLSelectElement && field.required && !field.multiple &&
      field.size <= 1 && !field.hasAttribute('title')) field.title = ' ';
  }
  document.addEventListener('pointerover', suppressRequiredHint, true);
  document.addEventListener('focusin', suppressRequiredHint, true);

  if (
    CSS.supports('appearance', 'base-select') &&
    CSS.supports('selector(select::picker(select))')
  ) return;

  /** @typedef {{option: HTMLOptionElement, row: HTMLDivElement, disabled: boolean}} Choice */
  /** @typedef {{select: HTMLSelectElement, list: HTMLDivElement, attributes: Map<string, string | null>, observer: MutationObserver, entries: Choice[], index: number}} OpenMenu */
  /** @type {OpenMenu | null} */
  let current = null;
  let query = '';
  let lastTyped = 0;
  const keysToOpen = ['ArrowUp', 'ArrowDown', 'Enter', ' '];
  const theme = ['paper', 'ink', 'border', 'accent', 'radius'];
  const listId = 'site-dropdown-options';

  /** @param {EventTarget | null} target */
  function control(target) {
    return target instanceof HTMLSelectElement &&
      !target.multiple && target.size <= 1 && !target.matches(':disabled') ? target : null;
  }

  function close() {
    if (!current) return;
    const { select, list, attributes, observer } = current;
    current = null;
    observer.disconnect();
    list.remove();
    for (const [name, value] of attributes) {
      if (value === null) select.removeAttribute(name);
      else select.setAttribute(name, value);
    }
  }

  function position() {
    if (!current) return;
    const { select, list } = current;
    if (control(select) !== select || !select.isConnected || !select.getClientRects().length) {
      close();
      return;
    }

    const rect = select.getBoundingClientRect();
    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? document.documentElement.clientHeight;
    const edge = 8;
    const gap = 4;
    const right = left + width;
    const bottom = top + height;
    if (rect.bottom <= top || rect.top >= bottom) {
      close();
      return;
    }

    const menuWidth = Math.min(Math.max(rect.width, 160), width - edge * 2);
    const anchorX = list.dir === 'rtl' ? rect.right - menuWidth : rect.left;
    list.style.width = menuWidth + 'px';
    list.style.left = Math.min(right - edge - menuWidth, Math.max(left + edge, anchorX)) + 'px';

    const preferredHeight = Math.min(list.scrollHeight + 2, 256, height * .45);
    const below = bottom - rect.bottom - gap - edge;
    const above = rect.top - top - gap - edge;
    const opensAbove = below < preferredHeight && above > below;
    const menuHeight = Math.max(0, Math.min(preferredHeight, opensAbove ? above : below));
    list.style.maxHeight = menuHeight + 'px';
    list.style.top = (opensAbove ? rect.top - gap - menuHeight : rect.bottom + gap) + 'px';
  }

  /** @param {number} index */
  function highlight(index, reveal = true) {
    if (!current || index < 0 || !current.entries[index] || current.entries[index].disabled) return;
    const { entries, select, list } = current;
    entries[current.index]?.row.removeAttribute('data-active');
    const { row } = entries[index];
    current.index = index;
    row.setAttribute('data-active', '');
    select.setAttribute('aria-activedescendant', row.id);
    if (!reveal) return;

    const rowRect = row.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    if (rowRect.top < listRect.top) list.scrollTop -= listRect.top - rowRect.top;
    if (rowRect.bottom > listRect.bottom) list.scrollTop += rowRect.bottom - listRect.bottom;
  }

  function renderOptions() {
    if (!current) return;
    const { select, list } = current;
    /** @type {Choice[]} */
    const entries = [];
    list.replaceChildren();
    select.removeAttribute('aria-activedescendant');

    /** @param {HTMLOptionElement} option @param {HTMLElement} root */
    function append(option, root, groupDisabled = false) {
      const placeholder = select.required && option === select.firstElementChild &&
        option.disabled && option.value === '';
      if (option.hidden || placeholder) return;
      const row = document.createElement('div');
      const index = entries.length;
      const disabled = option.disabled || groupDisabled;
      row.id = listId + '-' + index;
      row.className = 'site-dropdown-option';
      row.dataset.optionIndex = String(index);
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', String(option.selected));
      if (disabled) row.setAttribute('aria-disabled', 'true');
      row.textContent = option.label;
      root.append(row);
      entries.push({ option, row, disabled });
    }

    for (const child of select.children) {
      if (child instanceof HTMLOptionElement) append(child, list);
      if (child instanceof HTMLOptGroupElement && !child.hidden) {
        const group = document.createElement('div');
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', child.label);
        const heading = document.createElement('div');
        heading.className = 'site-dropdown-group';
        heading.setAttribute('aria-hidden', 'true');
        heading.textContent = child.label;
        group.append(heading);
        for (const option of child.children) {
          if (option instanceof HTMLOptionElement) append(option, group, child.disabled);
        }
        if (group.children.length > 1) list.append(group);
      }
    }

    current.entries = entries;
    current.index = -1;
    const selected = entries.findIndex(entry => entry.option.selected && !entry.disabled);
    position();
    highlight(selected < 0 ? entries.findIndex(entry => !entry.disabled) : selected);
  }

  /** @param {number} index */
  function choose(index) {
    if (!current) return;
    const { select, entries } = current;
    const choice = entries[index];
    if (!choice || choice.disabled || select.matches(':disabled')) return;
    const changed = !choice.option.selected;
    choice.option.selected = true;
    close();
    if (changed) {
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  /** @param {Event} event */
  function optionIndex(event) {
    if (!(event.target instanceof Element)) return -1;
    return Number(event.target.closest('[data-option-index]')?.getAttribute('data-option-index') ?? -1);
  }

  /** @param {HTMLSelectElement} select */
  function open(select) {
    if (current?.select === select) {
      close();
      return;
    }

    close();
    query = '';
    /** @type {Map<string, string | null>} */
    const attributes = new Map(
      ['aria-expanded', 'aria-controls', 'aria-activedescendant'].map(name => [name, select.getAttribute(name)])
    );
    const list = document.createElement('div');
    list.className = 'site-dropdown';
    list.id = listId;
    list.setAttribute('role', 'listbox');
    const labelNodes = select.labels?.[0]?.childNodes ?? [];
    const label = select.getAttribute('aria-label') ||
      [...labelNodes].filter(node => node !== select).map(node => node.textContent).join(' ').trim();
    const labelledBy = select.getAttribute('aria-labelledby');
    if (labelledBy) list.setAttribute('aria-labelledby', labelledBy);
    else if (label) list.setAttribute('aria-label', label);

    const style = getComputedStyle(select);
    for (const token of theme) {
      const property = '--dropdown-' + token;
      list.style.setProperty(property, style.getPropertyValue(property));
    }
    list.dir = style.direction;
    list.style.fontFamily = style.fontFamily;
    list.style.setProperty('--dropdown-field-size', style.fontSize);
    if (typeof list.showPopover === 'function') list.setAttribute('popover', 'manual');
    (select.closest('dialog[open]') ?? document.body).append(list);
    if (list.hasAttribute('popover')) list.showPopover();

    select.setAttribute('aria-expanded', 'true');
    select.setAttribute('aria-controls', listId);
    select.focus({ preventScroll: true });

    const observer = new MutationObserver(renderOptions);
    observer.observe(select, {
      subtree: true, childList: true, characterData: true,
      attributeFilter: ['disabled', 'hidden', 'selected', 'label', 'multiple', 'size'],
    });
    current = { select, list, attributes, observer, entries: [], index: -1 };
    list.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse') highlight(optionIndex(event), false);
    });
    list.addEventListener('mousedown', event => event.preventDefault());
    list.addEventListener('click', event => {
      if (current?.list === list) choose(optionIndex(event));
    });
    renderOptions();
  }

  document.addEventListener('pointerdown', event => {
    if (!(event.target instanceof Node) || current?.list.contains(event.target) || event.button !== 0) return;
    const select = control(event.target);
    if (!select) {
      close();
      return;
    }
    event.preventDefault();
    open(select);
  }, true);

  document.addEventListener('mousedown', event => {
    const select = control(event.target);
    if (event.button !== 0 || !select) return;
    event.preventDefault();
    if (!window.PointerEvent) open(select);
  }, true);

  document.addEventListener('click', event => {
    const select = control(event.target);
    if (!select) return;
    event.preventDefault();
    if (event.detail === 0 && current?.select !== select) open(select);
  }, true);

  document.addEventListener('keydown', event => {
    const select = control(event.target);
    if (!select) return;
    const { key } = event;
    if (current?.select !== select) {
      if (!keysToOpen.includes(key)) return;
      event.preventDefault();
      open(select);
      return;
    }

    if (key === 'Tab') {
      close();
      return;
    }
    if (key === 'Escape' || key === 'Enter' || key === ' ' || (key === 'ArrowUp' && event.altKey)) {
      event.preventDefault();
      event.stopPropagation();
      if (key === 'Enter' || key === ' ') choose(current.index);
      else close();
      return;
    }

    const { index, entries } = current;
    const enabled = entries.flatMap((entry, position) => entry.disabled ? [] : [position]);
    const cursor = enabled.indexOf(index);
    let next;
    if (key === 'ArrowDown') next = enabled[Math.min(enabled.length - 1, cursor + 1)];
    else if (key === 'ArrowUp') next = enabled[Math.max(0, cursor - 1)];
    else if (key === 'Home') next = enabled[0];
    else if (key === 'End') next = enabled.at(-1);
    else if (key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
      const now = Date.now();
      query = (now - lastTyped < 600 ? query : '') + key.toLocaleLowerCase();
      lastTyped = now;
      next = enabled.find(position => entries[position].option.label.toLocaleLowerCase().startsWith(query));
    } else return;
    event.preventDefault();
    highlight(next ?? -1);
  }, true);

  document.addEventListener('focusin', event => {
    if (current && event.target instanceof Node && !current.list.contains(event.target) && event.target !== current.select) close();
  });
  document.addEventListener('scroll', event => {
    if (current && event.target instanceof Node && !current.list.contains(event.target)) position();
  }, true);
  window.addEventListener('resize', position);
  window.visualViewport?.addEventListener('resize', position);
  window.visualViewport?.addEventListener('scroll', position);
})();
