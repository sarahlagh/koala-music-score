import { WebPlugin } from '@capacitor/core';
import { BetterFilesystemPlugin } from './better-filesystem.plugin';

class TauriBetterFilesystem extends WebPlugin implements BetterFilesystemPlugin {
  async exportToFile(data: { fileName: string; mimeType: string; content: string | Uint8Array<ArrayBufferLike> }) {
    const blob = new Blob([data.content as BlobPart], { type: data.mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    document.documentElement.appendChild(a);
    a.setAttribute('style', 'display: none');
    a.href = url;
    a.download = data.fileName;
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
    return { success: true };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  readFile(data: never): Promise<{
    content: string | null;
    eof: boolean;
    streamId?: number;
  }> {
    throw new Error('readFile not available for web');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  renameFile(data: never): Promise<{
    success: boolean;
  }> {
    throw new Error('renameFile not available for web');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  deleteFile(data: never): Promise<{
    success: boolean;
  }> {
    throw new Error('deleteFile not available for web');
  }
}

export default TauriBetterFilesystem;
