import React, { useState, useEffect } from "react";
import "@/App.css";
import mockAssets from "./data/mockAssets.json";
import { useScoreEngine } from "./hooks/useScoreEngine";
import ScoreCard from "./components/ScoreCard";
import ScannerTab from "./components/ScannerTab";
import ChartModule from "./components/ChartModule";
import SentimentOverlay from "./components/SentimentOverlay";
import ForensicsPanel from "./components/TradePanel";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const scoreData = useScoreEngine(selectedAsset);

  const viewOptions = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'charts', name: 'Analytics', icon: '📈' },
    { id: 'sentiment', name: 'Sentiment', icon: '🎯' },
    { id: 'forensics', name: 'Forensics', icon: '🔬' }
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
    return <LoadingSpinner message="Initializing BetItUp forensic analysis engine..." />;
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
            <div className="px-3 py-1 bg-blue-900 text-blue-300 rounded-full text-sm font-medium" data-testid="system-status">
              ● Analysis Engine Active
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Forensic Mode</p>
              <p className="text-xs text-yellow-400 font-medium">Modular Asset Scoring Engine</p>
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
              <p className="text-gray-400 text-sm">Select an asset for forensic analysis</p>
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
                    {activeView === 'dashboard' && 'Comprehensive asset scoring and risk assessment'}
                    {activeView === 'charts' && 'Technical overlay analysis and pattern recognition'}
                    {activeView === 'sentiment' && 'Sentiment analysis and behavioral indicators'}
                    {activeView === 'forensics' && 'Deep forensic analysis and modular scoring breakdown'}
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
                      
                      {/* Asset Metadata */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">Risk Profile</p>
                          <p className="text-xl font-bold text-white" data-testid="risk-profile">
                            {selectedAsset.metadata?.risk_profile || 'Unknown'}
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">Asset Type</p>
                          <p className="text-xl font-bold text-white" data-testid="asset-type">
                            {selectedAsset.metadata?.type || 'Generic'}
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">Volume Index</p>
                          <p className="text-xl font-bold text-white" data-testid="volume-index">
                            {(selectedAsset.volume / 1000).toFixed(1)}K
                          </p>
                        </div>
                        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-center">
                          <p className="text-gray-400 text-sm mb-1">Volatility</p>
                          <p className="text-xl font-bold text-white" data-testid="volatility-value">
                            {selectedAsset.volatility.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Analysis Summary */}
                      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
                        <h3 className="text-lg font-bold text-white mb-4" data-testid="analysis-summary-title">
                          Modular Analysis Overview
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">Volatility Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.volatility}/3</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">Volume Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.volume}/3</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">Sentiment Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.sentiment}/3</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">RSI Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.rsi}/3</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">MACD Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.macd}/3</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-400">Momentum Score</span>
                              <span className="text-white font-bold">{scoreData.breakdown.momentum}/3</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Analytics View */}
                  {activeView === 'charts' && (
                    <ChartModule asset={selectedAsset} scoreData={scoreData} />
                  )}

                  {/* Sentiment View */}
                  {activeView === 'sentiment' && (
                    <SentimentOverlay asset={selectedAsset} />
                  )}

                  {/* Forensics View */}
                  {activeView === 'forensics' && (
                    <ForensicsPanel asset={selectedAsset} scoreData={scoreData} />
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔬</span>
                  </div>
                  <p className="text-gray-400 text-lg mb-2">Select an asset to begin forensic analysis</p>
                  <p className="text-gray-500 text-sm">Choose from available assets in the scanner</p>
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
            BetItUp Forensic Analysis Platform • Modular Asset Scoring Engine • No Execution Logic
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Sandboxed analysis for research and forensic purposes only
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;