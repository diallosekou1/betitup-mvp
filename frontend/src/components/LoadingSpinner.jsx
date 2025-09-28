import React from 'react';

const LoadingSpinner = ({ message = "Loading market analysis..." }) => {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-center" data-testid="loading-screen">
        {/* Animated Logo */}
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center font-bold text-gray-900 text-2xl mx-auto animate-pulse">
            B
          </div>
          <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-yellow-400 animate-spin mx-auto">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
          </div>
        </div>
        
        {/* App Name */}
        <h2 className="text-3xl font-bold text-white mb-2 animate-fadeIn">BetItUp</h2>
        <p className="text-yellow-400 font-medium mb-4 animate-fadeIn delay-100">Bet Smarter. Win Bigger.</p>
        
        {/* Loading Message */}
        <div className="space-y-2">
          <p className="text-sm text-gray-400 animate-fadeIn delay-200">{message}</p>
          
          {/* Loading dots */}
          <div className="flex justify-center space-x-1 animate-fadeIn delay-300">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>

        {/* Market Status */}
        <div className="mt-8 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg inline-block animate-fadeIn delay-500">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">Connecting to markets...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;