import React from 'react';

const TradePanel = ({ asset, scoreData }) => {
  if (!asset) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400 text-center">Select an asset to view trading panel</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden" data-testid={`trade-panel-${asset.id}`}>
      {/* Header */}
      <div className="border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white" data-testid="trade-panel-title">
              Trading Information
            </h3>
            <p className="text-gray-400 text-sm">{asset.name} ({asset.symbol})</p>
          </div>
          
          {/* Analysis Only Badge */}
          <div className="px-4 py-2 bg-yellow-900 text-yellow-300 rounded-full text-sm font-medium border border-yellow-700">
            Analysis Only
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Execution Notice */}
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 border border-blue-700 rounded-lg p-6 mb-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">!</span>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg" data-testid="execution-notice-title">
                Execution Lives in TradeItUp
              </h4>
              <p className="text-blue-200 text-sm">BetItUp provides analysis only</p>
            </div>
          </div>
          
          <p className="text-blue-100 text-sm mb-4">
            This platform provides comprehensive market analysis and scoring. 
            To execute trades based on this analysis, use our trading platform <strong>TradeItUp</strong>.
          </p>
          
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
            data-testid="tradeitup-redirect-btn"
            onClick={() => {
              // Placeholder - would redirect to TradeItUp in real scenario
              alert('Would redirect to TradeItUp trading platform');
            }}
          >
            <span>🚀</span>
            <span>Open in TradeItUp</span>
          </button>
        </div>

        {/* Analysis Summary for Trading */}
        {scoreData && (
          <div className="space-y-4">
            <h4 className="text-white font-medium mb-4">Trading Analysis Summary</h4>
            
            {/* Key Metrics for Traders */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">BetItUp Score</span>
                  <span className={`text-2xl font-bold ${scoreData.ratingColor}`} data-testid="trade-score">
                    {scoreData.score}
                  </span>
                </div>
                <div className="mt-2">
                  <span className={`text-sm font-medium ${scoreData.ratingColor}`}>
                    {scoreData.rating}
                  </span>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Risk Level</span>
                  <span className={`text-lg font-bold ${
                    asset.volatility > 1.0 ? 'text-red-400' : 
                    asset.volatility > 0.5 ? 'text-yellow-400' : 'text-green-400'
                  }`} data-testid="risk-level">
                    {asset.volatility > 1.0 ? 'High' : asset.volatility > 0.5 ? 'Medium' : 'Low'}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-sm text-gray-400">
                    Volatility: {asset.volatility.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Trading Suggestions */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-3">Analysis-Based Suggestions</h5>
              <div className="space-y-2">
                {generateTradingSuggestions(asset, scoreData).map((suggestion, index) => (
                  <div key={index} className="flex items-start space-x-2" data-testid={`suggestion-${index}`}>
                    <span className="text-yellow-400 text-sm mt-0.5">•</span>
                    <p className="text-gray-300 text-sm">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Levels */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-3">Key Price Levels</h5>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Support Levels</p>
                  <div className="space-y-1">
                    <p className="text-green-400 text-sm font-medium" data-testid="support-1">
                      ${(asset.price * 0.95).toLocaleString()}
                    </p>
                    <p className="text-green-400 text-sm" data-testid="support-2">
                      ${(asset.price * 0.90).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Resistance Levels</p>
                  <div className="space-y-1">
                    <p className="text-red-400 text-sm font-medium" data-testid="resistance-1">
                      ${(asset.price * 1.05).toLocaleString()}
                    </p>
                    <p className="text-red-400 text-sm" data-testid="resistance-2">
                      ${(asset.price * 1.10).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Hours & Info */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-3">Market Information</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400 mb-1">Market Status</p>
                  <p className="text-green-400 font-medium" data-testid="market-status">
                    {asset.category === 'crypto' ? 'Open 24/7' : 'Market Hours'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Last Updated</p>
                  <p className="text-white font-medium" data-testid="last-updated">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Spread</p>
                  <p className="text-white font-medium" data-testid="spread">
                    ${(asset.price * 0.001).toFixed(4)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Min Position</p>
                  <p className="text-white font-medium" data-testid="min-position">
                    {asset.category === 'forex' ? '1,000 units' : '1 share'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800 border-l-4 border-yellow-400 rounded-r-lg">
          <div className="flex items-start space-x-3">
            <span className="text-yellow-400 text-lg">⚠️</span>
            <div>
              <p className="text-yellow-400 font-medium text-sm mb-1">Important Disclaimer</p>
              <p className="text-gray-300 text-xs leading-relaxed">
                BetItUp provides analysis and educational content only. This is not financial advice. 
                All trading decisions should be made through licensed brokers on the TradeItUp platform. 
                Past performance does not guarantee future results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to generate trading suggestions based on analysis
const generateTradingSuggestions = (asset, scoreData) => {
  const suggestions = [];
  
  if (scoreData.rating === 'Strong Buy') {
    suggestions.push(`Strong bullish signals detected - consider long positions`);
    suggestions.push(`High conviction trade opportunity with good risk/reward ratio`);
  } else if (scoreData.rating === 'Buy') {
    suggestions.push(`Positive momentum - suitable for moderate position sizing`);
    suggestions.push(`Watch for confirmation on higher timeframes`);
  } else if (scoreData.rating === 'Hold') {
    suggestions.push(`Mixed signals - wait for clearer direction`);
    suggestions.push(`Consider taking profits on existing positions`);
  } else {
    suggestions.push(`Weak technical setup - exercise caution`);
    suggestions.push(`Consider defensive strategies or avoid new positions`);
  }
  
  // RSI-based suggestions
  if (asset.rsi > 70) {
    suggestions.push(`Overbought conditions - potential reversal risk`);
  } else if (asset.rsi < 30) {
    suggestions.push(`Oversold conditions - potential bounce opportunity`);
  }
  
  // Volume-based suggestions
  if (asset.volume > 100000000) {
    suggestions.push(`High volume confirms price movement validity`);
  }
  
  // Volatility-based suggestions
  if (asset.volatility > 1.0) {
    suggestions.push(`High volatility - use appropriate position sizing`);
  }
  
  return suggestions.slice(0, 4); // Return max 4 suggestions
};

export default TradePanel;