// eslint-disable-next-line @typescript-eslint/no-var-requires
const path = require('path');

const resolve = (p) => path.resolve(__dirname, p);

const ROOT = 'src';

module.exports = {
  webpack: {
    alias: {
      '@': resolve(ROOT),
    },
    // /testnet-token-dapp-hosting/
    configure: {
      output: {
        publicPath: process.env.NODE_ENV === 'production' ? '/testnet-token-dapp-hosting/' : '/',
      },
    },
  },
  devServer: {
    client: {
      overlay: {
        errors: true,
        warnings: false,
        runtimeErrors: false,
      },
    },
  },
  resolve: {
    alias: {
      process: 'process/browser',
    },
  },
};
