/* eslint-disable no-console */
type TLogger = 'log' | 'error' | 'warn' | 'info';

export const logger = (title?: string, msg?: string | number | object | unknown, type: TLogger = 'info'): void => {
  if (process.env.NODE_ENV === 'development') {
    console[type](title, msg);
  }
};
