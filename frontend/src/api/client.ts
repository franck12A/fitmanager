import axios from 'axios';

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}

interface ImportMetaWithEnv extends ImportMeta {
  readonly env: ImportMetaEnv;
}

export const apiClient = axios.create({
  baseURL: (import.meta as ImportMetaWithEnv).env.VITE_API_URL || 'http://localhost:8080',
  timeout: 10000,
});
