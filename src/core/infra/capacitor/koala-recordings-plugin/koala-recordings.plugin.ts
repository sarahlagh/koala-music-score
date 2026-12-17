import { registerPlugin } from '@capacitor/core';

export type FileResult = {
  name: string;
  extension: string;
  uri: string;
  createdAt: number;
  updatedAt: number;
  size: number;
  hash: string;
};

export type PluginResult = {
  status: boolean;
};

export interface KoalaRecordingsPlugin {
  selectDir(data: { force?: boolean }): Promise<{ path: string | null }>;

  getFlatRecordingsList(): Promise<{ files: FileResult[] }>;
}

const KoalaRecordingsManager = registerPlugin<KoalaRecordingsPlugin>('KoalaFilesystem', {
  web: import('./koala-recordings.web.plugin').then((m) => new m.default()),
  tauri: import('./koala-recordings.tauri.plugin').then((m) => new m.default()),
});

export default KoalaRecordingsManager;
