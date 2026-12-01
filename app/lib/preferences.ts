const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function readPreference(key: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;

  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writePreference(key: string, value: string) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Almacenamiento no disponible (modo privado o permisos)
  }

  emit();
}

export function subscribePreferences(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function subscribeNever() {
  return () => {};
}
