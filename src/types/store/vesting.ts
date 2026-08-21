import type { LifeCycleState } from 'types';

export interface VestingState extends LifeCycleState {
  totalClaimed: string;
  toBeClaimed: string;
  totalVested: string;
  availableToClaim: string;
  nextClaim: string;
  start: string;
  end: string;
  vestingPeriod: string;
  isUserInVesting: boolean;
}
