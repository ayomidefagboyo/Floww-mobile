import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { portfolioService, Token, Transaction } from '@/services/portfolioService';

export interface PortfolioState {
  totalValue: number;
  solBalance: number;
  tokens: Token[];
  nfts: any[];
  recentTransactions: Transaction[];
  isLoading: boolean;
  showBalance: boolean;
  lastRefresh: number;

  // Actions
  refreshPortfolio: (publicKey: string) => Promise<void>;
  toggleBalanceVisibility: () => void;
  setTokens: (tokens: Token[]) => void;
  setTransactions: (transactions: Transaction[]) => void;
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      totalValue: 0,
      solBalance: 0,
      tokens: [],
      nfts: [],
      recentTransactions: [],
      isLoading: false,
      showBalance: true,
      lastRefresh: 0,

      refreshPortfolio: async (publicKey: string) => {
        set({ isLoading: true });
        
        try {
          const [solBalance, tokens, transactions] = await Promise.all([
            portfolioService.getSolBalance(publicKey),
            portfolioService.getTokens(publicKey),
            portfolioService.getRecentTransactions(publicKey),
          ]);

          const totalValue = solBalance * 100 + tokens.reduce((sum, token) => sum + token.value, 0);

          set({
            totalValue,
            solBalance,
            tokens,
            recentTransactions: transactions,
            isLoading: false,
            lastRefresh: Date.now(),
          });
        } catch (error) {
          console.error('Failed to refresh portfolio:', error);
          set({ isLoading: false });
        }
      },

      toggleBalanceVisibility: () => {
        set(state => ({ showBalance: !state.showBalance }));
      },

      setTokens: (tokens: Token[]) => {
        set({ tokens });
      },

      setTransactions: (transactions: Transaction[]) => {
        set({ recentTransactions: transactions });
      },
    }),
    {
      name: 'portfolio-storage',
      partialize: (state) => ({
        showBalance: state.showBalance,
        lastRefresh: state.lastRefresh,
      }),
    }
  )
);