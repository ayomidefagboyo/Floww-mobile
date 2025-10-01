import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { TOKEN_PROGRAM_ID } from '@solana/spl-token';

export interface Token {
  address: string;
  symbol: string;
  name: string;
  balance: number;
  decimals: number;
  value: number;
  change24h: number;
  logoURI?: string;
}

export interface Transaction {
  signature: string;
  type: 'send' | 'receive' | 'swap' | 'unknown';
  amount: number;
  token: string;
  timestamp: number;
  status: 'confirmed' | 'failed' | 'pending';
  fee: number;
}

class PortfolioService {
  private connection: Connection;

  constructor() {
    const rpcUrl = process.env.EXPO_PUBLIC_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
    this.connection = new Connection(rpcUrl, 'confirmed');
  }

  async getSolBalance(publicKey: string): Promise<number> {
    try {
      const balance = await this.connection.getBalance(new PublicKey(publicKey));
      return balance / LAMPORTS_PER_SOL;
    } catch (error) {
      console.error('Failed to get SOL balance:', error);
      return 0;
    }
  }

  async getTokens(publicKey: string): Promise<Token[]> {
    try {
      const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(
        new PublicKey(publicKey),
        { programId: TOKEN_PROGRAM_ID }
      );

      const tokens: Token[] = [];

      for (const accountInfo of tokenAccounts.value) {
        const parsedInfo = accountInfo.account.data.parsed.info;
        const balance = parsedInfo.tokenAmount.uiAmount;

        if (balance && balance > 0) {
          // Mock token data - in production, fetch from token registry/metadata
          tokens.push({
            address: parsedInfo.mint,
            symbol: 'UNKNOWN',
            name: 'Unknown Token',
            balance,
            decimals: parsedInfo.tokenAmount.decimals,
            value: balance * 10, // Mock price
            change24h: Math.random() * 20 - 10, // Mock change
          });
        }
      }

      return tokens;
    } catch (error) {
      console.error('Failed to get tokens:', error);
      return [];
    }
  }

  async getRecentTransactions(publicKey: string): Promise<Transaction[]> {
    try {
      const signatures = await this.connection.getSignaturesForAddress(
        new PublicKey(publicKey),
        { limit: 10 }
      );

      const transactions: Transaction[] = [];

      for (const sig of signatures) {
        transactions.push({
          signature: sig.signature,
          type: 'unknown',
          amount: 0, // Would parse transaction to get actual amount
          token: 'SOL',
          timestamp: sig.blockTime ? sig.blockTime * 1000 : Date.now(),
          status: sig.confirmationStatus === 'confirmed' ? 'confirmed' : 'pending',
          fee: 0.000005, // Mock fee
        });
      }

      return transactions;
    } catch (error) {
      console.error('Failed to get transactions:', error);
      return [];
    }
  }

  async getNFTs(publicKey: string): Promise<any[]> {
    // Implementation would use Metaplex or similar NFT standard
    return [];
  }
}

export const portfolioService = new PortfolioService();