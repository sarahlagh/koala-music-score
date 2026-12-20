import {
  caretBackOutline,
  caretForwardCircleOutline,
  constructSharp,
  createOutline,
  folderSharp,
  home,
  informationCircleOutline,
  moonOutline,
  moonSharp,
  pauseOutline,
  playOutline,
  refresh,
  settingsSharp,
  stopOutline,
  trashOutline,
  warningOutline,
} from 'ionicons/icons';

export const MAIN_CONTENT_ID = 'main';

export const DEFAULT_PROJECT_ID = '0';

// icons
export const APPICONS = {
  home: home,
  collectionPage: folderSharp,
  trashPage: trashOutline,
  settingsPage: settingsSharp,
  devToolsPage: constructSharp,
  themeLight: moonOutline,
  themeDark: moonSharp,
  refresh: refresh,
  play: playOutline,
  pause: pauseOutline,
  stop: stopOutline,
  delete: trashOutline,
  warning: warningOutline,
  info: informationCircleOutline,
  runNow: caretForwardCircleOutline,
  // rename: createOutline,
  // more: ellipsisVertical,
  edit: createOutline,
  back: caretBackOutline,
};
