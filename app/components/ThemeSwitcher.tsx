'use client';

import { useSyncExternalStore } from 'react';
import { Printer } from 'lucide-react';

type ThemeMode = 'light' | 'dark' | 'auto';

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'auto', label: 'Auto' },
];

const THEME_EVENT = 'me-theme-change';

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('me-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'auto';
  } catch {
    return 'auto';
  }
}

function getServerThemeSnapshot(): ThemeMode {
  return 'auto';
}

export function ThemeSwitcher() {
  const mode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  function applyTheme(next: ThemeMode) {
    if (next === 'light' || next === 'dark') {
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem('me-theme', next);
      } catch {}
    } else {
      document.documentElement.removeAttribute('data-theme');
      try {
        window.localStorage.removeItem('me-theme');
      } catch {}
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div
      className="no-print inline-flex items-center gap-[2px] p-[2px] bg-card border border-line rounded-[4px]"
      role="group"
      aria-label="Color Theme"
    >
      {THEME_OPTIONS.map((option) => {
        const active = mode === option.value;
        return (
          <button
            key={option.value}
            type="button"
            data-theme-option={option.value}
            aria-pressed={active}
            onClick={() => applyTheme(option.value)}
            className={`px-2 py-1 text-[12px] font-semibold leading-none rounded-[2px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-1 ${
              active
                ? 'bg-brand text-brand-fg'
                : 'bg-transparent text-muted-fg hover:text-fg'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="me-btn-secondary no-print gap-2"
    >
      <Printer className="w-4 h-4" />
      Print / Save PDF
    </button>
  );
}
