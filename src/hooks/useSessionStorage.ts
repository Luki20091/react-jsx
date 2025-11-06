import { useEffect, useState } from 'react';

function safeParse<T>(value: string | null, fallback: T): T {
  try {
    if (value === null || value === undefined) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function useSessionStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    const raw = typeof window !== 'undefined' ? window.sessionStorage.getItem(key) : null;
    return raw !== null ? safeParse<T>(raw, initialValue) : initialValue;
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [key, state]);

  return [state, setState] as const;
}
