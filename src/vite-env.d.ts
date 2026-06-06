/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BRAND_NAME: string;
  readonly VITE_BRAND_SHORT_NAME: string;
  readonly VITE_BRAND_TAGLINE: string;
  readonly VITE_WHATSAPP: string;
  readonly VITE_PHONE: string;
  readonly VITE_EMAIL: string;
  readonly VITE_ADDRESS: string;
  readonly VITE_SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
