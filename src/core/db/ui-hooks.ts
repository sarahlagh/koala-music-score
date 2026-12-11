import * as UiReact from 'tinybase/ui-react';
import { WithSchemas } from 'tinybase/ui-react/with-schemas';
import { StoreType } from './store-schema';

export const {
  useCell: useStoreCell,
  useRowIds: useStoreRowIds,
  useRow: useStoreRow,
  useResultSortedRowIds: useStoreResultSortedRowIds,
  useRowCount: useStoreRowCount,
} = UiReact as typeof UiReact & WithSchemas<StoreType>;
