class AppConfig implements ImportMetaEnv {
  APP_VERSION = '0.0.0';
  IS_RELEASE = false;
  DEFAULT_LANG = 'en';
  SCHEDULER_INTERVAL = 1000;
  DEV_ENABLE_TINYBASE_INSPECTOR = false;
  PLATFORM?: 'web' | 'android' | 'tauri';
  FETCH_RECORDINGS_INTERVAL = 15 * 60000;

  constructor(metaEnv: ImportMetaEnv) {
    // transform VITE_ env from .env file
    const defaultConfig = { ...(this as any) };
    const viteAppConfig = { ...defaultConfig, ...metaEnv };
    const transformedConfig = {} as any;
    Object.keys(viteAppConfig).forEach((k) => {
      const finalKey = k.replace('VITE_', '');
      if (finalKey !== k) {
        // transform boolean into correct type
        if (typeof defaultConfig[finalKey] === 'boolean') {
          viteAppConfig[k] = metaEnv[k] !== undefined ? metaEnv[k] === 'true' : defaultConfig[finalKey];
        }
        // transform number into correct type
        if (typeof defaultConfig[finalKey] === 'number') {
          viteAppConfig[k] = metaEnv[k] !== undefined ? parseInt(metaEnv[k]) : defaultConfig[finalKey];
        }
      }
      transformedConfig[finalKey] = viteAppConfig[k];
    });

    Object.assign(this, transformedConfig);
  }

  // implements ImportMetaEnv
  BASE_URL!: string;
  MODE!: string;
  DEV!: boolean;
  PROD!: boolean;
  SSR!: boolean;
  [key: string]: any;
}

const metaEnv = import.meta.env;
export const appConfig = new AppConfig(metaEnv);
