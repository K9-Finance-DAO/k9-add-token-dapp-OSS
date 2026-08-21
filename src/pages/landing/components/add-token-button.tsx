// Sepolia 11155111
// BONE: 0xcA94c8B16209CCBAfCFeab9D7649DdaEcD444007
// knBONE: 0xC7e29EA23E3dAb1E1bc891674dCF631cb8569f00

// Puppynet 157
// WBONE: 0x41c3F37587EBcD46C0F85eF43E38BcfE1E70Ab56
// knBONE: 0xC7e29EA23E3dAb1E1bc891674dCF631cb8569f00
// KNINE: 0x005Ae0e01131dF3355Fa4ae170781cE44216DAf9
// esKNINE: 0x2575727fc17c31dd4eE9072a59d95F2fEE5298d5
// BONUS: 0x2ee69607c10942e5806d693784BAf627B152F34f

import React from 'react';
import { Button, Icon } from 'components';
import { useMediaQuery, useTheme } from '@mui/material';
import { COLOR_WH } from 'styles';

interface IWatchAssetOpts {
  address: string;
  symbol: string;
  decimals: number;
  image: string;
  tokenId?: string;
}

type TokenName = 'BONE' | 'KNINE' | 'WBONE' | 'esKNINE' | 'knBONE' | 'BONUS';
type ChainType = 'Sepolia' | 'Puppynet';

interface TokenInfo extends Omit<IWatchAssetOpts, 'tokenId'> {
  chainId: 1 | 11155111 | 157 | 109;
}

const imageBaseURL = 'https://k9-finance-dao.github.io/k9-static-assets';
const tokenConfigs: Record<TokenName, Partial<Record<ChainType, TokenInfo>>> = {
  BONE: {
    Sepolia: {
      address: '0xcA94c8B16209CCBAfCFeab9D7649DdaEcD444007',
      symbol: 'BONE',
      decimals: 18,
      image: `${imageBaseURL}/BONE-token.png`,
      chainId: 11155111,
    },
  },
  KNINE: {
    Puppynet: {
      address: '0x005Ae0e01131dF3355Fa4ae170781cE44216DAf9',
      symbol: 'KNINE',
      decimals: 18,
      image: `${imageBaseURL}/KNINE-token.png`,
      chainId: 157,
    },
  },
  WBONE: {
    Puppynet: {
      address: '0x41c3F37587EBcD46C0F85eF43E38BcfE1E70Ab56',
      symbol: 'WBONE',
      decimals: 18,
      image: `${imageBaseURL}/BONE-token.png`,
      chainId: 157,
    },
  },
  esKNINE: {
    Puppynet: {
      address: '0x2575727fc17c31dd4eE9072a59d95F2fEE5298d5',
      symbol: 'esKNINE',
      decimals: 18,
      image: `${imageBaseURL}/esKNINE-token.png`,
      chainId: 157,
    },
  },
  knBONE: {
    Sepolia: {
      address: '0xC7e29EA23E3dAb1E1bc891674dCF631cb8569f00', // Replace with actual Sepolia address
      symbol: 'knBONE',
      decimals: 18,
      image: `${imageBaseURL}/knBONE-token.png`,
      chainId: 11155111,
    },
    Puppynet: {
      address: '0xC7e29EA23E3dAb1E1bc891674dCF631cb8569f00',
      symbol: 'knBONE',
      decimals: 18,
      image: `${imageBaseURL}/knBONE-token.png`,
      chainId: 157,
    },
  },
  BONUS: {
    Puppynet: {
      address: '0x2ee69607c10942e5806d693784BAf627B152F34f',
      symbol: 'BONUS',
      decimals: 18,
      image: `${imageBaseURL}/BONUS-token.png`,
      chainId: 157,
    },
  },
};

interface AddTokenButtonProps {
  token: TokenName;
  chainType: ChainType;
}

export const AddTokenButton: React.FC<AddTokenButtonProps> = ({ token, chainType }) => {
  const theme = useTheme();
  const isSmScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleClick = async () => {
    const tokenInfo = tokenConfigs[token][chainType];

    if (!tokenInfo) {
      console.error(`Token ${token} not available on ${chainType}`);
      return;
    }

    if (!window.ethereum) {
      alert('Please install MetaMask!');
      return;
    }

    try {
      // Check current chain
      const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });

      if (typeof chainIdHex !== 'string') {
        throw new Error('Invalid chain ID received from MetaMask');
      }

      const chainId = parseInt(chainIdHex, 16);

      if (Number.isNaN(chainId)) {
        throw new Error('Invalid chain ID format received from MetaMask');
      }

      if (chainId !== tokenInfo.chainId) {
        // Switch chain if necessary
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: `0x${tokenInfo.chainId.toString(16)}` }],
          });
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (switchError: any) {
          // This error code indicates that the chain has not been added to MetaMask.
          if (switchError.code === 4902) {
            alert('This network is not available in your MetaMask, please add it manually.');
          } else {
            throw switchError;
          }
        }
      }

      const opts: IWatchAssetOpts = {
        address: tokenInfo.address,
        symbol: tokenInfo.symbol,
        decimals: tokenInfo.decimals,
        image: tokenInfo.image,
      };

      // Add token
      const wasAdded = await window.ethereum.request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC20',
          options: opts,
        },
      });

      if (wasAdded) {
        console.log(`${tokenInfo.symbol} was added to MetaMask`);
      } else {
        console.log(`${tokenInfo.symbol} was not added to MetaMask`);
      }
    } catch (error) {
      console.error('Error adding token to MetaMask:', error);
    }
  };

  return (
    <Button
      onClick={handleClick}
      {...(isSmScreen && {
        minWidth: 'auto',
        width: 'fit-content',
        sx: { borderRadius: '50%', padding: theme.spacing(0.5, 0.35), mr: 1 },
      })}
    >
      {isSmScreen ? (
        <Icon.MetamaskWhite2 sx={{ color: COLOR_WH, width: '38px', height: '38px' }} />
      ) : (
        <>
          <Icon.MetamaskWhite2 sx={{ color: COLOR_WH, width: '42px', height: '42px' }} />
          Add {token}
        </>
      )}
    </Button>
  );
};
