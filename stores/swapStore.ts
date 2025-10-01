import { create } from 'zustand';
import { jupiterService, QuoteResponse } from '@/services/jupiterService';
import { Token } from '@/services/portfolioService';

export interface SwapState {
  fromToken: Token | null;
  toToken: Token | null;
  fromAmount: string;
  toAmount: string;
  quote: QuoteResponse | null;
  slippage: number;
  isLoading: boolean;
  
  // Actions
  setFromToken: (token: Token | null) => void;
  setToToken: (token: Token | null) => void;
  setFromAmount: (amount: string) => void;
  setSlippage: (slippage: number) => void;
  getQuote: () => Promise<void>;
  executeSwap: () => Promise<void>;
  swapTokens: () => void;
  reset: () => void;
}

export const useSwapStore = create<SwapState>((set, get) => ({
  fromToken: null,
  toToken: null,
  fromAmount: '',
  toAmount: '',
  quote: null,
  slippage: 0.5,
  isLoading: false,

  setFromToken: (token: Token | null) => {
    set({ fromToken: token, quote: null, toAmount: '' });
  },

  setToToken: (token: Token | null) => {
    set({ toToken: token, quote: null, toAmount: '' });
  },

  setFromAmount: (amount: string) => {
    set({ fromAmount: amount, quote: null, toAmount: '' });
  },

  setSlippage: (slippage: number) => {
    set({ slippage });
  },

  getQuote: async () => {
    const { fromToken, toToken, fromAmount } = get();
    
    if (!fromToken || !toToken || !fromAmount || parseFloat(fromAmount) <= 0) {
      return;
    }

    set({ isLoading: true });

    try {
      const quote = await jupiterService.getQuote({
        inputMint: fromToken.address,
        outputMint: toToken.address,
        amount: parseFloat(fromAmount) * Math.pow(10, fromToken.decimals),
        slippageBps: get().slippage * 100,
      });

      const outputAmount = quote.outAmount / Math.pow(10, toToken.decimals);
      
      set({ 
        quote,
        toAmount: outputAmount.toString(),
        isLoading: false,
      });
    } catch (error) {
      console.error('Failed to get quote:', error);
      set({ isLoading: false });
    }
  },

  executeSwap: async () => {
    const { quote, fromToken, toToken } = get();
    
    if (!quote || !fromToken || !toToken) {
      throw new Error('Missing required swap data');
    }

    set({ isLoading: true });

    try {
      const result = await jupiterService.executeSwap(quote);
      
      // Reset swap state after successful swap
      set({
        fromAmount: '',
        toAmount: '',
        quote: null,
        isLoading: false,
      });

      return result;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  swapTokens: () => {
    const { fromToken, toToken } = get();
    set({ 
      fromToken: toToken,
      toToken: fromToken,
      fromAmount: '',
      toAmount: '',
      quote: null,
    });
  },

  reset: () => {
    set({
      fromToken: null,
      toToken: null,
      fromAmount: '',
      toAmount: '',
      quote: null,
      isLoading: false,
    });
  },
}));