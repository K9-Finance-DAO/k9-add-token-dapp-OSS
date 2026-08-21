import type { AbiItem } from 'web3-utils';

import { type ChainType, Chains } from './chains';

export enum ContractsNames {
  K9Token = 'K9Token',
  Vesting = 'Vesting',
  
  WBONE = 'WBONE',
  BONE = 'BONE',
  esKNINE = 'esKNINE',
  knBONE = 'knBONE',
  BONUS = 'BONUS',
  KNINE = 'KNINE',
}

export interface IContracts {
  decimals: number;
  names: string[];
  contracts: {
    [contractName in ContractsNames]: {
      [chainType in ChainType]: {
        address: {
          [chainKey in Chains]: string;
        };
        abi: AbiItem[];
      };
    };
  };
}
