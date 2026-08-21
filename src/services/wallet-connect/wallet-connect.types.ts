import { IConnect, IError } from '@amfi/connect-wallet/dist/interface';
import { Chains, WalletProviders, WalletService } from 'services/wallet-service';

export type ConnectProps = {
  provider: WalletProviders;
  chain: Chains;
};

export interface IContextValue {
  connect: ({ provider, chain }: ConnectProps) => Promise<void>;
  disconnect: () => void;
  walletService: WalletService;
}

export type IAccountInfo = IConnect | IError | { address: string };

export type SubscribeSuccessProps = {
  name: string;
  address: string;
  network?:
    | {
        name: string;
        chainId: number;
      }
    | number;
};
