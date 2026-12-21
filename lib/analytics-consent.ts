/**
 * Escolha da pessoa sobre a medição de visitas, guardada só no navegador dela.
 * "unavailable": o navegador bloqueia o armazenamento; sem onde guardar a escolha, não medimos nem perguntamos.
 */
export type ConsentChoice = "granted" | "denied";
export type ConsentState = ConsentChoice | "pending" | "unavailable";

const STORAGE_KEY = "tingle-analytics-consent";
/** Suba quando mudar o que é medido: a escolha antiga deixa de valer e a pergunta volta. */
const CONSENT_VERSION = 1;

const listeners = new Set<() => void>();
let cached: ConsentState | undefined;

function readFromStorage(): ConsentState {
  try {
    const probe = `${STORAGE_KEY}-probe`;
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return "pending";
    return parseChoice(raw);
  } catch {
    return "unavailable";
  }
}

function parseChoice(raw: string): ConsentState {
  try {
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null) return "pending";
    const { version, choice } = saved as { version?: unknown; choice?: unknown };
    if (version !== CONSENT_VERSION) return "pending";
    return choice === "granted" || choice === "denied" ? choice : "pending";
  } catch {
    return "pending";
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  // Escolha feita em outra aba (key nula: armazenamento limpo por inteiro).
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  cached = undefined;
  notify();
}

export function getConsent(): ConsentState {
  cached ??= readFromStorage();
  return cached;
}

export function setConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: CONSENT_VERSION, choice, date: new Date().toISOString() }),
    );
    cached = choice;
  } catch {
    cached = "unavailable";
  }
  notify();
}

export function subscribeConsent(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}
