import { create } from 'zustand';
import { PublicKey } from '@solana/web3.js';
import { walletService } from '@/services/walletService';

export interface WalletState {
  publicKey: PublicKey | null;
  isConnected: boolean;
  isConnecting: boolean;
  balance: number;
  
  // Actions
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  refreshBalance: () => Promise<void>;
  signTransaction: (transaction: any) => Promise<any>;
  signMessage: (message: Uint8Array) => Promise<Uint8Array>;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  publicKey: null,
  isConnected: false,
  isConnecting: false,
  balance: 0,

  connect: async () => {
    set({ isConnecting: true });
    
    try {
      const wallet = await walletService.connect();
      
      if (wallet.publicKey) {
        set({ 
          publicKey: wallet.publicKey,
          isConnected: true,
          isConnecting: false,
        });
        
        // Refresh balance after connection
        await get().refreshBalance();
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      set({ isConnecting: false });
      throw error;
    }
  },

  disconnect: async () => {
    try {
      await walletService.disconnect();
      set({ 
        publicKey: null,
        isConnected: false,
        balance: 0,
      });
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
      throw error;
    }
  },

  refreshBalance: async () => {
    const { publicKey } = get();
    if (!publicKey) return;

    try {
      const balance = await walletService.getBalance(publicKey);
      set({ balance });
    } catch (error) {
      console.error('Failed to refresh balance:', error);
    }
  },

  signTransaction: async (transaction: any) => {
    return walletService.signTransaction(transaction);
  },

  signMessage: async (message: Uint8Array) => {
    return walletService.signMessage(message);
  },
}));