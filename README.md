# Floww - Solana Mobile Wallet

A production-grade mobile-first Solana wallet and DeFi application built with React Native, Expo, and TypeScript.

## Features

- 🔐 **Secure Wallet Integration** - Solana Mobile Stack compatible
- 💰 **Portfolio Management** - SOL, SPL tokens, NFTs, and transaction history
- 📈 **Real-time Market Data** - Token prices, charts, and market analytics
- 🔄 **Jupiter-powered Swaps** - Best route aggregation with slippage control
- 📱 **Mobile-first Design** - Optimized for iOS and Android
- 🌙 **Dark Mode Support** - System-aware theming
- ♿ **Accessibility** - VoiceOver and dynamic font support
- 🔧 **Feature Flags** - Configurable features for different environments

## Tech Stack

- **Framework**: React Native with Expo 53
- **Language**: TypeScript
- **State Management**: Zustand with persistence
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: Expo Router
- **Blockchain**: @solana/web3.js, Solana Mobile Wallet Adapter
- **Data Fetching**: TanStack Query (React Query)
- **Testing**: Jest + React Native Testing Library

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- iOS Simulator or Android Emulator
- Solana wallet (Phantom, Solflare, etc.)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd floww-mobile
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your API keys and configuration:
- Helius/Alchemy RPC endpoints
- CoinGecko API key (optional)
- Feature flags

4. Start the development server:
```bash
npm run dev
```

### Development

- **iOS**: `npm run ios`
- **Android**: `npm run android`
- **Web**: `npm run web`

## Project Structure

```
app/                    # Expo Router app directory
  (tabs)/              # Tab navigation screens
  onboarding.tsx       # Wallet connection flow
  token/[address].tsx  # Token detail screen
  swap.tsx            # Swap interface
  send.tsx            # Send tokens
  receive.tsx         # Receive tokens/QR code
components/           # Reusable UI components
  ui/                # Base UI components
  portfolio/         # Portfolio-specific components
  markets/           # Market data components
  swap/              # Swap interface components
  settings/          # Settings components
stores/              # Zustand state stores
  walletStore.ts     # Wallet connection state
  portfolioStore.ts  # Portfolio data
  swapStore.ts       # Swap state
  settingsStore.ts   # App settings
services/            # External API services
  walletService.ts   # Solana wallet operations
  portfolioService.ts # Portfolio data fetching
  jupiterService.ts  # Jupiter aggregator
  marketService.ts   # Market data
lib/                 # Utility libraries
  config.ts          # Feature flags and configuration
  utils.ts           # Helper functions
  init.ts            # App initialization
```

## Key Features

### Wallet Integration

The app uses Solana Mobile Stack for secure wallet connections:

```typescript
import { walletService } from '@/services/walletService';

// Connect wallet
await walletService.connect();

// Sign transaction
const signedTx = await walletService.signTransaction(transaction);
```

### State Management

Zustand provides type-safe, persistent state management:

```typescript
import { useWalletStore } from '@/stores/walletStore';

const { publicKey, connect, disconnect } = useWalletStore();
```

### Swap Integration

Jupiter aggregator provides optimal swap routes:

```typescript
import { useSwapStore } from '@/stores/swapStore';

const { getQuote, executeSwap } = useSwapStore();
```

## Configuration

### Feature Flags

Feature flags are centralized in `lib/config.ts`:

```typescript
export const FEATURE_FLAGS = {
  ENABLE_DEVNET: process.env.EXPO_PUBLIC_ENABLE_DEVNET === 'true',
  ENABLE_NFT_FEATURES: process.env.EXPO_PUBLIC_ENABLE_NFT_FEATURES === 'true',
  ENABLE_SWAP_FEATURES: process.env.EXPO_PUBLIC_ENABLE_SWAP_FEATURES === 'true',
};
```

### Network Configuration

Support for multiple Solana networks:

```typescript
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
};
```

## Testing

Run the test suite:

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## Building & Deployment

### Development Build

```bash
npm run build:android
npm run build:ios
```

### Production Build

Configure EAS build profiles in `eas.json`:

```bash
eas build --platform all --profile production
```

## Security Considerations

- Private keys never stored in app state
- All transactions simulated before execution
- RPC endpoints verified for SSL/TLS
- Rate limiting and retry logic implemented
- User consent required for all signing operations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue on GitHub or contact the team at support@floww.app.