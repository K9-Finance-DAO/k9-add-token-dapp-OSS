import type { MetaMaskInpageProvider } from '@metamask/providers';

declare global {
  // Web3 Providers
  interface Window {
    ethereum?: MetaMaskInpageProvider;
  }

  namespace NodeJS {
    interface ProcessEnv {
      REACT_APP_CHAIN_TYPE: 'development' | 'production';
    }
  }

  declare type Nullable<T> = T | null;
}
