// oxlint-disable typescript/no-explicit-any
import { plt } from '@/core/infra/platform.service';
import { AppLogLevel } from '@/core/logs/logs';
import { appLog } from '@/core/logs/logs.service';

type Method = (message?: any, ...optionalParams: any[]) => void;
const originalConsole = { ...console };

const fnFactory =
  (origMethod: Method, level: AppLogLevel) =>
  (message?: any, ...optionalParams: any[]) => {
    appLog.addLog(level, [message, ...optionalParams]);
    origMethod(message, ...optionalParams);
  };

if (!plt.isDev()) {
  console.trace = fnFactory(originalConsole.trace, 'trace');
  console.debug = fnFactory(originalConsole.debug, 'debug');
  console.log = fnFactory(originalConsole.log, 'info');
  console.info = fnFactory(originalConsole.info, 'info');
  console.warn = fnFactory(originalConsole.warn, 'warn');
  console.error = fnFactory(originalConsole.error, 'error');
}
