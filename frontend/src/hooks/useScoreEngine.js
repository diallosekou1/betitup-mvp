import { useMemo } from 'react';

export const useScoreEngine = (asset) => {
  return useMemo(() => {
    if (!asset) return null;

    // Volatility scoring (higher volatility = higher risk/reward potential)
    const volatilityScore = asset.volatility > 1.0 ? 3 : asset.volatility > 0.6 ? 2 : 1;
    
    // Volume scoring (higher volume = better liquidity)
    const volumeScore = asset.volume > 50000000 ? 3 : asset.volume > 10000000 ? 2 : 1;
    
    // Sentiment scoring
    const sentimentScore = asset.sentiment === 'bullish' ? 3 : asset.sentiment === 'neutral' ? 2 : 1;
    
    // RSI scoring (oversold conditions = buying opportunity)
    const rsiScore = asset.rsi < 30 ? 3 : asset.rsi > 70 ? 1 : 2;
    
    // MACD scoring (positive MACD = upward momentum)
    const macdScore = asset.macd > 0 ? 3 : asset.macd > -1 ? 2 : 1;

    // Price momentum (current price vs SMA50)
    const momentumScore = asset.price > asset.sma50 ? 3 : asset.price > asset.sma200 ? 2 : 1;

    const totalScore = volatilityScore + volumeScore + sentimentScore + rsiScore + macdScore + momentumScore;
    const maxScore = 18; // 6 factors × 3 max points each
    const normalizedScore = Math.round((totalScore / maxScore) * 100);

    // Rating based on normalized score
    let rating = 'Avoid';
    let ratingColor = 'text-red-500';
    
    if (normalizedScore >= 75) {
      rating = 'Strong Buy';
      ratingColor = 'text-green-400';
    } else if (normalizedScore >= 60) {
      rating = 'Buy';
      ratingColor = 'text-green-300';
    } else if (normalizedScore >= 45) {
      rating = 'Hold';
      ratingColor = 'text-yellow-400';
    } else if (normalizedScore >= 30) {
      rating = 'Weak Hold';
      ratingColor = 'text-orange-400';
    }

    return {
      score: normalizedScore,
      rating,
      ratingColor,
      breakdown: {
        volatility: volatilityScore,
        volume: volumeScore,
        sentiment: sentimentScore,
        rsi: rsiScore,
        macd: macdScore,
        momentum: momentumScore
      },
      rationale: [
        `Volatility: ${volatilityScore}/3 (${asset.volatility.toFixed(2)})`,
        `Volume: ${volumeScore}/3 (${(asset.volume / 1000000).toFixed(1)}M)`,
        `Sentiment: ${sentimentScore}/3 (${asset.sentiment})`,
        `RSI: ${rsiScore}/3 (${asset.rsi.toFixed(1)})`,
        `MACD: ${macdScore}/3 (${asset.macd.toFixed(2)})`,
        `Momentum: ${momentumScore}/3 (Price vs SMA50)`
      ]
    };
  }, [asset]);
};

export default useScoreEngine;