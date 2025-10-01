export interface MarketToken {
  address: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  logoURI?: string;
}

class MarketService {
  private readonly baseUrl = 'https://api.coingecko.com/api/v3';

  async getTopTokens(limit = 50): Promise<MarketToken[]> {
    try {
      // Mock data for now - would integrate with real market data API
      const mockTokens: MarketToken[] = [
        {
          address: 'So11111111111111111111111111111111111111112',
          symbol: 'SOL',
          name: 'Solana',
          price: 100.25,
          change24h: 5.2,
          volume24h: 2500000000,
          marketCap: 45000000000,
          logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png',
        },
        {
          address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
          symbol: 'USDC',
          name: 'USD Coin',
          price: 1.0,
          change24h: 0.1,
          volume24h: 5000000000,
          marketCap: 25000000000,
          logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png',
        },
        // Add more mock tokens...
      ];

      return mockTokens.slice(0, limit);
    } catch (error) {
      console.error('Failed to get market data:', error);
      return [];
    }
  }

  async getTokenPrice(address: string): Promise<number> {
    try {
      // Mock implementation
      return Math.random() * 100;
    } catch (error) {
      console.error('Failed to get token price:', error);
      return 0;
    }
  }

  async searchTokens(query: string): Promise<MarketToken[]> {
    const allTokens = await this.getTopTokens(200);
    
    return allTokens.filter(token =>
      token.name.toLowerCase().includes(query.toLowerCase()) ||
      token.symbol.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export const marketService = new MarketService();