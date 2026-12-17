export const EXTENSIONS = ['.mid'];

export function hasSupportedExtension(filename: string) {
  const name = filename.toLowerCase();
  return EXTENSIONS.some((ext) => name.endsWith(ext));
}

export function extractExtension(filename: string) {
  const name = filename.toLowerCase();
  const ext = EXTENSIONS.find((ext) => name.endsWith(ext)) || '';
  return [name.replace(ext, ''), ext];
}
