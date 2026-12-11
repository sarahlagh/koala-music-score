import { StoreValue, StoreValueType } from '@/core/db/store-schema';
import { store } from '../db/store';
import { Theme } from './settings';

class SettingsService {
  public get<S extends StoreValue>(setting: S): StoreValueType<S> {
    return store.getValue(setting);
  }

  public set<S extends StoreValue>(setting: S, value: StoreValueType<S>) {
    store.setValue(setting, value!);
  }

  public clear<S extends StoreValue>(setting: S) {
    store.delValue(setting);
  }

  public setTheme(theme: Theme) {
    store.setValue('theme', theme);
  }
}

export const settings = new SettingsService();
