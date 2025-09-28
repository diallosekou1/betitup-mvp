import React, { useState, useEffect } from "react";
import "@/App.css";
import mockAssets from "./data/mockAssets.json";
import { useScoreEngine } from "./hooks/useScoreEngine";
import ScoreCard from "./components/ScoreCard";
import ScannerTab from "./components/ScannerTab";
import ChartModule from "./components/ChartModule";
import SentimentOverlay from "./components/SentimentOverlay";
import TradePanel from "./components/TradePanel";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const scoreData = useScoreEngine(selectedAsset);

  const viewOptions = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'charts', name: 'Charts', icon: '📈' },
    { id: 'sentiment', name: 'Sentiment', icon: '🎯' },
    { id: 'trading', name: 'Trading', icon: '⚡' }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setSelectedAsset(mockAssets[0]); // Default to first asset
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleAssetSelect = (asset) => {
    setSelectedAsset(asset);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center" data-testid="loading-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-white mb-2">BetItUp</h2>
          <p className="text-gray-400">Bet Smarter. Win Bigger.</p>
          <p className="text-sm text-gray-500 mt-2">Loading market analysis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center font-bold text-gray-900" data-testid="app-logo">
              B
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white" data-testid="app-title">BetItUp</h1>
              <p className="text-sm text-gray-400" data-testid="app-tagline">Bet Smarter. Win Bigger.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="px-3 py-1 bg-green-900 text-green-300 rounded-full text-sm font-medium" data-testid="market-status">
              ● Markets Open
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Analysis Mode</p>
              <p className="text-xs text-yellow-400 font-medium">No Trading • Research Only</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Asset Scanner - Fixed Position */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white mb-2" data-testid="scanner-title">Asset Scanner</h2>
              <p className="text-gray-400 text-sm">Select an asset to analyze</p>
            </div>
            <ScannerTab
              assets={mockAssets}
              onAssetSelect={handleAssetSelect}
              selectedAsset={selectedAsset}
            />
          </div>

          {/* Dynamic Content Area */}
          <div className="lg:col-span-3">
            {/* View Navigation */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2" data-testid="content-title">
                    {viewOptions.find(v => v.id === activeView)?.name || 'Analysis'} 
                    {selectedAsset && <span className="text-gray-400 ml-2">• {selectedAsset.name}</span>}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {activeView === 'dashboard' && 'Comprehensive asset analysis and scoring'}
                    {activeView === 'charts' && 'Technical indicators and price analysis'}
                    {activeView === 'sentiment' && 'Market sentiment and social analysis'}
                    {activeView === 'trading' && 'Trading information and analysis summary'}
                  </p>
                </div>
              </div>

              {/* View Tabs */}
              <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
                {viewOptions.map((view) => (
                  <button
                    key={view.id}
                    onClick={() => setActiveView(view.id)}
                    className={`flex-1 px-4 py-2 text-center font-medium transition-all duration-200 rounded-md ${
                      activeView === view.id
                        ? 'bg-yellow-400 text-gray-900'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                    data-testid={`view-tab-${view.id}`}
                  >
                    <span className="mr-2">{view.icon}</span>
                    {view.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic View Content */}
            <div className="space-y-6">
              {selectedAsset && scoreData ? (
                <>
                  {/* Dashboard View */}
                  {activeView === 'dashboard' && (
                    <div className="space-y-6">
                      <ScoreCard asset={selectedAsset} scoreData={scoreData} />
                      
                      {/* Quick Stats */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">SMA 50</p>
                          <p className="text-xl font-bold text-white" data-testid="sma50-value">
                            ${selectedAsset.sma50.toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">SMA 200</p>
                          <p className="text-xl font-bold text-white" data-testid="sma200-value">
                            ${selectedAsset.sma200.toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">24h Volume</p>
                          <p className="text-xl font-bold text-white" data-testid="volume-value">
                            {(selectedAsset.volume / 1000000).toFixed(1)}M
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">Volatility</p>
                          <p className="text-xl font-bold text-white" data-testid="volatility-value">
                            {selectedAsset.volatility.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* News Section */}
                      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
                        <h3 className="text-lg font-bold text-white mb-4" data-testid="news-title">
                          Recent Headlines
                        </h3>
                        <div className="space-y-3">
                          {selectedAsset.news.map((headline, index) => (
                            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-800 rounded-lg">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                selectedAsset.sentiment === 'bullish' ? 'bg-green-400' : 
                                selectedAsset.sentiment === 'bearish' ? 'bg-red-400' : 'bg-yellow-400'
                              }`}></div>
                              <p className="text-gray-300 text-sm flex-1" data-testid={`news-item-${index}`}>
                                {headline}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Charts View */}
                  {activeView === 'charts' && (
                    <ChartModule asset={selectedAsset} scoreData={scoreData} />
                  )}

                  {/* Sentiment View */}
                  {activeView === 'sentiment' && (
                    <SentimentOverlay asset={selectedAsset} />
                  )}

                  {/* Trading View */}
                  {activeView === 'trading' && (
                    <TradePanel asset={selectedAsset} scoreData={scoreData} />
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <p className="text-gray-400 text-lg mb-2">Select an asset to begin analysis</p>
                  <p className="text-gray-500 text-sm">Choose from stocks, crypto, or forex in the scanner</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 px-6 py-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            BetItUp Analysis Platform • Research Only • No Trading Functionality
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Data is simulated for demonstration purposes
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;