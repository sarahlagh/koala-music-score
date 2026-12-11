import * as UiReact from 'tinybase/ui-react';
import { WithSchemas } from 'tinybase/ui-react/with-schemas';
import { StoreType } from './store-schema';

export const { useValue } = UiReact as typeof UiReact & WithSchemas<StoreType>;
