import type { Chains, ChainType } from 'services';
import type { LifeCycleState } from 'types';

export interface UserState extends LifeCycleState {
  address: string;
  provider: string;
  chainType: ChainType;
  network: Chains;
  tokenPrice: string;
  userBalance: string;
}
