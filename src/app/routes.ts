export const PROJECTS_ROUTE = '/projects';
export const RECORDING_EDIT_ROUTE = '/recording';
export const TRASH_ROUTE = '/trash';
export const SETTINGS_ROUTE = '/settings';
export const DEV_TOOLS_ROUTE = '/devtools';

export const GET_RECORDING_EDIT_ROUTE = (recordingId: string) =>
  `${RECORDING_EDIT_ROUTE}?${new URLSearchParams({ recordingId }).toString()}`;
