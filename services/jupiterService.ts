export interface QuoteRequest {
  inputMint: string;
  outputMint: string;
  amount: number;
  slippageBps?: number;
}

export interface QuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  priceImpact: string;
  routePlan: any[];
}

class JupiterService {
  private readonly baseUrl = 'https://quote-api.jup.ag/v6';

  async getQuote(params: QuoteRequest): Promise<QuoteResponse> {
    const url = new URL(`${this.baseUrl}/quote`);
    
    url.searchParams.append('inputMint', params.inputMint);
    url.searchParams.append('outputMint', params.outputMint);
    url.searchParams.append('amount', params.amount.toString());
    
    if (params.slippageBps) {
      url.searchParams.append('slippageBps', params.slippageBps.toString());
    }

    try {
      const response = await fetch(url.toString());
      
      if (!response.ok) {
        throw new Error(`Jupiter API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get Jupiter quote:', error);
      throw new Error('Failed to get swap quote');
    }
  }

  async getSwapTransaction(quoteResponse: QuoteResponse, userPublicKey: string) {
    try {
      const response = await fetch(`${this.baseUrl}/swap`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quoteResponse,
          userPublicKey,
          wrapAndUnwrapSol: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`Jupiter swap error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get swap transaction:', error);
      throw new Error('Failed to create swap transaction');
    }
  }

  async executeSwap(quote: QuoteResponse): Promise<string> {
    // Mock implementation - would integrate with wallet service
    console.log('Executing swap with quote:', quote);
    
    // Simulate transaction processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return 'mock_transaction_signature';
  }

  async getTokenList(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/tokens`);
      
      if (!response.ok) {
        throw new Error(`Jupiter tokens API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get token list:', error);
      return [];
    }
  }
}

export const jupiterService = new JupiterService();