import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import App from '@/App';

test('renders without crashing', async () => {
  const screen = await render(<App />);
  expect(screen).toBeDefined();
});
