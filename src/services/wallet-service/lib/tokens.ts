import { contracts } from '../contracts';
import { type ChainType, Chains, ContractsNames } from '../types';

export const DEFAULT_TOKEN_DECIMALS = 18;

export const tokens = {
  [Chains.Ethereum]: {
    [ContractsNames.K9Token]: {
      mainnet: {
        address: contracts.K9Token.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
      testnet: {
        address: contracts.K9Token.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
    },
    [ContractsNames.BONE]: {
      mainnet: {
        address: contracts.BONE.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'BONE',
      },
      testnet: {
        address: contracts.BONE.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'BONE',
      },
    },
  },
  [Chains.Shibarium]: {
    [ContractsNames.K9Token]: {
      mainnet: {
        address: contracts.K9Token.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
      testnet: {
        address: contracts.K9Token.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
    },
    [ContractsNames.WBONE]: {
      mainnet: {
        address: contracts.WBONE.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'WBONE',
      },
      testnet: {
        address: contracts.WBONE.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'WBONE',
      },
    },
    [ContractsNames.KNINE]: {
      mainnet: {
        address: contracts.KNINE.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
      testnet: {
        address: contracts.KNINE.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'KNINE',
      },
    },
    [ContractsNames.esKNINE]: {
      mainnet: {
        address: contracts.esKNINE.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'esKNINE',
      },
      testnet: {
        address: contracts.esKNINE.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'esKNINE',
      },
    },
    [ContractsNames.knBONE]: {
      mainnet: {
        address: contracts.knBONE.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'knBONE',
      },
      testnet: {
        address: contracts.knBONE.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'knBONE',
      },
    },
    [ContractsNames.BONUS]: {
      mainnet: {
        address: contracts.BONUS.mainnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'BONUS',
      },
      testnet: {
        address: contracts.BONUS.testnet.address,
        decimals: DEFAULT_TOKEN_DECIMALS,
        symbol: 'BONUS',
      },
    },
  },
} as const;

type TokenContractNames = ContractsNames.K9Token;

export const getTokenInfo = (chain: Chains, contractName: TokenContractNames, network: ChainType) =>
  tokens[chain][contractName][network];
