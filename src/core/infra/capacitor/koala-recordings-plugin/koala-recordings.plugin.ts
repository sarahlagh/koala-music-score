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

  readFile(data: {
    uri: string;
    /** only applicable on android: the identifier for streaming */
    streamId?: number;
    /** only applicable on android: should be true if file is binary; false if text */
    asBase64?: boolean;
  }): Promise<{
    content: string | null;
    eof: boolean;
    streamId?: number;
  }>;
}

const KoalaRecordingsManager = registerPlugin<KoalaRecordingsPlugin>('KoalaRecordingsManager', {
  web: import('./koala-recordings.web.plugin').then((m) => new m.default()),
  tauri: import('./koala-recordings.tauri.plugin').then((m) => new m.default()),
});

export default KoalaRecordingsManager;
