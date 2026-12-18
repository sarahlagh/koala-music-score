import { StoreQueryDefinition } from '@/core/db/queries-helper';
import { StoreTables } from '@/core/db/store-constants';
import { ScheduledTask } from '@/core/tasks/tasks';
import { ParamValues } from 'tinybase/with-schemas';

export type TaskResult = Pick<ScheduledTask, 'id' | 'name' | 'scheduledAt' | 'inputs' | 'error'>;

const fetchTasksQuery = new StoreQueryDefinition<ParamValues, TaskResult, StoreTables.Tasks>(
  'fetchTasks',
  StoreTables.Tasks,
  ({ select }) => {
    select('name');
    select('inputs');
    select('scheduledAt');
    select('error');
  },
  'scheduledAt',
  false,
);

export default fetchTasksQuery;
