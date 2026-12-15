/**
 * Preferencia de idioma como store externo (useSyncExternalStore).
 * El servidor siempre renderiza ES; el cliente corrige tras hidratar sin errores de mismatch.
 * El script inline de index.html ya aplica `lang` antes del primer paint.
 */
import { useSyncExternalStore } from 'react';
import type { Lang } from '../data/content';

function createStore<T>(read: () => T, server: T) {
  const listeners = new Set<() => void>();
  return {
    subscribe(cb: () => void) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    get: read,
    server: () => server,
    emit() {
      listeners.forEach((l) => l());
    },
  };
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado: sin persistencia */
  }
}

/* ---------- Idioma ---------- */
const langStore = createStore<Lang>(
  () => (document.documentElement.lang === 'en' ? 'en' : 'es'),
  'es',
);

export function setLang(lang: Lang) {
  const root = document.documentElement;
  root.lang = lang;
  save('lang', lang);
  langStore.emit();
}

export function useLang() {
  return useSyncExternalStore(langStore.subscribe, langStore.get, langStore.server);
}

/* ---------- Pausa de animaciones (WCAG 2.2.2: todo lo que se mueve más de 5 s se puede parar) ---------- */
export const isPaused = () => document.documentElement.hasAttribute('data-paused');
const pausedStore = createStore<boolean>(isPaused, false);

export function setPaused(paused: boolean) {
  document.documentElement.toggleAttribute('data-paused', paused);
  save('paused', paused ? '1' : '');
  pausedStore.emit();
  dispatchEvent(new Event('motionpause'));
}

export function usePaused() {
  return useSyncExternalStore(pausedStore.subscribe, pausedStore.get, pausedStore.server);
}
