import { registerPlugin } from '@capacitor/core';

export type FileResult = {
  filename: string;
  uri: string;
  createdAt: number;
  updatedAt: number;
  size: number;
  hash: string;
};

export interface KoalaRecordingsPlugin {
  selectDir(): Promise<{ path: string | null }>;

  getFlatRecordingsList(data: { path: string; allowedExtensions: string[] }): Promise<{ files: FileResult[] }>;

  readFile(data: { uri: string }): Promise<{ data?: string }>;
}

const KoalaRecordingsManager = registerPlugin<KoalaRecordingsPlugin>('KoalaRecordingsManager', {
  web: import('./koala-recordings.web.plugin').then((m) => new m.default()),
  tauri: import('./koala-recordings.tauri.plugin').then((m) => new m.default()),
});

export default KoalaRecordingsManager;
