export const EXTENSIONS = ['.mid', '.MID'];

export function hasSupportedExtension(filename: string) {
  const name = filename.toLowerCase();
  return EXTENSIONS.some((ext) => name.endsWith(ext));
}

export function extractExtension(filename: string) {
  const ext = EXTENSIONS.find((ext) => filename.endsWith(ext)) || '';
  return [filename.replace(ext, ''), ext.toLowerCase()];
}
