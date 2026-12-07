/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ASSISTANT_LIVE?: string;
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  /** Loading screen in index.html; finish() resolves when it starts lifting. */
  __loader?: { finish(): Promise<void> };
}
