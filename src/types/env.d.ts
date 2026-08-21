interface ImportMetaEnv {
  PUBLIC_API_BASE_URL: string;
  PUBLIC_API_PASS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface RsbuildTypeOptions {
  strictImportMetaEnv: true;
}
