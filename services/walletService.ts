import { 
  Connection, 
  PublicKey, 
  Transaction, 
  LAMPORTS_PER_SOL,
} from '@solana/web3.js';
import { 
  transact,
  Web3MobileWallet,
} from '@solana-mobile/mobile-wallet-adapter-protocol-web3js';
import { Platform } from 'react-native';

class WalletService {
  private connection: Connection;
  private wallet: Web3MobileWallet | null = null;

  constructor() {
    const rpcUrl = process.env.EXPO_PUBLIC_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
    this.connection = new Connection(rpcUrl, 'confirmed');
  }

  async connect(): Promise<{ publicKey: PublicKey | null }> {
    if (Platform.OS === 'web') {
      // Fallback for web - would integrate with Phantom/Solflare browser extension
      throw new Error('Web wallet not implemented - use mobile app');
    }

    try {
      const wallet = await transact(async (wallet: Web3MobileWallet) => {
        const authResult = await wallet.authorize({
          cluster: 'mainnet-beta',
          identity: {
            name: 'Floww',
            uri: 'https://floww.app',
            icon: 'favicon.ico',
          },
        });

        return {
          wallet,
          publicKey: authResult.accounts[0]?.publicKey || null,
        };
      });

      this.wallet = wallet.wallet;
      
      return {
        publicKey: wallet.publicKey ? new PublicKey(wallet.publicKey) : null,
      };
    } catch (error) {
      console.error('Wallet connection failed:', error);
      throw new Error('Failed to connect wallet');
    }
  }

  async disconnect(): Promise<void> {
    if (this.wallet) {
      try {
        await transact(async (wallet: Web3MobileWallet) => {
          await wallet.deauthorize();
        });
      } catch (error) {
        console.error('Disconnect error:', error);
      }
      
      this.wallet = null;
    }
  }

  async getBalance(publicKey: PublicKey): Promise<number> {
    try {
      const balance = await this.connection.getBalance(publicKey);
      return balance / LAMPORTS_PER_SOL;
    } catch (error) {
      console.error('Failed to get balance:', error);
      return 0;
    }
  }

  async signTransaction(transaction: Transaction): Promise<Transaction> {
    if (!this.wallet) {
      throw new Error('Wallet not connected');
    }

    try {
      const signedTransactions = await transact(async (wallet: Web3MobileWallet) => {
        return await wallet.signTransactions({
          transactions: [transaction],
        });
      });

      return signedTransactions[0];
    } catch (error) {
      console.error('Transaction signing failed:', error);
      throw new Error('Failed to sign transaction');
    }
  }

  async signMessage(message: Uint8Array): Promise<Uint8Array> {
    if (!this.wallet) {
      throw new Error('Wallet not connected');
    }

    try {
      const signedMessages = await transact(async (wallet: Web3MobileWallet) => {
        return await wallet.signMessages({
          payloads: [message],
        });
      });

      return signedMessages[0];
    } catch (error) {
      console.error('Message signing failed:', error);
      throw new Error('Failed to sign message');
    }
  }

  async sendTransaction(transaction: Transaction): Promise<string> {
    try {
      // Get recent blockhash
      const { blockhash } = await this.connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;

      // Sign transaction
      const signedTransaction = await this.signTransaction(transaction);

      // Send transaction
      const signature = await this.connection.sendRawTransaction(
        signedTransaction.serialize()
      );

      // Confirm transaction
      await this.connection.confirmTransaction(signature, 'confirmed');

      return signature;
    } catch (error) {
      console.error('Failed to send transaction:', error);
      throw new Error('Failed to send transaction');
    }
  }
}

export const walletService = new WalletService();