import { startDbListeners, stopDbListeners } from '@/core/db/store-listeners';
import { nukeStorage } from '@@/_setup/test.utils';
import { afterEach, beforeEach, vi } from 'vitest';

beforeEach(() => {
  startDbListeners();
});

afterEach(async () => {
  stopDbListeners();
  nukeStorage();
  vi.restoreAllMocks();
});
