import { ValueSchema } from 'tinybase/with-schemas';

export const themeValues = ['light', 'dark'] as const;
export type Theme = (typeof themeValues)[number];

export const settingsSchema = {
  theme: { enum: themeValues, default: 'dark' },
  showDevTools: { type: 'boolean', default: false },
  maxLogHistory: { type: 'number', default: 500 },
  nativeFolderPath: { type: 'string' },
} as const satisfies Record<string, ValueSchema>;
