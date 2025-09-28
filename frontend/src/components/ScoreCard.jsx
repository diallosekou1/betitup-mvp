import React from 'react';

const ScoreCard = ({ asset, scoreData }) => {
  if (!asset || !scoreData) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 animate-pulse">
        <div className="h-6 bg-gray-700 rounded mb-4"></div>
        <div className="h-8 bg-gray-700 rounded mb-3"></div>
        <div className="h-4 bg-gray-700 rounded mb-2"></div>
      </div>
    );
  }

  const changeColor = asset.change >= 0 ? 'text-green-400' : 'text-red-400';
  const changeIcon = asset.change >= 0 ? '↗' : '↘';

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-yellow-400 transition-all duration-300" data-testid={`score-card-${asset.id}`}>
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1" data-testid={`asset-name-${asset.id}`}>
            {asset.name}
          </h3>
          <p className="text-gray-400 text-sm" data-testid={`asset-symbol-${asset.id}`}>
            {asset.symbol} • {asset.category.toUpperCase()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white" data-testid={`asset-price-${asset.id}`}>
            ${asset.price.toLocaleString()}
          </p>
          <p className={`text-sm font-medium ${changeColor}`} data-testid={`asset-change-${asset.id}`}>
            {changeIcon} {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)} ({asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%)
          </p>
        </div>
      </div>

      {/* Score Display */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-300 font-medium">BetItUp Score</span>
          <span className="text-3xl font-bold text-yellow-400" data-testid={`score-value-${asset.id}`}>
            {scoreData.score}
          </span>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-300">Rating</span>
          <span className={`text-lg font-bold ${scoreData.ratingColor}`} data-testid={`rating-value-${asset.id}`}>
            {scoreData.rating}
          </span>
        </div>

        {/* Score Bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
          <div 
            className="h-2 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-400 transition-all duration-500"
            style={{ width: `${scoreData.score}%` }}
          ></div>
        </div>
      </div>

      {/* Technical Indicators */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-gray-400 text-xs mb-1">RSI</p>
          <p className="text-white font-bold" data-testid={`rsi-${asset.id}`}>{asset.rsi.toFixed(1)}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-gray-400 text-xs mb-1">MACD</p>
          <p className="text-white font-bold" data-testid={`macd-${asset.id}`}>{asset.macd.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-gray-400 text-xs mb-1">Volume</p>
          <p className="text-white font-bold" data-testid={`volume-${asset.id}`}>{(asset.volume / 1000000).toFixed(1)}M</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-gray-400 text-xs mb-1">Volatility</p>
          <p className="text-white font-bold" data-testid={`volatility-${asset.id}`}>{asset.volatility.toFixed(2)}</p>
        </div>
      </div>

      {/* Rationale */}
      <div className="border-t border-gray-700 pt-4">
        <p className="text-gray-400 text-sm mb-2 font-medium">Analysis Breakdown:</p>
        <div className="space-y-1">
          {scoreData.rationale.map((line, index) => (
            <p key={index} className="text-xs text-gray-300" data-testid={`rationale-${asset.id}-${index}`}>
              • {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;