const EVENT = "tingle:privacy-preferences";

/** Pede ao aviso que reabra; `trigger` recebe o foco de volta depois da escolha. */
export function openPrivacyPreferences(trigger: HTMLElement) {
  window.dispatchEvent(new CustomEvent<HTMLElement>(EVENT, { detail: trigger }));
}

export function onOpenPrivacyPreferences(handler: (trigger: HTMLElement) => void): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<HTMLElement>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
