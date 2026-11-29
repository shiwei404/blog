/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_GITHUB_URL?: string;
  readonly PUBLIC_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
