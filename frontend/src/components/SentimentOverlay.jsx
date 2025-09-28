import React, { useState } from 'react';

const SentimentOverlay = ({ asset }) => {
  const [showDetails, setShowDetails] = useState(false);

  if (!asset) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400 text-center">Select an asset to view sentiment</p>
      </div>
    );
  }

  // Generate sentiment score based on asset data
  const sentimentScore = calculateSentimentScore(asset);
  const marketSentiment = getMarketSentiment(asset);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden" data-testid={`sentiment-overlay-${asset.id}`}>
      {/* Header */}
      <div className="border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white" data-testid="sentiment-title">
              Market Sentiment
            </h3>
            <p className="text-gray-400 text-sm">{asset.name} Analysis</p>
          </div>
          
          {/* Overall Sentiment Badge */}
          <div className={`px-4 py-2 rounded-full font-bold text-sm ${
            asset.sentiment === 'bullish' ? 'bg-green-900 text-green-300 border border-green-700' :
            asset.sentiment === 'bearish' ? 'bg-red-900 text-red-300 border border-red-700' :
            'bg-gray-700 text-gray-300 border border-gray-600'
          }`} data-testid="overall-sentiment">
            {asset.sentiment.charAt(0).toUpperCase() + asset.sentiment.slice(1)}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Sentiment Meter */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-white font-medium">Sentiment Score</h4>
            <span className="text-2xl font-bold text-yellow-400" data-testid="sentiment-score">
              {sentimentScore}/100
            </span>
          </div>
          
          {/* Sentiment Bar */}
          <div className="w-full bg-gray-700 rounded-full h-3 mb-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${
                sentimentScore >= 70 ? 'bg-gradient-to-r from-green-500 to-green-400' :
                sentimentScore >= 40 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' :
                'bg-gradient-to-r from-red-500 to-red-400'
              }`}
              style={{ width: `${sentimentScore}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs text-gray-400">
            <span>Bearish</span>
            <span>Neutral</span>
            <span>Bullish</span>
          </div>
        </div>

        {/* Market Indicators */}
        <div className="grid grid-cols-3 gap-4">
          {marketSentiment.map((indicator, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-3 text-center">
              <div className={`text-2xl mb-2 ${indicator.color}`}>
                {indicator.icon}
              </div>
              <p className="text-white font-medium text-sm mb-1">{indicator.label}</p>
              <p className={`text-xs font-bold ${indicator.color}`}>
                {indicator.value}
              </p>
            </div>
          ))}
        </div>

        {/* News Headlines */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white font-medium">Recent Headlines</h4>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-yellow-400 text-sm hover:text-yellow-300 transition-colors"
              data-testid="toggle-news-details"
            >
              {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
          </div>

          <div className="space-y-3">
            {asset.news.map((headline, index) => (
              <NewsItem
                key={index}
                headline={headline}
                sentiment={asset.sentiment}
                showDetails={showDetails}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Social Sentiment (Simulated) */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h4 className="text-white font-medium mb-4">Social Media Buzz</h4>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Mentions (24h)</p>
              <p className="text-2xl font-bold text-white" data-testid="social-mentions">
                {Math.floor(Math.random() * 5000 + 1000).toLocaleString()}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">Engagement Rate</p>
              <p className="text-2xl font-bold text-white" data-testid="engagement-rate">
                {(Math.random() * 15 + 5).toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Hashtag Trends */}
          <div className="flex flex-wrap gap-2">
            {generateHashtags(asset).map((hashtag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs"
                data-testid={`hashtag-${index}`}
              >
                #{hashtag}
              </span>
            ))}
          </div>
        </div>

        {/* Fear & Greed Index (Simulated) */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h4 className="text-white font-medium mb-4">Market Fear & Greed</h4>
          
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-4xl font-bold text-yellow-400" data-testid="fear-greed-score">
                {sentimentScore}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {sentimentScore >= 75 ? 'Extreme Greed' :
                 sentimentScore >= 55 ? 'Greed' :
                 sentimentScore >= 45 ? 'Neutral' :
                 sentimentScore >= 25 ? 'Fear' : 'Extreme Fear'}
              </p>
            </div>
            
            <div className="text-right text-sm space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-400">Volatility: Low</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-400">Volume: Normal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${asset.sentiment === 'bullish' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                <span className="text-gray-400">Trend: {asset.sentiment}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// News Item Component
const NewsItem = ({ headline, sentiment, showDetails, index }) => {
  const sentimentIcon = sentiment === 'bullish' ? '📈' : sentiment === 'bearish' ? '📉' : '📊';
  const sentimentColor = sentiment === 'bullish' ? 'text-green-400' : sentiment === 'bearish' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div className="flex items-start space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors" data-testid={`news-item-${index}`}>
      <div className="flex-shrink-0">
        <span className="text-lg">{sentimentIcon}</span>
      </div>
      <div className="flex-1">
        <p className="text-gray-300 text-sm mb-1">{headline}</p>
        {showDetails && (
          <div className="flex items-center justify-between text-xs">
            <span className={`font-medium ${sentimentColor}`}>
              {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)} Signal
            </span>
            <span className="text-gray-500">
              {Math.floor(Math.random() * 60 + 5)} min ago
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper Functions
const calculateSentimentScore = (asset) => {
  let score = 50; // Base neutral score
  
  // Price change impact
  if (asset.changePercent > 2) score += 15;
  else if (asset.changePercent > 0) score += 8;
  else if (asset.changePercent < -2) score -= 15;
  else if (asset.changePercent < 0) score -= 8;
  
  // Volume impact
  if (asset.volume > 100000000) score += 10;
  else if (asset.volume > 50000000) score += 5;
  
  // RSI impact
  if (asset.rsi > 70) score -= 10; // Overbought
  else if (asset.rsi < 30) score += 10; // Oversold
  
  // MACD impact
  if (asset.macd > 0) score += 8;
  else score -= 8;
  
  return Math.max(0, Math.min(100, Math.round(score)));
};

const getMarketSentiment = (asset) => {
  return [
    {
      icon: '📊',
      label: 'Volume',
      value: asset.volume > 50000000 ? 'High' : 'Normal',
      color: asset.volume > 50000000 ? 'text-green-400' : 'text-yellow-400'
    },
    {
      icon: '📈',
      label: 'Momentum', 
      value: asset.macd > 0 ? 'Positive' : 'Negative',
      color: asset.macd > 0 ? 'text-green-400' : 'text-red-400'
    },
    {
      icon: '⚡',
      label: 'Volatility',
      value: asset.volatility > 1.0 ? 'High' : asset.volatility > 0.5 ? 'Med' : 'Low',
      color: asset.volatility > 1.0 ? 'text-red-400' : asset.volatility > 0.5 ? 'text-yellow-400' : 'text-green-400'
    }
  ];
};

const generateHashtags = (asset) => {
  const baseHashtags = [asset.symbol.toLowerCase().replace('/', ''), 'trading', 'analysis'];
  
  if (asset.category === 'crypto') {
    baseHashtags.push('crypto', 'blockchain', 'defi');
  } else if (asset.category === 'stocks') {
    baseHashtags.push('stocks', 'earnings', 'market');
  } else if (asset.category === 'forex') {
    baseHashtags.push('forex', 'fx', 'currency');
  }
  
  if (asset.sentiment === 'bullish') {
    baseHashtags.push('bullish', 'buy');
  } else if (asset.sentiment === 'bearish') {
    baseHashtags.push('bearish', 'sell');
  }
  
  return baseHashtags.slice(0, 6);
};

export default SentimentOverlay;