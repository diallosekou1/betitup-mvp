import React, { useState } from 'react';

const ChartModule = ({ asset, scoreData }) => {
  const [activeOverlays, setActiveOverlays] = useState({
    rsi: true,
    macd: true,
    sma: false
  });

  if (!asset) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400 text-center">Select an asset to view charts</p>
      </div>
    );
  }

  const toggleOverlay = (overlay) => {
    setActiveOverlays(prev => ({
      ...prev,
      [overlay]: !prev[overlay]
    }));
  };

  // Simulated chart data points for visualization
  const chartData = generateMockChartData(asset);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden" data-testid={`chart-module-${asset.id}`}>
      {/* Chart Header */}
      <div className="border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white" data-testid="chart-title">
              {asset.name} Technical Analysis
            </h3>
            <p className="text-gray-400 text-sm">{asset.symbol}</p>
          </div>
          
          {/* Overlay Controls */}
          <div className="flex space-x-2">
            {Object.entries(activeOverlays).map(([overlay, isActive]) => (
              <button
                key={overlay}
                onClick={() => toggleOverlay(overlay)}
                className={`px-3 py-1 text-xs rounded font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-yellow-400 text-gray-900'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                data-testid={`overlay-toggle-${overlay}`}
              >
                {overlay.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="p-6">
        {/* Price Chart Simulation */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white font-medium">Price Action</h4>
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-gray-400">RSI: 
                <span className="text-white font-bold ml-1" data-testid="current-rsi">
                  {asset.rsi.toFixed(1)}
                </span>
              </span>
            </div>
          </div>
          
          {/* Simulated Price Chart */}
          <div className="h-48 bg-gray-800 rounded-lg p-4 relative overflow-hidden">
            <PriceChart data={chartData} asset={asset} />
            
            {/* Technical Overlays */}
            {activeOverlays.sma && (
              <div className="absolute top-2 left-2 space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-0.5 bg-blue-400"></div>
                  <span className="text-xs text-blue-400">RSI: {asset.rsi.toFixed(1)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-0.5 bg-purple-400"></div>
                  <span className="text-xs text-purple-400">MACD: {asset.macd.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Technical Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* RSI Indicator */}
          {activeOverlays.rsi && (
            <div className="bg-gray-800 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">RSI (14)</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Current RSI</span>
                  <span className="text-white font-bold" data-testid="rsi-current">
                    {asset.rsi.toFixed(1)}
                  </span>
                </div>
                
                {/* RSI Gauge */}
                <div className="relative">
                  <div className="w-full h-2 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full"></div>
                  <div 
                    className="absolute top-0 w-2 h-2 bg-white rounded-full transform -translate-x-1"
                    style={{ left: `${asset.rsi}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Oversold (30)</span>
                  <span>Neutral (50)</span>
                  <span>Overbought (70)</span>
                </div>
                
                <div className="text-sm">
                  <span className={`font-medium ${
                    asset.rsi < 30 ? 'text-green-400' : 
                    asset.rsi > 70 ? 'text-red-400' : 'text-yellow-400'
                  }`}>
                    {asset.rsi < 30 ? 'Oversold Signal' : 
                     asset.rsi > 70 ? 'Overbought Signal' : 'Neutral Zone'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* MACD Indicator */}
          {activeOverlays.macd && (
            <div className="bg-gray-800 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">MACD</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">MACD Line</span>
                  <span className={`font-bold ${asset.macd >= 0 ? 'text-green-400' : 'text-red-400'}`} data-testid="macd-current">
                    {asset.macd.toFixed(2)}
                  </span>
                </div>
                
                {/* MACD Histogram Simulation */}
                <div className="h-16 bg-gray-700 rounded flex items-end justify-center space-x-1 px-2 py-2">
                  {Array.from({ length: 20 }, (_, i) => {
                    const height = Math.random() * 60 + 20;
                    const isPositive = (i + asset.macd) % 3 !== 0;
                    return (
                      <div
                        key={i}
                        className={`w-1 ${isPositive ? 'bg-green-500' : 'bg-red-500'} rounded-t`}
                        style={{ height: `${height}%` }}
                      ></div>
                    );
                  })}
                </div>
                
                <div className="text-sm">
                  <span className={`font-medium ${asset.macd >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {asset.macd >= 0 ? 'Bullish Momentum' : 'Bearish Momentum'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Technical Summary */}
        <div className="mt-6 bg-gray-800 rounded-lg p-4">
          <h4 className="text-white font-medium mb-3">Technical Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <p className="text-gray-400 mb-1">Sentiment</p>
              <p className={`font-bold ${asset.sentiment === 'bullish' ? 'text-green-400' : asset.sentiment === 'bearish' ? 'text-red-400' : 'text-yellow-400'}`}>
                {asset.sentiment.charAt(0).toUpperCase() + asset.sentiment.slice(1)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 mb-1">Momentum</p>
              <p className={`font-bold ${asset.macd > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {asset.macd > 0 ? 'Positive' : 'Negative'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 mb-1">Volatility</p>
              <p className={`font-bold ${
                asset.volatility > 1.0 ? 'text-red-400' : 
                asset.volatility > 0.5 ? 'text-yellow-400' : 'text-green-400'
              }`}>
                {asset.volatility > 1.0 ? 'High' : asset.volatility > 0.5 ? 'Medium' : 'Low'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 mb-1">Volume</p>
              <p className={`font-bold ${asset.volume > 50000000 ? 'text-green-400' : 'text-yellow-400'}`}>
                {asset.volume > 50000000 ? 'High' : 'Normal'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple price chart simulation component
const PriceChart = ({ data, asset }) => {
  return (
    <div className="w-full h-full relative">
      {/* Simulated candlestick chart */}
      <div className="absolute inset-0 flex items-end justify-between px-2">
        {data.map((point, index) => (
          <div key={index} className="flex flex-col items-center space-y-1">
            {/* Price bar */}
            <div 
              className={`w-1 ${point.change >= 0 ? 'bg-green-400' : 'bg-red-400'} rounded-t`}
              style={{ 
                height: `${Math.max(point.height, 10)}%`,
                minHeight: '8px'
              }}
            ></div>
          </div>
        ))}
      </div>
      
      {/* Current RSI line */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 border-r-2 border-yellow-400 h-full opacity-50">
        <div className="absolute right-1 top-0 bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-bold">
          RSI: {asset.rsi.toFixed(1)}
        </div>
      </div>
    </div>
  );
};

// Generate mock chart data for visualization
const generateMockChartData = (asset) => {
  const points = [];
  let baseValue = asset.rsi;
  
  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.5) * asset.volatility * 10;
    baseValue = Math.max(0, Math.min(100, baseValue + change));
    points.push({
      value: baseValue,
      change: change,
      height: Math.random() * 80 + 20,
      volume: Math.random() * asset.volume * 0.5
    });
  }
  
  return points;
};

export default ChartModule;