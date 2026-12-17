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

export interface KoalaFilesystemPlugin {
  selectDir(): Promise<{ path: string | null }>;

  getFlatRecordingsList(): Promise<{ files: FileResult[] }>;
}

const KoalaFilesystem = registerPlugin<KoalaFilesystemPlugin>('KoalaFilesystem', {
  web: import('./koala-filesystem.web.plugin').then((m) => new m.default()),
  tauri: import('./koala-filesystem.tauri.plugin').then((m) => new m.default()),
});

export default KoalaFilesystem;
