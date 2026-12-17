import { appConfig } from '@/core/config';
import { store, storeQueries } from '@/core/db/store';
import { SID } from '@/core/db/store-constants';
import { lazy, ReactNode, Suspense } from 'react';
import { Queries } from 'tinybase/queries';
import { Store } from 'tinybase/store';
import { Provider } from 'tinybase/ui-react';

const Inspector = lazy(() =>
  import('tinybase/ui-react-inspector').then((m) => ({
    default: m.Inspector,
  })),
);

const TinybaseProvider = ({ children }: { readonly children: ReactNode }) => {
  const untypedStore = store as unknown as Store;
  const untypedStoreQueries = storeQueries as unknown as Queries;

  return (
    <Provider
      storesById={
        {
          store: untypedStore,
        } as const satisfies Record<SID, Store>
      }
      queriesById={{
        store: untypedStoreQueries,
      }}
    >
      {appConfig.DEV_ENABLE_TINYBASE_INSPECTOR && (
        <Suspense>
          <Inspector />
        </Suspense>
      )}
      {children}
    </Provider>
  );
};

export default TinybaseProvider;
