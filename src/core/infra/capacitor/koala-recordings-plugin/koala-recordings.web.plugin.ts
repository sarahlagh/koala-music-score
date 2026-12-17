import { WebPlugin } from '@capacitor/core';
import { FileResult, KoalaRecordingsPlugin } from './koala-recordings.plugin';

class MockWebKoalaFilesystemPlugin extends WebPlugin implements KoalaRecordingsPlugin {
  async selectDir() {
    return {
      path: localStorage.getItem('rootUri'),
    };
  }

  async getFlatRecordingsList() {
    const files: FileResult[] = [
      {
        uri: 'sheback',
        name: "She's Back",
        extension: '.mid',
        createdAt: new Date(2026, 1, 1).getTime(),
        updatedAt: new Date(2026, 12, 6).getTime(),
        size: 80,
        hash: '2489',
      },
      {
        uri: 'traitor',
        name: 'Traitor',
        extension: '.mid',
        createdAt: new Date(2026, 11, 5).getTime(),
        updatedAt: new Date(2026, 12, 17).getTime(),
        size: 9022,
        hash: '4897',
      },
      {
        uri: 'assailant',
        name: 'The Assailant',
        extension: '.mid',
        createdAt: new Date(2026, 12, 1).getTime(),
        updatedAt: new Date(2026, 12, 16).getTime(),
        size: 9022,
        hash: '4897',
      },
    ];

    return { files };
  }
}

export default MockWebKoalaFilesystemPlugin;
