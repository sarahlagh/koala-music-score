import '@/core/infra/capacitor/tauri-platform';

import { appConfig } from '@/core/config';
import { Capacitor } from '@capacitor/core';

class PlatformService {
  public isAndroid() {
    return this.getPlatform() === 'android';
  }

  public isDev() {
    return this.isWeb() && appConfig.DEV;
  }

  public isWeb() {
    return this.getPlatform() === 'web';
  }

  public isTauri() {
    return this.getPlatform() === 'tauri';
  }

  public isRelease() {
    return appConfig.IS_RELEASE;
  }

  public getPlatform() {
    return Capacitor.getPlatform();
  }

  public hasNativeSupport() {
    return !this.isWeb();
  }
}

export const plt = new PlatformService();
