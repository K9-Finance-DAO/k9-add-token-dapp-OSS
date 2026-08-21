import { PersistConfig } from 'redux-persist';

export type MyPersistConfig<T> = PersistConfig<T> & { whitelist: (keyof T)[] };

export * from './user';
export * from './ui';
export * from './modals';
export * from './lifecycle-status';
export * from './vesting';
