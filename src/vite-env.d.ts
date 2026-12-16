/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_IMAGE_SOURCE?: 'remote' | 'local'
  readonly VITE_API_BASE_URL?: string
  readonly VITE_MAP_EMBED_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
