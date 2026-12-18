import { settings } from '@/core/settings/settings.service';
import { WebPlugin } from '@capacitor/core';
import { join } from '@tauri-apps/api/path';
import { open } from '@tauri-apps/plugin-dialog';
import { readDir, readFile, stat } from '@tauri-apps/plugin-fs';
import { FileResult, KoalaRecordingsPlugin } from './koala-recordings.plugin';

async function hashFile(path: string): Promise<string> {
  const contents = await readFile(path);
  const hash = await crypto.subtle.digest('SHA-256', contents);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hasSupportedExtension(filename: string, exts: string[]) {
  const name = filename.toLowerCase();
  return exts.some((ext) => name.endsWith(ext));
}

class TauriKoalaRecordingsPlugin extends WebPlugin implements KoalaRecordingsPlugin {
  async selectDir() {
    const selectedPath = await open({
      directory: true,
      multiple: false,
    });
    return {
      path: selectedPath,
    };
  }

  async getFlatRecordingsList(data: { path: string; allowedExtensions: string[] }) {
    try {
      const selectedPath = data.path;
      if (!selectedPath) return { files: [] };
      const entries = await readDir(selectedPath);
      const files: FileResult[] = [];
      await Promise.all(
        entries.map(async (entry) => {
          if (entry.isDirectory || entry.isSymlink) return;
          if (entry.name.startsWith('.') || !hasSupportedExtension(entry.name, data.allowedExtensions)) return;
          const fullPath = await join(selectedPath, entry.name);
          const metadata = await stat(fullPath);
          const hash = await hashFile(fullPath);
          files.push({
            uri: fullPath,
            filename: entry.name,
            size: metadata.size,
            createdAt: metadata.birthtime?.getTime() || 0,
            updatedAt: metadata.mtime?.getTime() || 0,
            hash,
          });
        }),
      );
      return { files };
    } catch (e) {
      console.error(e);
      settings.clear('selectedDirectory');
      return { files: [] };
    }
  }

  async readFile(data: { uri: string }): Promise<{ content: string | null; eof: boolean; streamId?: number }> {
    const rawBuffer = await readFile(data.uri);
    return {
      content: rawBuffer.toBase64(),
      eof: true,
    };
  }
}

export default TauriKoalaRecordingsPlugin;
