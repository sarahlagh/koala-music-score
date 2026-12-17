import { registerPlugin } from '@capacitor/core';

export type FileResult = {
  name: string;
  uri: string;
  createdAt: number;
  updatedAt: number;
  hash: number;
};

export type PluginResult = {
  status: boolean;
};

export interface KoalaFilesystemPlugin {
  getSavedLocation(): Promise<{ rootUri: string | null }>;

  getFlatRecordingsList(): Promise<{ files: FileResult[] }>;

  rename(props: { uri: string; filename: string; overwrite?: boolean }): Promise<PluginResult>;

  delete(props: { uri: string; trash?: boolean }): Promise<PluginResult>;
}

const KoalaFilesystem = registerPlugin<KoalaFilesystemPlugin>('KoalaFilesystem', {
  web: import('./koala-filesystem.web.plugin').then((m) => new m.default()),
});

export default KoalaFilesystem;
