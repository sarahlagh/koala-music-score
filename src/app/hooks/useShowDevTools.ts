import { plt } from '@/core/infra/platform.service';
import useSetting from '@/shared/hooks/useSetting';

export default function useShowDevTools() {
  return useSetting('showDevTools') || !plt.isRelease();
}
