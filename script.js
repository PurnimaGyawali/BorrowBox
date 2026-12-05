/* ==========================================================================
   BorrowBox — The Borrowed Items Tracker
   Vanilla JavaScript SPA with LocalStorage, Smart Reminders & Dark Mode
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    items: 'borrowbox_items_v1',
    activity: 'borrowbox_activity_v1',
    theme: 'borrowbox_theme_v1',
    viewMode: 'borrowbox_view_mode_v1'
  };

  /* ------------------------------------------------------------------------
     Lucide-compatible Inline SVG Icons (100% offline-safe)
     ------------------------------------------------------------------------ */
  const ICONS = {
    'package-check':
      '<path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'layout-dashboard':
      '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    layers:
      '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'alert-circle':
      '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    history:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    calendar:
      '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-down-left': '<path d="M17 7 7 17"/><path d="M17 17H7V7"/>',
    repeat:
      '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'check-circle-2':
      '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'sliders-horizontal':
      '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    'layout-grid':
      '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    'refresh-cw':
      '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'trash-2':
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'book-open':
      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    laptop:
      '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    banknote:
      '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    umbrella:
      '<path d="M22 12a10.06 10.06 1 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/>',
    package:
      '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'edit-3':
      '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'rotate-ccw':
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    inbox:
      '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'
  };

  function iconSvg(name) {
    const body = ICONS[name] || ICONS.package;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      el.innerHTML = iconSvg(name);
    });
  }

  /* ------------------------------------------------------------------------
     Date & Utility Helpers
     ------------------------------------------------------------------------ */
  function toLocalISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getTodayISO() {
    return toLocalISO(new Date());
  }

  function daysFromTodayISO(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return toLocalISO(d);
  }

  function parseISODateUTC(iso) {
    const [y, m, d] = (iso || '').split('-').map(Number);
    if (!y || !m || !d) return null;
    return Date.UTC(y, m - 1, d);
  }

  function getDaysDiff(fromISO, toISO) {
    const a = parseISODateUTC(fromISO);
    const b = parseISODateUTC(toISO);
    if (a === null || b === null) return 0;
    return Math.round((b - a) / 86400000);
  }

  function formatDisplayDate(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function formatRelativeTime(timestamp) {
    const diffMs = Date.now() - timestamp;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric'
    });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return `bb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function getCategoryIcon(category) {
    const map = {
      Books: 'book-open',
      Electronics: 'laptop',
      Money: 'banknote',
      Accessories: 'umbrella',
      Other: 'package'
    };
    return map[category] || 'package';
  }

  function getItemStatus(item) {
    if (item.returned) return 'returned';
    if (item.expectedReturnDate && item.expectedReturnDate < getTodayISO()) {
      return 'overdue';
    }
    return 'pending';
  }

  function getDueBadgeText(item) {
    const status = getItemStatus(item);
    if (status === 'returned') {
      return item.returnedAt ? `Returned ${formatDisplayDate(item.returnedAt)}` : 'Returned';
    }
    const diff = getDaysDiff(getTodayISO(), item.expectedReturnDate);
    if (diff < 0) {
      const abs = Math.abs(diff);
      return `${abs} day${abs === 1 ? '' : 's'} overdue`;
    }
    if (diff === 0) return 'Due today';
    if (diff === 1) return 'Due tomorrow';
    return `Due in ${diff} days`;
  }

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  const state = {
    items: [],
    activity: [],
    currentView: 'dashboard',
    filter: 'all',
    categoryFilter: 'all',
    searchQuery: '',
    sortBy: 'newest',
    viewMode: 'cards',
    selectedReminderItemId: null,
    reminderTone: 'friendly',
    pendingDeleteId: null
  };

  function createSampleData() {
    const now = Date.now();
    const sampleItems = [
      {
        id: generateId(),
        name: 'Java Programming Book',
        category: 'Books',
        person: 'Suman',
        type: 'lent',
        dateLent: daysFromTodayISO(-14),
        expectedReturnDate: daysFromTodayISO(-3),
        notes: '3rd edition hardcover with sticky tabs on Ch. 6.',
        returned: false,
        returnedAt: null,
        createdAt: now - 14 * 86400000
      },
      {
        id: generateId(),
        name: 'Power Bank',
        category: 'Electronics',
        person: 'Rohan Thapa',
        type: 'lent',
        dateLent: daysFromTodayISO(-4),
        expectedReturnDate: daysFromTodayISO(2),
        notes: 'Anker 20,000mAh portable charger + USB-C cable.',
        returned: false,
        returnedAt: null,
        createdAt: now - 4 * 86400000
      },
      {
        id: generateId(),
        name: 'Umbrella',
        category: 'Accessories',
        person: 'Maya Gurung',
        type: 'borrowed',
        dateLent: daysFromTodayISO(-3),
        expectedReturnDate: daysFromTodayISO(4),
        notes: 'Navy compact umbrella borrowed after evening lab.',
        returned: false,
        returnedAt: null,
        createdAt: now - 3 * 86400000
      },
      {
        id: generateId(),
        name: 'Scientific Calculator',
        category: 'Electronics',
        person: 'Kabir Joshi',
        type: 'lent',
        dateLent: daysFromTodayISO(-11),
        expectedReturnDate: daysFromTodayISO(-2),
        notes: 'Casio fx-991EX lent to roommate for midterm exam.',
        returned: true,
        returnedAt: daysFromTodayISO(-1),
        createdAt: now - 11 * 86400000
      },
      {
        id: generateId(),
        name: 'Networking Notes',
        category: 'Books',
        person: 'Nisha Adhikari',
        type: 'borrowed',
        dateLent: daysFromTodayISO(-9),
        expectedReturnDate: daysFromTodayISO(-1),
        notes: 'Spiral-bound TCP/IP & subnetting study notes.',
        returned: false,
        returnedAt: null,
        createdAt: now - 9 * 86400000
      }
    ];

    const sampleActivity = [
      {
        id: generateId(),
        action: 'return',
        message: 'Marked Scientific Calculator from Kabir Joshi as returned',
        timestamp: now - 22 * 3600000
      },
      {
        id: generateId(),
        action: 'add',
        message: 'Borrowed Umbrella from Maya Gurung',
        timestamp: now - 3 * 86400000
      },
      {
        id: generateId(),
        action: 'add',
        message: 'Lent Power Bank to Rohan Thapa',
        timestamp: now - 4 * 86400000
      },
      {
        id: generateId(),
        action: 'add',
        message: 'Borrowed Networking Notes from Nisha Adhikari',
        timestamp: now - 9 * 86400000
      },
      {
        id: generateId(),
        action: 'add',
        message: 'Lent Java Programming Book to Suman',
        timestamp: now - 14 * 86400000
      }
    ];

    return { sampleItems, sampleActivity };
  }

  function loadState() {
    const rawItems = localStorage.getItem(STORAGE_KEYS.items);
    const rawActivity = localStorage.getItem(STORAGE_KEYS.activity);

    if (rawItems === null) {
      const { sampleItems, sampleActivity } = createSampleData();
      state.items = sampleItems;
      state.activity = sampleActivity;
      saveItems();
      saveActivity();
    } else {
      try {
        const parsed = JSON.parse(rawItems);
        state.items = Array.isArray(parsed) ? parsed : [];
      } catch {
        state.items = [];
      }

      try {
        const parsedAct = rawActivity ? JSON.parse(rawActivity) : [];
        state.activity = Array.isArray(parsedAct) ? parsedAct : [];
      } catch {
        state.activity = [];
      }
    }

    const savedViewMode = localStorage.getItem(STORAGE_KEYS.viewMode);
    if (savedViewMode === 'cards' || savedViewMode === 'table') {
      state.viewMode = savedViewMode;
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'), false);
  }

  function saveItems() {
    localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(state.items));
  }

  function saveActivity() {
    localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(state.activity.slice(0, 40)));
  }

  function logActivity(action, message) {
    state.activity.unshift({
      id: generateId(),
      action,
      message,
      timestamp: Date.now()
    });
    state.activity = state.activity.slice(0, 40);
    saveActivity();
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(theme, persist = true) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

    const sidebarToggle = document.getElementById('sidebarThemeToggle');
    const headerIcon = document.getElementById('headerThemeIcon');
    if (sidebarToggle) {
      sidebarToggle.setAttribute('aria-checked', String(isDark));
    }
    if (headerIcon) {
      headerIcon.setAttribute('data-icon', isDark ? 'sun' : 'moon');
      headerIcon.innerHTML = iconSvg(isDark ? 'sun' : 'moon');
    }

    if (persist) {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark', true);
  }

  /* ------------------------------------------------------------------------
     Toast Notifications
     ------------------------------------------------------------------------ */
  function showToast(message, variant = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';

    const iconName =
      variant === 'warning'
        ? 'alert-circle'
        : variant === 'info'
          ? 'sparkles'
          : 'check-circle-2';
    const iconClass =
      variant === 'warning'
        ? 'toast-warning'
        : variant === 'info'
          ? 'toast-info'
          : '';

    toast.innerHTML = `
      <span class="toast-icon ${iconClass}">${iconSvg(iconName)}</span>
      <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Filtering & Sorting Logic
     ------------------------------------------------------------------------ */
  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.items.filter((item) => {
      const status = getItemStatus(item);

      if (state.filter === 'lent' && item.type !== 'lent') return false;
      if (state.filter === 'borrowed' && item.type !== 'borrowed') return false;
      if (state.filter === 'returned' && status !== 'returned') return false;
      if (state.filter === 'overdue' && status !== 'overdue') return false;

      if (state.categoryFilter !== 'all' && item.category !== state.categoryFilter) {
        return false;
      }

      if (query) {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesPerson = item.person.toLowerCase().includes(query);
        if (!matchesName && !matchesPerson) return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === 'oldest') {
        const dateCmp = (a.dateLent || '').localeCompare(b.dateLent || '');
        return dateCmp !== 0 ? dateCmp : (a.createdAt || 0) - (b.createdAt || 0);
      }
      if (state.sortBy === 'return-date') {
        if (a.returned !== b.returned) return a.returned ? 1 : -1;
        return (a.expectedReturnDate || '9999-12-31').localeCompare(
          b.expectedReturnDate || '9999-12-31'
        );
      }
      // Default: newest first
      const dateCmp = (b.dateLent || '').localeCompare(a.dateLent || '');
      return dateCmp !== 0 ? dateCmp : (b.createdAt || 0) - (a.createdAt || 0);
    });

    return filtered;
  }

  function computeStats() {
    const totalLent = state.items.filter((i) => i.type === 'lent').length;
    const activeLent = state.items.filter((i) => i.type === 'lent' && !i.returned).length;
    const activeBorrowed = state.items.filter((i) => i.type === 'borrowed' && !i.returned).length;
    const currentlyBorrowed = state.items.filter((i) => !i.returned).length;
    const returned = state.items.filter((i) => getItemStatus(i) === 'returned').length;
    const overdue = state.items.filter((i) => getItemStatus(i) === 'overdue').length;

    return {
      total: state.items.length,
      totalLent,
      activeLent,
      activeBorrowed,
      currentlyBorrowed,
      returned,
      overdue,
      borrowedTotal: state.items.filter((i) => i.type === 'borrowed').length
    };
  }

  /* ------------------------------------------------------------------------
     Rendering: Navigation & Chrome
     ------------------------------------------------------------------------ */
  const VIEW_META = {
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Overview of your lent and borrowed items'
    },
    items: {
      title: 'All Items',
      subtitle: 'Search, filter, and manage every tracked item'
    },
    overdue: {
      title: 'Overdue Items',
      subtitle: 'Items past their expected return date'
    },
    reminders: {
      title: 'Smart Reminder',
      subtitle: 'Generate friendly, polite, or urgent messages in one click'
    },
    activity: {
      title: 'Activity Log',
      subtitle: 'Timeline of everything tracked in BorrowBox'
    }
  };

  function navigateTo(view, options = {}) {
    if (view === 'overdue') {
      state.currentView = 'items';
      state.filter = 'overdue';
      updateViewChrome('overdue');
    } else {
      state.currentView = view;
      if (options.filter) {
        state.filter = options.filter;
      }
      updateViewChrome(view);
    }

    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const targetId = state.currentView === 'items' ? 'view-items' : `view-${state.currentView}`;
    const targetEl = document.getElementById(targetId);
    if (targetEl) targetEl.classList.add('active');

    document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
      const navTarget = btn.getAttribute('data-nav');
      const isActive =
        (view === 'overdue' && navTarget === 'overdue') ||
        (view !== 'overdue' &&
          navTarget === state.currentView &&
          !(state.currentView === 'items' && state.filter === 'overdue'));
      btn.classList.toggle('active', isActive);
    });

    closeMobileSidebar();
    renderAll();
  }

  function updateViewChrome(metaKey) {
    const meta = VIEW_META[metaKey] || VIEW_META.dashboard;
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     Rendering: Dashboard
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const stats = computeStats();

    document.getElementById('todayDateLabel').textContent = new Date().toLocaleDateString(
      undefined,
      { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }
    );

    const summaryEl = document.getElementById('welcomeSummary');
    if (stats.total === 0) {
      summaryEl.textContent =
        'Your tracker is empty. Add an item you lent or borrowed to get started!';
    } else if (stats.overdue > 0) {
      summaryEl.textContent = `You have ${stats.overdue} overdue item${stats.overdue === 1 ? '' : 's'} and ${stats.currentlyBorrowed} active item${stats.currentlyBorrowed === 1 ? '' : 's'} out right now.`;
    } else {
      summaryEl.textContent = `All caught up! ${stats.currentlyBorrowed} active item${stats.currentlyBorrowed === 1 ? '' : 's'} currently tracked with zero overdue.`;
    }

    // KPI Cards
    document.getElementById('statTotalLent').textContent = stats.totalLent;
    document.getElementById('statTotalLentSub').textContent =
      `${stats.activeLent} active · ${stats.totalLent - stats.activeLent} returned`;

    document.getElementById('statCurrentlyBorrowed').textContent = stats.currentlyBorrowed;
    document.getElementById('statCurrentlyBorrowedSub').textContent =
      `${stats.activeLent} lent out · ${stats.activeBorrowed} borrowed`;

    document.getElementById('statReturned').textContent = stats.returned;
    document.getElementById('statOverdue').textContent = stats.overdue;

    // Sidebar badges
    document.getElementById('navBadgeAll').textContent = stats.total;
    const overdueBadge = document.getElementById('navBadgeOverdue');
    overdueBadge.textContent = stats.overdue;
    overdueBadge.classList.toggle('hidden', stats.overdue === 0);

    // Needs Return Soon
    const dueSoonEl = document.getElementById('dueSoonList');
    const dueSoonItems = state.items
      .filter((item) => !item.returned)
      .sort((a, b) => (a.expectedReturnDate || '').localeCompare(b.expectedReturnDate || ''))
      .slice(0, 4);

    if (dueSoonItems.length === 0) {
      dueSoonEl.innerHTML = `
        <div class="empty-state empty-state-compact">
          <div class="empty-icon">${iconSvg('check-circle-2')}</div>
          <h4 class="empty-title">Nothing due soon</h4>
          <p class="empty-desc">Every lent and borrowed item has been returned.</p>
        </div>
      `;
    } else {
      dueSoonEl.innerHTML = dueSoonItems
        .map((item) => {
          const status = getItemStatus(item);
          const badgeClass = status === 'overdue' ? 'badge-overdue' : 'badge-pending';
          const preposition = item.type === 'lent' ? 'Lent to' : 'Borrowed from';
          return `
            <div class="due-soon-item">
              <div class="due-soon-main">
                <div class="category-badge-icon">${iconSvg(getCategoryIcon(item.category))}</div>
                <div style="min-width: 0;">
                  <div class="due-soon-title">${escapeHtml(item.name)}</div>
                  <div class="due-soon-meta">
                    <span>${preposition} <strong>${escapeHtml(item.person)}</strong></span>
                    <span class="badge ${badgeClass}">${escapeHtml(getDueBadgeText(item))}</span>
                  </div>
                </div>
              </div>
              <div class="due-soon-actions">
                <button class="btn btn-ghost btn-sm" type="button" data-action="remind" data-id="${escapeHtml(item.id)}" title="Generate Smart Reminder">
                  ${iconSvg('sparkles')}
                  <span>Remind</span>
                </button>
                <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-return" data-id="${escapeHtml(item.id)}" title="Mark as Returned">
                  ${iconSvg('check')}
                  <span>Returned</span>
                </button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Recent Activity
    renderActivityList(document.getElementById('recentActivityList'), 5);

    // Dashboard Tracked Items Preview (up to 6, prioritizing active/newest)
    const dashboardGrid = document.getElementById('dashboardItemsGrid');
    if (state.items.length === 0) {
      dashboardGrid.className = '';
      dashboardGrid.innerHTML = renderEmptyStateHtml({
        title: 'No items tracked yet',
        desc: 'Add your first lent or borrowed item to start tracking return dates.',
        showSampleButton: true
      });
    } else {
      const previewItems = [...state.items]
        .sort((a, b) => {
          if (a.returned !== b.returned) return a.returned ? 1 : -1;
          return (b.createdAt || 0) - (a.createdAt || 0);
        })
        .slice(0, 6);

      dashboardGrid.className = 'items-grid';
      dashboardGrid.innerHTML = previewItems.map(renderItemCardHtml).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Rendering: Item Card & Table
     ------------------------------------------------------------------------ */
  function renderStatusBadge(status) {
    if (status === 'returned') {
      return `<span class="badge badge-returned">${iconSvg('check-circle-2')} Returned</span>`;
    }
    if (status === 'overdue') {
      return `<span class="badge badge-overdue">${iconSvg('alert-circle')} Overdue</span>`;
    }
    return `<span class="badge badge-pending">${iconSvg('clock')} Pending</span>`;
  }

  function renderTypeBadge(type) {
    if (type === 'lent') {
      return `<span class="badge badge-lent">${iconSvg('arrow-up-right')} I Lent It</span>`;
    }
    return `<span class="badge badge-borrowed">${iconSvg('arrow-down-left')} I Borrowed It</span>`;
  }

  function renderItemCardHtml(item) {
    const status = getItemStatus(item);
    const isOverdue = status === 'overdue';
    const preposition = item.type === 'lent' ? 'Lent to' : 'Borrowed from';

    return `
      <article class="item-card ${isOverdue ? 'is-overdue' : ''}" data-item-id="${escapeHtml(item.id)}">
        <div class="item-card-header">
          <div class="item-card-identity">
            <div class="category-badge-icon">${iconSvg(getCategoryIcon(item.category))}</div>
            <div style="min-width: 0;">
              <h4 class="item-card-title">${escapeHtml(item.name)}</h4>
              <div class="item-card-person">
                ${iconSvg('user')}
                <span>${preposition} <strong>${escapeHtml(item.person)}</strong></span>
              </div>
            </div>
          </div>
          ${renderStatusBadge(status)}
        </div>

        <div class="item-badges">
          ${renderTypeBadge(item.type)}
          <span class="badge badge-category">${escapeHtml(item.category)}</span>
        </div>

        <div class="item-dates-box">
          <div>
            <div class="date-col-label">${item.type === 'lent' ? 'Date Lent' : 'Date Borrowed'}</div>
            <div class="date-col-value">${escapeHtml(formatDisplayDate(item.dateLent))}</div>
          </div>
          <div>
            <div class="date-col-label">Expected Return</div>
            <div class="date-col-value ${isOverdue ? 'overdue-text' : ''}">
              ${escapeHtml(formatDisplayDate(item.expectedReturnDate))}
            </div>
          </div>
        </div>

        ${item.notes ? `<p class="item-notes">${escapeHtml(item.notes)}</p>` : ''}

        <div class="item-card-actions">
          ${
            item.returned
              ? `<button class="btn btn-secondary btn-sm" type="button" data-action="toggle-return" data-id="${escapeHtml(item.id)}">
                   ${iconSvg('rotate-ccw')}
                   <span>Mark Pending</span>
                 </button>`
              : `<button class="btn btn-primary btn-sm" type="button" data-action="toggle-return" data-id="${escapeHtml(item.id)}">
                   ${iconSvg('check')}
                   <span>Mark Returned</span>
                 </button>`
          }

          <div class="item-card-secondary-actions">
            <button class="icon-btn" type="button" data-action="remind" data-id="${escapeHtml(item.id)}" title="Smart Reminder" aria-label="Generate reminder for ${escapeHtml(item.name)}">
              ${iconSvg('sparkles')}
            </button>
            <button class="icon-btn" type="button" data-action="edit" data-id="${escapeHtml(item.id)}" title="Edit Item" aria-label="Edit ${escapeHtml(item.name)}">
              ${iconSvg('edit-3')}
            </button>
            <button class="icon-btn" type="button" data-action="delete" data-id="${escapeHtml(item.id)}" title="Delete Item" aria-label="Delete ${escapeHtml(item.name)}">
              ${iconSvg('trash-2')}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderItemsTableHtml(items) {
    const rows = items
      .map((item) => {
        const status = getItemStatus(item);
        const isOverdue = status === 'overdue';
        return `
          <tr>
            <td>
              <div class="table-item-name">${escapeHtml(item.name)}</div>
              ${item.notes ? `<div class="table-item-note" title="${escapeHtml(item.notes)}">${escapeHtml(item.notes)}</div>` : ''}
            </td>
            <td><span class="badge badge-category">${escapeHtml(item.category)}</span></td>
            <td><strong>${escapeHtml(item.person)}</strong></td>
            <td>${renderTypeBadge(item.type)}</td>
            <td>${escapeHtml(formatDisplayDate(item.dateLent))}</td>
            <td class="${isOverdue ? 'overdue-text' : ''}">
              <strong>${escapeHtml(formatDisplayDate(item.expectedReturnDate))}</strong>
            </td>
            <td>${renderStatusBadge(status)}</td>
            <td>
              <div class="table-actions">
                <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-return" data-id="${escapeHtml(item.id)}" title="${item.returned ? 'Reopen item' : 'Mark as Returned'}">
                  ${iconSvg(item.returned ? 'rotate-ccw' : 'check')}
                  <span>${item.returned ? 'Reopen' : 'Return'}</span>
                </button>
                <button class="icon-btn" type="button" data-action="remind" data-id="${escapeHtml(item.id)}" title="Smart Reminder">
                  ${iconSvg('sparkles')}
                </button>
                <button class="icon-btn" type="button" data-action="edit" data-id="${escapeHtml(item.id)}" title="Edit Item">
                  ${iconSvg('edit-3')}
                </button>
                <button class="icon-btn" type="button" data-action="delete" data-id="${escapeHtml(item.id)}" title="Delete Item">
                  ${iconSvg('trash-2')}
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="table-wrapper">
        <table class="items-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Person</th>
              <th>Type</th>
              <th>Lent / Borrowed</th>
              <th>Expected Return</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderEmptyStateHtml({ title, desc, showClearFilters = false, showSampleButton = false }) {
    return `
      <div class="empty-state">
        <div class="empty-icon">${iconSvg('inbox')}</div>
        <h3 class="empty-title">${escapeHtml(title)}</h3>
        <p class="empty-desc">${escapeHtml(desc)}</p>
        <div class="empty-actions">
          ${
            showClearFilters
              ? `<button class="btn btn-secondary" type="button" data-action="reset-filters">
                   ${iconSvg('refresh-cw')}
                   <span>Clear Filters</span>
                 </button>`
              : ''
          }
          <button class="btn btn-primary" type="button" data-action="open-add">
            ${iconSvg('plus')}
            <span>Add Item</span>
          </button>
          ${
            showSampleButton
              ? `<button class="btn btn-secondary" type="button" data-action="load-samples">
                   ${iconSvg('sparkles')}
                   <span>Load Sample Data</span>
                 </button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Rendering: All Items View
     ------------------------------------------------------------------------ */
  function renderItemsView() {
    const stats = computeStats();

    // Sync filter pill active states & counts
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      const f = pill.getAttribute('data-filter');
      pill.classList.toggle('active', f === state.filter);
    });

    const countMap = {
      all: stats.total,
      lent: stats.totalLent,
      borrowed: stats.borrowedTotal,
      returned: stats.returned,
      overdue: stats.overdue
    };
    Object.entries(countMap).forEach(([key, val]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) el.textContent = val;
    });

    // Sync inputs
    const itemsSearch = document.getElementById('itemsSearchInput');
    const globalSearch = document.getElementById('globalSearchInput');
    if (itemsSearch.value !== state.searchQuery) itemsSearch.value = state.searchQuery;
    if (globalSearch.value !== state.searchQuery) globalSearch.value = state.searchQuery;
    document
      .getElementById('clearGlobalSearchBtn')
      .classList.toggle('hidden', !state.searchQuery);

    document.getElementById('categoryFilterSelect').value = state.categoryFilter;
    document.getElementById('sortSelect').value = state.sortBy;

    document
      .getElementById('viewModeCardsBtn')
      .classList.toggle('active', state.viewMode === 'cards');
    document
      .getElementById('viewModeTableBtn')
      .classList.toggle('active', state.viewMode === 'table');

    const filtered = getFilteredItems();
    const metaEl = document.getElementById('itemsResultsMeta');
    metaEl.textContent = `Showing ${filtered.length} of ${state.items.length} item${state.items.length === 1 ? '' : 's'}`;

    const container = document.getElementById('itemsContainer');

    if (state.items.length === 0) {
      container.innerHTML = renderEmptyStateHtml({
        title: 'Your BorrowBox is empty',
        desc: 'Start tracking items you lend to or borrow from friends, classmates, and roommates.',
        showSampleButton: true
      });
      return;
    }

    if (filtered.length === 0) {
      container.innerHTML = renderEmptyStateHtml({
        title: 'No matching items found',
        desc: 'Try adjusting your search query, status filter, or category filter.',
        showClearFilters: true
      });
      return;
    }

    if (state.viewMode === 'table') {
      container.innerHTML = renderItemsTableHtml(filtered);
    } else {
      container.innerHTML = `<div class="items-grid">${filtered.map(renderItemCardHtml).join('')}</div>`;
    }
  }

  /* ------------------------------------------------------------------------
     Rendering: Smart Reminder Generator
     ------------------------------------------------------------------------ */
  function generateReminderMessage(item, tone) {
    if (!item) return '';
    const dueStr = formatDisplayDate(item.expectedReturnDate);
    const status = getItemStatus(item);
    const daysOverdue = Math.max(0, getDaysDiff(item.expectedReturnDate, getTodayISO()));

    if (status === 'returned') {
      if (tone === 'urgent') {
        return `Hi ${item.person}, confirming that the ${item.name} has been marked as returned as of ${formatDisplayDate(item.returnedAt || getTodayISO())}. Thank you!`;
      }
      if (tone === 'polite') {
        return `Hello ${item.person}, thank you for returning the ${item.name}! Really appreciate you taking good care of it.`;
      }
      return `Hey ${item.person}! Just wanted to say thanks again for returning the ${item.name}. Appreciate it!`;
    }

    if (item.type === 'borrowed') {
      if (tone === 'urgent') {
        return `Hi ${item.person}, I still have your ${item.name} (expected return: ${dueStr}). Let's coordinate a drop-off today or tomorrow so I can return it promptly!`;
      }
      if (tone === 'polite') {
        return `Hello ${item.person}, I hope you're doing well. I wanted to follow up regarding the ${item.name} I borrowed from you, which is due on ${dueStr}. Please let me know a convenient time for me to return it.`;
      }
      return `Hey ${item.person}! Just checking in about the ${item.name} I borrowed from you (due ${dueStr}). I'll make sure to return it soon—let me know when works best!`;
    }

    // Default: I Lent It
    if (tone === 'urgent') {
      const overdueNote =
        status === 'overdue'
          ? ` It's now ${daysOverdue} day${daysOverdue === 1 ? '' : 's'} past the ${dueStr} return date.`
          : ` The expected return date is ${dueStr}.`;
      return `Hi ${item.person}, I need my ${item.name} back as soon as possible.${overdueNote} Could you please return it today or let me know when I can pick it up?`;
    }

    if (tone === 'polite') {
      const dateClause =
        status === 'overdue'
          ? `which was due on ${dueStr}`
          : `with an expected return date of ${dueStr}`;
      return `Hello ${item.person}, I hope you're having a great week. This is a gentle reminder about my ${item.name} that I lent you, ${dateClause}. Whenever you're done using it, could you please return it? Thank you!`;
    }

    // Friendly
    const friendlyDue =
      status === 'overdue'
        ? ` (it was due around ${dueStr})`
        : ` (due around ${dueStr})`;
    return `Hey ${item.person}! Just a quick reminder that I lent you my ${item.name}${friendlyDue}. Could you please return it when you get a chance? Thanks!`;
  }

  function renderRemindersView() {
    const listEl = document.getElementById('reminderItemList');
    const selectedInfoEl = document.getElementById('reminderSelectedInfo');
    const textarea = document.getElementById('reminderMessageTextarea');

    if (state.items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state empty-state-compact">
          <div class="empty-icon">${iconSvg('sparkles')}</div>
          <h4 class="empty-title">No items available</h4>
          <p class="empty-desc">Add an item first to generate smart reminders.</p>
        </div>
      `;
      selectedInfoEl.innerHTML =
        '<p class="panel-subtitle" style="margin:0;">No item selected.</p>';
      textarea.value = '';
      return;
    }

    // Ensure a valid item is selected (prefer overdue/pending items first)
    const sortedForPicker = [...state.items].sort((a, b) => {
      if (a.returned !== b.returned) return a.returned ? 1 : -1;
      return (a.expectedReturnDate || '').localeCompare(b.expectedReturnDate || '');
    });

    if (
      !state.selectedReminderItemId ||
      !state.items.some((i) => i.id === state.selectedReminderItemId)
    ) {
      state.selectedReminderItemId = sortedForPicker[0].id;
    }

    const selectedItem = state.items.find((i) => i.id === state.selectedReminderItemId);

    listEl.innerHTML = sortedForPicker
      .map((item) => {
        const isSelected = item.id === selectedItem.id;
        const status = getItemStatus(item);
        const dir = item.type === 'lent' ? 'Lent to' : 'Borrowed from';
        return `
          <button class="reminder-pick-card ${isSelected ? 'selected' : ''}" type="button" data-pick-reminder="${escapeHtml(item.id)}">
            <div style="min-width:0;">
              <div class="reminder-pick-name">${escapeHtml(item.name)}</div>
              <div class="reminder-pick-sub">${dir} ${escapeHtml(item.person)} · Due ${escapeHtml(formatDisplayDate(item.expectedReturnDate))}</div>
            </div>
            ${renderStatusBadge(status)}
          </button>
        `;
      })
      .join('');

    const status = getItemStatus(selectedItem);
    const dirLabel = selectedItem.type === 'lent' ? 'Lent to' : 'Borrowed from';
    selectedInfoEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:0.98rem;">${escapeHtml(selectedItem.name)}</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">
            ${dirLabel} <strong>${escapeHtml(selectedItem.person)}</strong> · Expected return: ${escapeHtml(formatDisplayDate(selectedItem.expectedReturnDate))}
          </div>
        </div>
        ${renderStatusBadge(status)}
      </div>
    `;

    document.querySelectorAll('.tone-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tone') === state.reminderTone);
    });

    textarea.value = generateReminderMessage(selectedItem, state.reminderTone);
  }

  /* ------------------------------------------------------------------------
     Rendering: Activity Log
     ------------------------------------------------------------------------ */
  function renderActivityList(container, limit = null) {
    const entries = limit ? state.activity.slice(0, limit) : state.activity;

    if (entries.length === 0) {
      container.innerHTML = `
        <div class="empty-state empty-state-compact">
          <div class="empty-icon">${iconSvg('history')}</div>
          <h4 class="empty-title">No activity recorded</h4>
          <p class="empty-desc">Actions like adding, updating, or returning items appear here.</p>
        </div>
      `;
      return;
    }

    const iconMap = {
      add: { icon: 'plus', cls: 'activity-dot-add' },
      return: { icon: 'check', cls: 'activity-dot-return' },
      edit: { icon: 'edit-3', cls: 'activity-dot-edit' },
      delete: { icon: 'trash-2', cls: 'activity-dot-delete' }
    };

    container.innerHTML = entries
      .map((entry) => {
        const meta = iconMap[entry.action] || iconMap.add;
        return `
          <div class="activity-row">
            <div class="activity-dot ${meta.cls}">${iconSvg(meta.icon)}</div>
            <div class="activity-content">
              <div class="activity-text">${escapeHtml(entry.message)}</div>
              <div class="activity-time">${escapeHtml(formatRelativeTime(entry.timestamp))}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderDashboard();
    renderItemsView();
    renderRemindersView();
    renderActivityList(document.getElementById('fullActivityList'));
  }

  /* ------------------------------------------------------------------------
     CRUD Operations & Modals
     ------------------------------------------------------------------------ */
  function openItemModal(editItemId = null) {
    const modal = document.getElementById('itemModal');
    const titleEl = document.getElementById('itemModalTitle');
    const submitTextEl = document.getElementById('submitItemBtnText');
    const form = document.getElementById('itemForm');
    form.reset();
    clearFormErrors();

    if (editItemId) {
      const item = state.items.find((i) => i.id === editItemId);
      if (!item) return;

      titleEl.textContent = 'Edit Item';
      submitTextEl.textContent = 'Update Item';
      document.getElementById('itemIdInput').value = item.id;
      document.getElementById('itemNameInput').value = item.name;
      document.getElementById('itemCategoryInput').value = item.category;
      document.getElementById('personNameInput').value = item.person;
      document.getElementById('dateLentInput').value = item.dateLent;
      document.getElementById('returnDateInput').value = item.expectedReturnDate;
      document.getElementById('itemNotesInput').value = item.notes || '';

      const radio = form.querySelector(`input[name="itemType"][value="${item.type}"]`);
      if (radio) radio.checked = true;
    } else {
      titleEl.textContent = 'Add Tracked Item';
      submitTextEl.textContent = 'Save Item';
      document.getElementById('itemIdInput').value = '';
      document.getElementById('dateLentInput').value = getTodayISO();
      document.getElementById('returnDateInput').value = daysFromTodayISO(7);
      const lentRadio = form.querySelector('input[name="itemType"][value="lent"]');
      if (lentRadio) lentRadio.checked = true;
    }

    modal.classList.remove('hidden');
    setTimeout(() => document.getElementById('itemNameInput').focus(), 40);
  }

  function closeItemModal() {
    document.getElementById('itemModal').classList.add('hidden');
  }

  function clearFormErrors() {
    ['itemNameError', 'personNameError', 'dateLentError', 'returnDateError'].forEach((id) => {
      document.getElementById(id).classList.add('hidden');
    });
  }

  function handleItemFormSubmit(e) {
    e.preventDefault();
    clearFormErrors();

    const id = document.getElementById('itemIdInput').value.trim();
    const name = document.getElementById('itemNameInput').value.trim();
    const category = document.getElementById('itemCategoryInput').value;
    const person = document.getElementById('personNameInput').value.trim();
    const type = document.querySelector('input[name="itemType"]:checked')?.value || 'lent';
    const dateLent = document.getElementById('dateLentInput').value;
    const expectedReturnDate = document.getElementById('returnDateInput').value;
    const notes = document.getElementById('itemNotesInput').value.trim();

    let hasError = false;
    if (!name) {
      document.getElementById('itemNameError').classList.remove('hidden');
      hasError = true;
    }
    if (!person) {
      document.getElementById('personNameError').classList.remove('hidden');
      hasError = true;
    }
    if (!dateLent) {
      document.getElementById('dateLentError').classList.remove('hidden');
      hasError = true;
    }
    if (!expectedReturnDate) {
      document.getElementById('returnDateError').textContent = 'Please choose an expected return date.';
      document.getElementById('returnDateError').classList.remove('hidden');
      hasError = true;
    } else if (dateLent && expectedReturnDate < dateLent) {
      document.getElementById('returnDateError').textContent =
        'Return date cannot be earlier than the lending/borrowing date.';
      document.getElementById('returnDateError').classList.remove('hidden');
      hasError = true;
    }

    if (hasError) return;

    if (id) {
      const idx = state.items.findIndex((i) => i.id === id);
      if (idx !== -1) {
        state.items[idx] = {
          ...state.items[idx],
          name,
          category,
          person,
          type,
          dateLent,
          expectedReturnDate,
          notes
        };
        saveItems();
        logActivity('edit', `Updated "${name}" (${person})`);
        showToast(`Updated "${name}"`);
      }
    } else {
      const newItem = {
        id: generateId(),
        name,
        category,
        person,
        type,
        dateLent,
        expectedReturnDate,
        notes,
        returned: false,
        returnedAt: null,
        createdAt: Date.now()
      };
      state.items.unshift(newItem);
      saveItems();
      const verb = type === 'lent' ? `Lent ${name} to ${person}` : `Borrowed ${name} from ${person}`;
      logActivity('add', verb);
      showToast(`Added "${name}" to BorrowBox`);
    }

    closeItemModal();
    renderAll();
  }

  function toggleItemReturn(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;

    item.returned = !item.returned;
    item.returnedAt = item.returned ? getTodayISO() : null;
    saveItems();

    if (item.returned) {
      logActivity('return', `Marked "${item.name}" (${item.person}) as returned`);
      showToast(`Marked "${item.name}" as returned`);
    } else {
      logActivity('edit', `Reopened "${item.name}" (${item.person}) as pending`);
      showToast(`Reopened "${item.name}"`, 'info');
    }
    renderAll();
  }

  function openDeleteModal(itemId) {
    const item = state.items.find((i) => i.id === itemId);
    if (!item) return;
    state.pendingDeleteId = itemId;
    document.getElementById('deleteModalMessage').textContent =
      `Are you sure you want to delete "${item.name}" (${item.person})? This action cannot be undone.`;
    document.getElementById('deleteModal').classList.remove('hidden');
  }

  function closeDeleteModal() {
    state.pendingDeleteId = null;
    document.getElementById('deleteModal').classList.add('hidden');
  }

  function confirmDeleteItem() {
    if (!state.pendingDeleteId) return;
    const item = state.items.find((i) => i.id === state.pendingDeleteId);
    state.items = state.items.filter((i) => i.id !== state.pendingDeleteId);
    if (state.selectedReminderItemId === state.pendingDeleteId) {
      state.selectedReminderItemId = null;
    }
    saveItems();

    if (item) {
      logActivity('delete', `Deleted "${item.name}" (${item.person})`);
      showToast(`Deleted "${item.name}"`, 'warning');
    }
    closeDeleteModal();
    renderAll();
  }

  async function copyReminderToClipboard() {
    const textarea = document.getElementById('reminderMessageTextarea');
    const text = textarea.value.trim();
    if (!text) {
      showToast('Select an item first to copy a reminder', 'warning');
      return;
    }

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      window.getSelection()?.removeAllRanges();
    }

    if (copied) {
      const btnText = document.getElementById('copyReminderBtnText');
      btnText.textContent = 'Copied!';
      showToast('Reminder copied to clipboard!');
      setTimeout(() => {
        btnText.textContent = 'Copy Message';
      }, 1800);
    } else {
      showToast('Could not access clipboard. Please copy manually.', 'warning');
    }
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar navigation & view triggers
    document.addEventListener('click', (e) => {
      const navTrigger = e.target.closest('[data-nav]');
      if (navTrigger) {
        e.preventDefault();
        const target = navTrigger.getAttribute('data-nav');
        if (target === 'items') {
          state.filter = 'all';
        }
        navigateTo(target);
        return;
      }

      const statTrigger = e.target.closest('[data-stat-filter]');
      if (statTrigger) {
        const filter = statTrigger.getAttribute('data-stat-filter');
        if (filter === 'borrowed') {
          state.filter = 'all';
          state.sortBy = 'return-date';
          navigateTo('items', { filter: 'all' });
        } else {
          navigateTo('items', { filter });
        }
        return;
      }

      const filterPill = e.target.closest('.filter-pill');
      if (filterPill) {
        state.filter = filterPill.getAttribute('data-filter');
        if (state.currentView === 'items') {
          updateViewChrome(state.filter === 'overdue' ? 'overdue' : 'items');
        }
        renderItemsView();
        return;
      }

      const pickReminder = e.target.closest('[data-pick-reminder]');
      if (pickReminder) {
        state.selectedReminderItemId = pickReminder.getAttribute('data-pick-reminder');
        renderRemindersView();
        return;
      }

      const toneBtn = e.target.closest('.tone-btn');
      if (toneBtn) {
        state.reminderTone = toneBtn.getAttribute('data-tone');
        renderRemindersView();
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        const action = actionBtn.getAttribute('data-action');
        const id = actionBtn.getAttribute('data-id');

        if (action === 'toggle-return') toggleItemReturn(id);
        else if (action === 'edit') openItemModal(id);
        else if (action === 'delete') openDeleteModal(id);
        else if (action === 'remind') {
          state.selectedReminderItemId = id;
          navigateTo('reminders');
        } else if (action === 'open-add') {
          openItemModal();
        } else if (action === 'reset-filters') {
          state.filter = 'all';
          state.categoryFilter = 'all';
          state.searchQuery = '';
          renderItemsView();
        } else if (action === 'load-samples') {
          const { sampleItems, sampleActivity } = createSampleData();
          state.items = sampleItems;
          state.activity = sampleActivity;
          saveItems();
          saveActivity();
          showToast('Sample items loaded!');
          renderAll();
        }
      }
    });

    // Mobile Sidebar
    document.getElementById('openSidebarBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Theme Toggles
    document.getElementById('sidebarThemeToggle').addEventListener('click', toggleTheme);
    document.getElementById('headerThemeToggle').addEventListener('click', toggleTheme);

    // Add Item Triggers
    document.getElementById('addItemTopBtn').addEventListener('click', () => openItemModal());
    document.getElementById('addItemHeroBtn').addEventListener('click', () => openItemModal());
    document
      .getElementById('openReminderHeroBtn')
      .addEventListener('click', () => navigateTo('reminders'));

    // Item Modal Controls
    document.getElementById('closeItemModalBtn').addEventListener('click', closeItemModal);
    document.getElementById('cancelItemModalBtn').addEventListener('click', closeItemModal);
    document.getElementById('itemForm').addEventListener('submit', handleItemFormSubmit);
    document.getElementById('itemModal').addEventListener('click', (e) => {
      if (e.target.id === 'itemModal') closeItemModal();
    });

    // Delete Modal Controls
    document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);
    document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDeleteItem);
    document.getElementById('deleteModal').addEventListener('click', (e) => {
      if (e.target.id === 'deleteModal') closeDeleteModal();
    });

    // Search Inputs (Global + Inline synced)
    const globalSearch = document.getElementById('globalSearchInput');
    const itemsSearch = document.getElementById('itemsSearchInput');

    globalSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      if (state.currentView !== 'items' && state.searchQuery.trim().length > 0) {
        state.currentView = 'items';
        state.filter = 'all';
        document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
        document.getElementById('view-items').classList.add('active');
        document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-nav') === 'items');
        });
        updateViewChrome('items');
      }
      renderItemsView();
    });

    document.getElementById('clearGlobalSearchBtn').addEventListener('click', () => {
      state.searchQuery = '';
      renderItemsView();
      globalSearch.focus();
    });

    itemsSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderItemsView();
    });

    // Category & Sort
    document.getElementById('categoryFilterSelect').addEventListener('change', (e) => {
      state.categoryFilter = e.target.value;
      renderItemsView();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderItemsView();
    });

    // View Mode Toggle
    document.getElementById('viewModeCardsBtn').addEventListener('click', () => {
      state.viewMode = 'cards';
      localStorage.setItem(STORAGE_KEYS.viewMode, 'cards');
      renderItemsView();
    });

    document.getElementById('viewModeTableBtn').addEventListener('click', () => {
      state.viewMode = 'table';
      localStorage.setItem(STORAGE_KEYS.viewMode, 'table');
      renderItemsView();
    });

    // Smart Reminder Actions
    document.getElementById('regenerateReminderBtn').addEventListener('click', () => {
      renderRemindersView();
      showToast('Reminder text refreshed', 'info');
    });
    document.getElementById('copyReminderBtn').addEventListener('click', copyReminderToClipboard);

    // Clear Activity Log
    document.getElementById('clearActivityBtn').addEventListener('click', () => {
      state.activity = [];
      saveActivity();
      renderAll();
      showToast('Activity log cleared', 'info');
    });

    // Escape key closes modals/sidebar
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeItemModal();
        closeDeleteModal();
        closeMobileSidebar();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateIcons();
    loadState();
    bindEvents();
    renderAll();
  });
})();
