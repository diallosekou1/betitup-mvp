import React from 'react';

const ForensicsPanel = ({ asset, scoreData }) => {
  if (!asset) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <p className="text-gray-400 text-center">Select an asset to view forensic analysis</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden" data-testid={`forensics-panel-${asset.id}`}>
      {/* Header */}
      <div className="border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white" data-testid="forensics-panel-title">
              Deep Forensic Analysis
            </h3>
            <p className="text-gray-400 text-sm">{asset.name} • Modular Scoring Breakdown</p>
          </div>
          
          {/* Analysis Mode Badge */}
          <div className="px-4 py-2 bg-blue-900 text-blue-300 rounded-full text-sm font-medium border border-blue-700">
            Forensic Mode
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Platform Notice */}
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 border border-blue-700 rounded-lg p-6 mb-6">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">🔬</span>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg" data-testid="platform-notice-title">
                Modular Asset Scoring Engine
              </h4>
              <p className="text-blue-200 text-sm">BetItUp provides forensic analysis only</p>
            </div>
          </div>
          
          <p className="text-blue-100 text-sm mb-4">
            This platform provides comprehensive forensic analysis and modular scoring for asset evaluation. 
            No execution logic is included - this is a <strong>research and analysis tool only</strong>.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-800 bg-opacity-50 rounded-lg p-3">
              <h5 className="text-blue-200 font-medium mb-2">Current Module</h5>
              <p className="text-blue-100 text-sm">Asset Scoring & Risk Assessment</p>
            </div>
            <div className="bg-purple-800 bg-opacity-50 rounded-lg p-3">
              <h5 className="text-purple-200 font-medium mb-2">Future Modules</h5>
              <p className="text-purple-100 text-sm">Sports, Civic, Advocacy Overlays</p>
            </div>
          </div>
        </div>

        {/* Forensic Analysis Summary */}
        {scoreData && (
          <div className="space-y-4">
            <h4 className="text-white font-medium mb-4">Forensic Scoring Analysis</h4>
            
            {/* Modular Scoring Breakdown */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-4">Modular Score Components</h5>
              <div className="space-y-3">
                {Object.entries(scoreData.breakdown).map(([module, score]) => (
                  <div key={module} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg" data-testid={`module-${module}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getModuleColor(score)}`}></div>
                      <span className="text-gray-300 capitalize">{module} Module</span>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-bold">{score}/3</span>
                      <p className="text-xs text-gray-400">{getModuleStatus(score)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Assessment Matrix */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-4">Risk Assessment Matrix</h5>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Overall Risk Score</p>
                  <div className="flex items-center space-x-2">
                    <span className={`text-2xl font-bold ${getRiskColor(asset.volatility)}`} data-testid="overall-risk">
                      {Math.round(asset.volatility * 100)}
                    </span>
                    <span className="text-gray-400">/100</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-2">Confidence Level</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-yellow-400" data-testid="confidence-level">
                      {Math.round((scoreData.score / 100) * 95)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Forensic Indicators */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-3">Key Forensic Indicators</h5>
              <div className="space-y-2">
                {generateForensicIndicators(asset, scoreData).map((indicator, index) => (
                  <div key={index} className="flex items-start space-x-2" data-testid={`indicator-${index}`}>
                    <span className="text-yellow-400 text-sm mt-0.5">•</span>
                    <p className="text-gray-300 text-sm">{indicator}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Overlays */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="text-white font-medium mb-3">Technical Overlay Analysis</h5>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">RSI Overlay</p>
                  <div className="flex items-center justify-between">
                    <p className="text-white font-bold" data-testid="rsi-overlay">{asset.rsi}</p>
                    <span className={`text-xs px-2 py-1 rounded ${getRSIStatus(asset.rsi).color}`}>
                      {getRSIStatus(asset.rsi).status}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">MACD Overlay</p>
                  <div className="flex items-center justify-between">
                    <p className="text-white font-bold" data-testid="macd-overlay">{asset.macd}</p>
                    <span className={`text-xs px-2 py-1 rounded ${asset.macd > 0 ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                      {asset.macd > 0 ? 'Positive' : 'Negative'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metadata Analysis */}
            {asset.metadata && (
              <div className="bg-gray-800 rounded-lg p-4">
                <h5 className="text-white font-medium mb-3">Asset Metadata</h5>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400 mb-1">Asset Type</p>
                    <p className="text-white font-medium" data-testid="metadata-type">
                      {asset.metadata.type || 'Unknown'}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Risk Profile</p>
                    <p className="text-white font-medium" data-testid="metadata-risk">
                      {asset.metadata.risk_profile || 'Unassigned'}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Sector</p>
                    <p className="text-white font-medium" data-testid="metadata-sector">
                      {asset.metadata.sector || 'Unclassified'}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Analysis ID</p>
                    <p className="text-white font-medium" data-testid="analysis-id">
                      {asset.id}-{Date.now().toString().slice(-6)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800 border-l-4 border-yellow-400 rounded-r-lg">
          <div className="flex items-start space-x-3">
            <span className="text-yellow-400 text-lg">⚠️</span>
            <div>
              <p className="text-yellow-400 font-medium text-sm mb-1">Platform Disclaimer</p>
              <p className="text-gray-300 text-xs leading-relaxed">
                BetItUp is a modular asset scoring engine for forensic analysis and research purposes only. 
                This platform contains no execution logic and is not designed for trading or investment decisions. 
                All analyses are sandboxed and experimental.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Functions
const getModuleColor = (score) => {
  if (score >= 3) return 'bg-green-400';
  if (score >= 2) return 'bg-yellow-400';
  return 'bg-red-400';
};

const getModuleStatus = (score) => {
  if (score >= 3) return 'Strong';
  if (score >= 2) return 'Moderate';
  return 'Weak';
};

const getRiskColor = (volatility) => {
  if (volatility > 0.7) return 'text-red-400';
  if (volatility > 0.4) return 'text-yellow-400';
  return 'text-green-400';
};

const getRSIStatus = (rsi) => {
  if (rsi > 70) return { status: 'Overbought', color: 'bg-red-900 text-red-300' };
  if (rsi < 30) return { status: 'Oversold', color: 'bg-green-900 text-green-300' };
  return { status: 'Neutral', color: 'bg-gray-700 text-gray-300' };
};

const generateForensicIndicators = (asset, scoreData) => {
  const indicators = [];
  
  indicators.push(`Asset ${asset.name} exhibits ${asset.volatility > 0.5 ? 'high' : 'low'} volatility characteristics`);
  indicators.push(`Sentiment analysis indicates ${asset.sentiment} behavioral patterns`);
  indicators.push(`Volume index of ${asset.volume}K suggests ${asset.volume > 200000 ? 'high' : 'normal'} activity levels`);
  
  if (asset.rsi > 70) {
    indicators.push('RSI overlay shows potential overbought conditions');
  } else if (asset.rsi < 30) {
    indicators.push('RSI overlay indicates potential oversold conditions');
  }
  
  indicators.push(`MACD overlay shows ${asset.macd > 0 ? 'positive' : 'negative'} momentum signals`);
  indicators.push(`Overall forensic score: ${scoreData.score}/100 (${scoreData.rating})`);
  
  return indicators;
};

export default ForensicsPanel;