export {};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: {
      (
        command: "config" | "consent" | "event" | "js",
        targetOrDate: string | Date,
        params?: Record<string, unknown>
      ): void;
      (command: "set", params: Record<string, unknown>): void;
    };
  }
}
