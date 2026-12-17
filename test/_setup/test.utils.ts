import { store } from '@/core/db/store';

export function nukeStorage() {
  store.setContent([{}, {}]);
}
