import { settings } from '@/core/settings/settings.service';
import { extractExtension, hasSupportedExtension } from '@/domain/recordings/extensions';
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

class TauriKoalaRecordingsPlugin extends WebPlugin implements KoalaRecordingsPlugin {
  async selectDir(data?: { force?: boolean }) {
    let selectedPath = settings.get('selectedDirectory') || null;
    if (data?.force === true || !selectedPath) {
      selectedPath = await open({
        directory: true,
        multiple: false,
      });
      if (!selectedPath) return { path: null };
      settings.set('selectedDirectory', selectedPath);
    }
    return {
      path: selectedPath,
    };
  }

  async getFlatRecordingsList() {
    try {
      const selectedPath = (await this.selectDir()).path;
      if (!selectedPath) return { files: [] };
      const entries = await readDir(selectedPath);
      const files: FileResult[] = [];
      await Promise.all(
        entries.map(async (entry) => {
          if (entry.isDirectory || entry.isSymlink) return;
          if (entry.name.startsWith('.') || !hasSupportedExtension(entry.name)) return;
          const fullPath = await join(selectedPath, entry.name);
          const metadata = await stat(fullPath);
          const hash = await hashFile(fullPath);
          const [name, extension] = extractExtension(entry.name);
          files.push({
            uri: fullPath,
            name,
            extension,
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
}

export default TauriKoalaRecordingsPlugin;
