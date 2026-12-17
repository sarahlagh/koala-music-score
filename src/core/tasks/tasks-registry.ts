import { recordingsService } from '@/domain/recordings/recordings.service';
import { triggerNativeSave } from '../db/native/trigger-native-save';
import { AnyData } from '../db/types';
import { plt } from '../infra/platform.service';
import { appLog } from '../logs/logs.service';

export enum TaskNames {
  LOG_GC = 'log_gc',
  NATIVE_STORE_SAVE = 'native_store_save',
  NATIVE_FETCH_RECORDINGS = 'native_fetch_recordings',
}

export type TaskCallback = (inputs?: AnyData) => void;
export type RegistryEntry = {
  callback: TaskCallback;
  nextOccurence?: number;
};

class TaskRegistry {
  private registry = new Map<string, RegistryEntry>();

  public init() {
    if (plt.hasNativeSupport()) {
      this.register(TaskNames.NATIVE_STORE_SAVE, () => triggerNativeSave());
    }

    this.register(TaskNames.NATIVE_FETCH_RECORDINGS, () => recordingsService.fetch());

    this.register(TaskNames.LOG_GC, () => {
      appLog.gc();
    });
  }

  public clear() {
    this.registry.clear();
  }

  public get(name: string) {
    return this.registry.get(name);
  }

  public setRecurring(name: string, nextOccurence: number) {
    const entry = this.registry.get(name);
    if (!entry) throw new Error(`attempting to set recurrence on unregistered task ${name}`);
    entry.nextOccurence = nextOccurence;
    return entry;
  }

  public getRecurring(name: string) {
    const entry = this.registry.get(name);
    return entry?.nextOccurence || 0;
  }

  public register(name: string, callback: TaskCallback) {
    this.registry.set(name, {
      callback,
    });
  }
}

export const taskRegistry = new TaskRegistry();
