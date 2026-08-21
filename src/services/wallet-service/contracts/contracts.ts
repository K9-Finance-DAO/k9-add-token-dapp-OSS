import { erc20Abi, vestingAbi } from '../abi';
import { Chains, ContractsNames, IContracts } from '../types';

export const contracts: IContracts['contracts'] = {
  [ContractsNames.K9Token]: {
    testnet: {
      address: {
        [Chains.Ethereum]: '0x005Ae0e01131dF3355Fa4ae170781cE44216DAf9',
        [Chains.Shibarium]: '0x005Ae0e01131dF3355Fa4ae170781cE44216DAf9',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: '0x91fbB2503AC69702061f1AC6885759Fc853e6EaE',
        [Chains.Shibarium]: '0x91fbB2503AC69702061f1AC6885759Fc853e6EaE',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.Vesting]: {
    testnet: {
      address: {
        [Chains.Ethereum]: '0xd94D0C3990aa2CAf7479e5c1152E5b279812440f',
        [Chains.Shibarium]: '0xd94D0C3990aa2CAf7479e5c1152E5b279812440f',
      },
      abi: vestingAbi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: '0x38347536479F4F37b063b54Aa07E52E2fB5f5812',
        [Chains.Shibarium]: '0x38347536479F4F37b063b54Aa07E52E2fB5f5812',
      },
      abi: vestingAbi,
    },
  },
  [ContractsNames.BONE]: {
    testnet: {
      address: {
        [Chains.Ethereum]: '0xcA94c8B16209CCBAfCFeab9D7649DdaEcD444007',
        [Chains.Shibarium]: 'NA',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: '0x9813037ee2218799597d83d4a5b6f3b6778218d9',
        [Chains.Shibarium]: '0x???',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.WBONE]: {
    testnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x41c3F37587EBcD46C0F85eF43E38BcfE1E70Ab56',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: 'NA',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.esKNINE]: {
    testnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x2575727fc17c31dd4eE9072a59d95F2fEE5298d5',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x???',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.knBONE]: {
    testnet: {
      address: {
        [Chains.Ethereum]: '0x???',
        [Chains.Shibarium]: '0xC7e29EA23E3dAb1E1bc891674dCF631cb8569f00',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: '0x???',
        [Chains.Shibarium]: '0x???',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.BONUS]: {
    testnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x2ee69607c10942e5806d693784BAf627B152F34f',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x???',
      },
      abi: erc20Abi,
    },
  },
  [ContractsNames.KNINE]: {
    testnet: {
      address: {
        [Chains.Ethereum]: 'NA',
        [Chains.Shibarium]: '0x005Ae0e01131dF3355Fa4ae170781cE44216DAf9',
      },
      abi: erc20Abi,
    },
    mainnet: {
      address: {
        [Chains.Ethereum]: '0x91fbB2503AC69702061f1AC6885759Fc853e6EaE',
        [Chains.Shibarium]: '0x91fbB2503AC69702061f1AC6885759Fc853e6EaE',
      },
      abi: erc20Abi,
    },
  },
};
