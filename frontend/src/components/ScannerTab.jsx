import React, { useState } from 'react';

const ScannerTab = ({ assets, onAssetSelect, selectedAsset }) => {
  const [activeCategory, setActiveCategory] = useState('stocks');
  
  const categories = [
    { id: 'stocks', name: 'Equity', icon: '📈' },
    { id: 'crypto', name: 'Digital', icon: '💎' },
    { id: 'forex', name: 'Currency', icon: '💱' }
  ];

  const filteredAssets = assets.filter(asset => asset.category === activeCategory);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden" data-testid="scanner-tab">
      {/* Category Tabs */}
      <div className="border-b border-gray-700">
        <div className="flex">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex-1 px-6 py-4 text-center font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-yellow-400 text-gray-900 border-b-2 border-yellow-400'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
              data-testid={`category-tab-${category.id}`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Asset List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredAssets.length === 0 ? (
          <div className="p-6 text-center text-gray-400">
            No assets available in this category
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {filteredAssets.map((asset) => (
              <AssetRow
                key={asset.id}
                asset={asset}
                isSelected={selectedAsset?.id === asset.id}
                onClick={() => onAssetSelect(asset)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const AssetRow = ({ asset, isSelected, onClick }) => {
  const changeColor = asset.change >= 0 ? 'text-green-400' : 'text-red-400';
  const changeIcon = asset.change >= 0 ? '↗' : '↘';
  
  return (
    <button
      onClick={onClick}
      className={`w-full px-6 py-4 text-left hover:bg-gray-800 transition-all duration-200 ${
        isSelected ? 'bg-gray-800 border-r-4 border-yellow-400' : ''
      }`}
      data-testid={`asset-row-${asset.id}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <div>
              <h4 className="font-semibold text-white" data-testid={`row-name-${asset.id}`}>
                {asset.name}
              </h4>
              <p className="text-sm text-gray-400" data-testid={`row-symbol-${asset.id}`}>
                {asset.symbol}
              </p>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <p className="font-bold text-white" data-testid={`row-price-${asset.id}`}>
            ${typeof asset.price === 'string' ? asset.price : asset.price.toLocaleString()}
          </p>
          <p className={`text-sm font-medium ${changeColor}`} data-testid={`row-change-${asset.id}`}>
            {changeIcon} {asset.change >= 0 ? '+' : ''}{asset.change.toFixed(2)} ({asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%)
          </p>
        </div>
      </div>
      
      {/* Quick Indicators */}
      <div className="flex items-center justify-between mt-3 text-xs">
        <div className="flex space-x-4 text-gray-400">
          <span>RSI: <span className="text-white">{asset.rsi.toFixed(1)}</span></span>
          <span>Vol: <span className="text-white">{(asset.volume / 1000000).toFixed(1)}M</span></span>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${
          asset.sentiment === 'bullish' ? 'bg-green-900 text-green-300' : 
          asset.sentiment === 'bearish' ? 'bg-red-900 text-red-300' : 
          'bg-gray-700 text-gray-300'
        }`}>
          {asset.sentiment}
        </div>
      </div>
    </button>
  );
};

export default ScannerTab;