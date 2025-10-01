// Feature flags - centralized configuration
export const FEATURE_FLAGS = {
  ENABLE_DEVNET: process.env.EXPO_PUBLIC_ENABLE_DEVNET === 'true',
  ENABLE_NFT_FEATURES: process.env.EXPO_PUBLIC_ENABLE_NFT_FEATURES === 'true',
  ENABLE_SWAP_FEATURES: process.env.EXPO_PUBLIC_ENABLE_SWAP_FEATURES === 'true',
  ENABLE_ANALYTICS: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS === 'true',
} as const;

// App configuration
export const APP_CONFIG = {
  SOLANA_RPC_URL: process.env.EXPO_PUBLIC_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
  SOLANA_CLUSTER: process.env.EXPO_PUBLIC_SOLANA_CLUSTER || 'mainnet-beta',
  JUPITER_API_URL: process.env.EXPO_PUBLIC_JUPITER_API_URL || 'https://quote-api.jup.ag/v6',
  APP_SCHEME: process.env.EXPO_PUBLIC_APP_SCHEME || 'floww',
  DEEP_LINK_DOMAIN: process.env.EXPO_PUBLIC_DEEP_LINK_DOMAIN || 'floww.app',
} as const;

// Network configurations
export const NETWORKS = {
  mainnet: {
    name: 'Mainnet',
    rpcUrl: 'https://api.mainnet-beta.solana.com',
    cluster: 'mainnet-beta',
  },
  devnet: {
    name: 'Devnet',
    rpcUrl: 'https://api.devnet.solana.com',
    cluster: 'devnet',
  },
} as const;