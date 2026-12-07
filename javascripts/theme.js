(function () {
  var KEY = 'neomine';
  var MODES = ['system', 'light', 'dark'];
  var MODE_LABELS = { system: 'Appearance: follows your system', light: 'Appearance: light', dark: 'Appearance: dark' };
  var ICONS = {
    system: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
  };
  var THEMES = [
    { id: 'light', label: 'Redmine Light', scheme: 'light' },
    { id: 'solarized-light', label: 'Solarized Light', scheme: 'light' },
    { id: 'catppuccin-latte', label: 'Catppuccin Latte', scheme: 'light' },
    { id: 'dark', label: 'Redmine Dark', scheme: 'dark' },
    { id: 'solarized-dark', label: 'Solarized Dark', scheme: 'dark' },
    { id: 'nord', label: 'Nord', scheme: 'dark' },
    { id: 'dracula', label: 'Dracula', scheme: 'dark' },
    { id: 'catppuccin-mocha', label: 'Catppuccin Mocha', scheme: 'dark' }
  ];
  var GROUPS = { light: 'Light themes', dark: 'Dark themes' };
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function find(id) {
    return THEMES.filter(function (theme) { return theme.id === id; })[0];
  }

  function store(key, value, fallback) {
    if (value === fallback) localStorage.removeItem(key); else localStorage.setItem(key, value);
  }

  function mode() {
    var stored = localStorage.getItem(KEY);
    return MODES.indexOf(stored) > 0 ? stored : 'system';
  }

  function scheme() {
    var current = mode();
    return current === 'system' ? (media.matches ? 'dark' : 'light') : current;
  }

  function preferred(forScheme) {
    var theme = find(localStorage.getItem(KEY + '-' + forScheme));
    return theme && theme.scheme === forScheme ? theme : find(forScheme);
  }

  function apply() {
    var theme = preferred(scheme());
    root.dataset.theme = theme.id;
    root.dataset.scheme = theme.scheme;
    var button = document.getElementById('theme-switch');
    if (button) {
      button.title = MODE_LABELS[mode()];
      button.setAttribute('aria-label', MODE_LABELS[mode()]);
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[mode()] + '</svg>';
    }
    var select = document.getElementById('theme-picker');
    if (select) {
      select.value = theme.id;
      select.title = 'Theme: ' + theme.label;
    }
  }

  function cycle() {
    store(KEY, MODES[(MODES.indexOf(mode()) + 1) % MODES.length], 'system');
    apply();
  }

  function choose(id) {
    var theme = find(id);
    store(KEY + '-' + theme.scheme, theme.id, theme.scheme);
    if (scheme() !== theme.scheme) store(KEY, theme.scheme, 'system');
    apply();
  }

  function controls() {
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'theme-switch';
    button.addEventListener('click', cycle);

    var select = document.createElement('select');
    select.id = 'theme-picker';
    select.title = 'Theme';
    select.setAttribute('aria-label', 'Theme');
    Object.keys(GROUPS).forEach(function (groupScheme) {
      var group = select.appendChild(document.createElement('optgroup'));
      group.label = GROUPS[groupScheme];
      THEMES.forEach(function (theme) {
        if (theme.scheme !== groupScheme) return;
        var option = new Option(theme.label, theme.id);
        option.dataset.swatch = theme.id;
        group.appendChild(option);
      });
    });
    select.addEventListener('change', function () { choose(select.value); });

    var swatch = document.createElement('span');
    swatch.className = 'theme-swatch';
    swatch.setAttribute('aria-hidden', 'true');
    var field = document.createElement('span');
    field.className = 'theme-field';
    field.append(swatch, select);

    var wrap = document.createElement('span');
    wrap.id = 'theme-controls';
    wrap.append(button, field);
    return wrap;
  }

  apply();
  media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    var account = document.querySelector('#top-menu #account');
    if (!account) return;
    account.parentNode.insertBefore(controls(), account);
    apply();
  });
})();

(function () {
  var touch = window.matchMedia('(pointer: coarse)');
  var popup, search, list, owner, active;

  function searchable(el) {
    return el instanceof HTMLSelectElement && !el.multiple && el.size <= 1 && !el.disabled && !touch.matches;
  }

  function fold(text) {
    return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function build() {
    popup = document.createElement('div');
    popup.id = 'select-search';
    search = document.createElement('input');
    search.type = 'search';
    search.autocomplete = 'off';
    search.spellcheck = false;
    search.setAttribute('role', 'combobox');
    search.setAttribute('aria-expanded', 'true');
    search.setAttribute('aria-autocomplete', 'list');
    search.setAttribute('aria-controls', 'select-search-list');
    list = document.createElement('ul');
    list.id = 'select-search-list';
    list.setAttribute('role', 'listbox');
    popup.append(search, list);
    search.addEventListener('input', render);
    search.addEventListener('keydown', onSearchKey);
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) {
      var item = e.target.closest('li[role="option"]');
      if (item && item.getAttribute('aria-disabled') !== 'true') commit(item);
    });
  }

  function label(item, text, query) {
    var at = query ? text.toLowerCase().indexOf(query) : -1;
    if (at < 0) { item.textContent = text || ' '; return; }
    var mark = document.createElement('mark');
    mark.textContent = text.slice(at, at + query.length);
    item.append(text.slice(0, at), mark, text.slice(at + query.length));
  }

  function render() {
    var query = fold(search.value.trim());
    var group = null;
    list.replaceChildren();
    active = null;
    Array.prototype.forEach.call(owner.options, function (option, index) {
      if (query && !fold(option.text).includes(query)) return;
      var parent = option.parentNode.tagName === 'OPTGROUP' ? option.parentNode : null;
      if (parent && parent !== group) {
        var header = document.createElement('li');
        header.className = 'group';
        header.setAttribute('role', 'presentation');
        header.textContent = parent.label;
        list.append(header);
      }
      group = parent;
      var item = document.createElement('li');
      item.id = 'select-search-' + index;
      item.dataset.index = index;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', option.selected);
      if (option.disabled) item.setAttribute('aria-disabled', 'true');
      label(item, option.text, query);
      if (option.dataset.swatch) {
        var swatch = document.createElement('span');
        swatch.className = 'theme-swatch';
        swatch.dataset.theme = option.dataset.swatch;
        item.prepend(swatch);
      }
      list.append(item);
      if (!option.disabled && (option.selected || !active)) active = item;
    });
    if (!list.children.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'No matches';
      list.append(empty);
    }
    highlight(active);
  }

  function highlight(item) {
    if (active) active.classList.remove('active');
    active = item;
    if (!item) { search.removeAttribute('aria-activedescendant'); return; }
    item.classList.add('active');
    search.setAttribute('aria-activedescendant', item.id);
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }

  function move(step) {
    var items = Array.prototype.slice.call(list.querySelectorAll('li[role="option"]:not([aria-disabled="true"])'));
    if (!items.length) return;
    var next = items.indexOf(active) + step;
    highlight(items[Math.max(0, Math.min(items.length - 1, next))]);
  }

  function onSearchKey(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (active) commit(active); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Tab') close(true);
  }

  function commit(item) {
    var select = owner;
    var option = select.options[item.dataset.index];
    close(true);
    if (option.selected) return;
    option.selected = true;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function open(select, query) {
    if (!popup) build();
    owner = select;
    var name = select.labels && select.labels[0];
    search.setAttribute('aria-label', name ? name.textContent.trim() : 'Search');
    search.value = query;
    var rect = select.getBoundingClientRect();
    popup.style.left = rect.left + 'px';
    popup.style.top = rect.bottom + 4 + 'px';
    popup.style.bottom = 'auto';
    popup.style.minWidth = rect.width + 'px';
    (select.closest('.ui-dialog') || document.body).append(popup);
    render();
    popup.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - popup.offsetWidth - 8)) + 'px';
    if (rect.bottom + popup.offsetHeight + 8 > window.innerHeight && rect.top > popup.offsetHeight + 8) {
      popup.style.top = 'auto';
      popup.style.bottom = window.innerHeight - rect.top + 4 + 'px';
    }
    select.classList.add('is-searching');
    search.focus({ preventScroll: true });
    search.setSelectionRange(query.length, query.length);
  }

  function close(refocus) {
    if (!owner) return;
    var select = owner;
    owner = null;
    popup.remove();
    select.classList.remove('is-searching');
    if (refocus) select.focus({ preventScroll: true });
  }

  document.addEventListener('mousedown', function (e) {
    if (owner) {
      if (popup.contains(e.target)) return;
      var toggled = e.target === owner;
      close(toggled);
      if (toggled) { e.preventDefault(); return; }
    }
    if (e.button !== 0 || !searchable(e.target)) return;
    e.preventDefault();
    e.target.focus({ preventScroll: true });
    open(e.target, '');
  });

  document.addEventListener('keydown', function (e) {
    if (!searchable(e.target)) return;
    var typed = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (!(typed || e.key === ' ' || e.key === 'F4' || (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')))) return;
    e.preventDefault();
    open(e.target, typed ? e.key : '');
  });

  window.addEventListener('resize', function () { close(false); });
  document.addEventListener('scroll', function (e) {
    if (owner && !popup.contains(e.target)) close(false);
  }, true);
})();
