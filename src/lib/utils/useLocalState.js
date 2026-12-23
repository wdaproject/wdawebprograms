'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { readStorage, writeStorage } from './storage';

const listenersByKey = new Map();

function getKeyListeners(key) {
  let set = listenersByKey.get(key);
  if (!set) {
    set = new Set();
    listenersByKey.set(key, set);
  }
  return set;
}

function notifyKey(key) {
  const set = listenersByKey.get(key);
  if (!set) return;
  set.forEach((listener) => listener());
}

/**
 * Hydration-safe localStorage state hook backed by useSyncExternalStore.
 * Avoids cascading renders from calling setState inside useEffect.
 */
export function useLocalState(key, fallbackValue) {
  const rawFallback = JSON.stringify(fallbackValue);

  const subscribe = useCallback(
    (callback) => {
      const set = getKeyListeners(key);
      set.add(callback);

      const onStorage = (event) => {
        if (event.key === key) callback();
      };
      window.addEventListener('storage', onStorage);

      return () => {
        set.delete(callback);
        window.removeEventListener('storage', onStorage);
      };
    },
    [key],
  );

  const getSnapshot = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? rawFallback : raw;
    } catch {
      return rawFallback;
    }
  }, [key, rawFallback]);

  const getServerSnapshot = useCallback(() => rawFallback, [rawFallback]);

  const rawValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  let value = fallbackValue;
  try {
    value = JSON.parse(rawValue);
  } catch {
    value = fallbackValue;
  }

  const setValue = useCallback(
    (updater) => {
      const current = readStorage(key, fallbackValue);
      const next = typeof updater === 'function' ? updater(current) : updater;
      writeStorage(key, next);
      notifyKey(key);
    },
    [key, fallbackValue],
  );

  return [value, setValue];
}
