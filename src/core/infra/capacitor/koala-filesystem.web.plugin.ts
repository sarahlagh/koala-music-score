import { WebPlugin } from '@capacitor/core';
import { FileResult, KoalaFilesystemPlugin } from './koala-filesystem.plugin';

class MockWebKoalaFilesystemPlugin extends WebPlugin implements KoalaFilesystemPlugin {
  async getSavedLocation() {
    return {
      rootUri: localStorage.getItem('rootUri'),
    };
  }

  async getFlatRecordingsList() {
    const files: FileResult[] = [
      {
        uri: 'sheback',
        name: "She's Back",
        createdAt: new Date(2026, 1, 1).getTime(),
        updatedAt: new Date(2026, 12, 6).getTime(),
        hash: 2489,
      },
      {
        uri: 'traitor',
        name: 'Traitor',
        createdAt: new Date(2026, 11, 5).getTime(),
        updatedAt: new Date(2026, 12, 17).getTime(),
        hash: 4897,
      },
    ];

    return { files };
  }

  async rename(props: { uri: string; filename: string }) {
    console.debug('rename', props);
    return { status: true };
  }

  async delete(props: { uri: string }) {
    console.debug('delete', props);
    return { status: true };
  }
}

export default MockWebKoalaFilesystemPlugin;
