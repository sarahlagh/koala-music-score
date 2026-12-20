import { appConfig } from '@/core/config';
import { getUniqueId } from 'tinybase';
import { AnyObject, getHash } from 'tinybase/with-schemas';
import { store } from '../db/store';
import { StoreTables } from '../db/store-constants';
import { plt } from '../infra/platform.service';
import { appLog } from '../logs/logs.service';
import { ScheduledTask, ScheduledTaskRow } from './tasks';
import { TaskNames, taskRegistry } from './tasks-registry';

const T = StoreTables.Tasks;

class TaskScheduler {
  private enabled = true;
  private id: NodeJS.Timeout | null = null;

  public start() {
    if (!this.enabled) return;
    this.stop();
    taskRegistry.init();
    this.initRecurringTasks();
    this.id = setInterval(() => {
      const tasks = this.getTasks();
      if (tasks.length === 0) return;
      tasks.forEach((task) => {
        try {
          this.flush(task.id, task.name, task.inputs);
        } catch (e) {
          store.setCell(T, task.id, 'error', appLog.stringify(e));
        }
      });
    }, appConfig.SCHEDULER_INTERVAL);
  }

  public stop() {
    if (this.id) {
      clearInterval(this.id);
      this.id = null;
      taskRegistry.clear();
    }
  }

  public at(
    atInMs: number, // absolute date
    name: string,
    inputs?: AnyObject,
  ) {
    if (!this.enabled) return null;
    const key = inputs ? `${name}-${getHash(JSON.stringify(inputs))}` : undefined;
    if (key && store.hasRow(T, key)) {
      return key;
    }
    const task: ScheduledTaskRow = {
      name,
      createdAt: Date.now(),
      scheduledAt: atInMs,
      inputs,
    };
    const rowId = key ? key : getUniqueId();
    store.setRow(T, rowId, { ...task });
    return rowId;
  }

  public in(
    delayInMs: number, // delay to add to now
    name: string,
    inputs?: AnyObject,
  ) {
    return this.at(Date.now() + delayInMs, name, inputs);
  }

  public hasTask(name: string, inputs?: AnyObject) {
    const rowId = inputs ? `${name}-${getHash(JSON.stringify(inputs))}` : name;
    return store.hasRow(T, rowId) ? rowId : null;
  }

  public debounce(debounceInMs: number, name: string, inputs?: AnyObject) {
    const rowId = inputs ? `${name}-${getHash(JSON.stringify(inputs))}` : name;
    if (store.hasRow(T, rowId)) {
      store.setCell(T, rowId, 'scheduledAt', Date.now() + debounceInMs);
      return rowId;
    }
    return this.in(debounceInMs, name, inputs);
  }

  private initRecurringTasks() {
    this.startRecurring(TaskNames.LOG_GC, 3600_000); // every hour
    if (!plt.isDev()) {
      this.startRecurring(TaskNames.NATIVE_FETCH_RECORDINGS, appConfig.FETCH_RECORDINGS_INTERVAL);
    }
  }

  private startRecurring(name: string, nextOccurence: number) {
    const entry = taskRegistry.setRecurring(name, nextOccurence);
    const tasks = this.getTasks(true).filter((t) => t.name === name);
    if (tasks.length > 0) return; // already scheduled, do nothing
    // only do something if this task has never been scheduled before
    this.in(entry.nextOccurence!, name);
  }

  public flushByName(name: string) {
    const tasks = this.getTasks(true).filter((t) => t.name === name);
    tasks.forEach((task) => {
      const inputs = store.getCell(T, task.id, 'inputs');
      this.flush(task.id, name, inputs);
    });
  }

  public flushTask(taskId: string) {
    const name = store.getCell(T, taskId, 'name');
    if (name) {
      const inputs = store.getCell(T, taskId, 'inputs');
      this.flush(taskId, name, inputs);
    }
  }

  public cancel(taskId: string) {
    const name = store.getCell(T, taskId, 'name');
    if (name) {
      const nextOccurence = taskRegistry.getRecurring(name);
      if (nextOccurence > 0) {
        // cancelling recurring tasks should just set the next interval
        this.in(nextOccurence, name);
      }
    }
    store.delRow(T, taskId);
  }

  private flush(taskId: string, name: string, inputs?: AnyObject) {
    const entry = taskRegistry.get(name);
    if (!entry) {
      console.warn('task flushed with no callback', taskId, name);
    } else {
      entry.callback(inputs);
      if ((entry.nextOccurence || 0) > 0) {
        this.in(entry.nextOccurence!, name, inputs);
      }
    }
    store.delRow(T, taskId);
  }

  private getTasks(all = false) {
    const date = Date.now();
    const results: ScheduledTask[] = [];
    const table = store.getTable(T);
    const rowIds = store.getSortedRowIds(T, 'scheduledAt', false);
    for (const rowId of rowIds) {
      const row = table[rowId] as ScheduledTaskRow;
      if (!all && row.scheduledAt > date) break;
      if (row.error) continue;
      results.push({ id: rowId, ...row });
    }
    return results;
  }
}

export const schedule = new TaskScheduler();
