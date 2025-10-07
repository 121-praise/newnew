"use client";

import React, { useState } from 'react';
import { X, Search, ChevronDown, Minus, Plus, Grid, FileText, BarChart3, Home, Settings, HelpCircle, Download, Printer, ArrowRight } from 'lucide-react';

const BiddingResults: React.FC = () => {
  const [activeTab, setActiveTab] = useState('results');
  const [bidIteration, setBidIteration] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedBlocks, setExpandedBlocks] = useState<number[]>([]);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const incrementIteration = () => {
    setBidIteration(prev => prev + 1);
  };

  const decrementIteration = () => {
    setBidIteration(prev => Math.max(1, prev - 1));
  };

  const toggleBlock = (index: number) => {
    setExpandedBlocks(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleBlockClick = (block: string) => {
    setSelectedBlock(block);
  };

  const blocks = [
    'PPL-269', 'PPL-269', 'PPL-269', 'PPL-51', 'PPL-269', 'PPL-269', 
    'PPL-269', 'PPL-269', 'PPL-269', 'PPL-269', 'PPL-269'
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white px-2 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bidding Results</h1>
          </div>
          
        </div>

        {/* Tabs */}
        <div className="bg-white px-6 py-4">
          <div className="flex gap-3">
            <button
              onClick={() => handleTabChange('bidding')}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'bids'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Bids
            </button>
            <button
              onClick={() => handleTabChange('bidding/commercial-bids')}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'commercial-bids'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Commercial Bids
            </button>
            <button
              onClick={() => handleTabChange('bidding/results')}
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                activeTab === 'results'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Results
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex bg-gray-50">
          {/* Left Panel */}
          <div className="w-72 bg-white p-6 overflow-y-auto">
            {/* Bid Iteration */}
            <div className="mb-8">
              <h3 className="text-semibold font-bold text-gray-900 mb-1">Bid Iteration</h3>
              <p className="text-xs text-gray-500 mb-4">Lorem ipsum dolor sit</p>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={decrementIteration}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4 text-gray-600" />
                </button>
                <span className="text-2xl font-bold text-gray-900 min-w-[2rem] text-center">
                  {bidIteration}
                </span>
                <button 
                  onClick={incrementIteration}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Blocks */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-4">Blocks</h3>
              
              {/* Search */}
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>

              {/* Block List */}
              <div className="space-y-2">
                {blocks.map((block, index) => (
                  <button
                    key={index}
                    onClick={() => handleBlockClick(block)}
                    className="w-full flex items-center justify-between p-3 border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="text-sm text-gray-700 font-medium">{block}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            {selectedBlock ? (
              <div className="w-full max-w-2xl">
                {/* Winner Card */}
                <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-8 text-white relative overflow-hidden">
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-2 border-yellow-400 rounded-full opacity-20"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-yellow-400 rounded-full opacity-20"></div>
                  <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                    </div>
                    <div className="text-xs font-semibold">
                      NIGERIAN UPSTREAM<br/>PETROLEUM REGULATORY<br/>COMMISSION
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="flex flex-col items-center mb-6 relative">
                    <div className="relative">
                      <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
                        <div className="w-28 h-28 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-6xl font-bold text-white">1</span>
                        </div>
                      </div>
                      {/* Decorative corners */}
                      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-yellow-400"></div>
                      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400"></div>
                      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-yellow-400"></div>
                      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-yellow-400"></div>
                    </div>
                    
                    <h2 className="text-3xl font-bold mt-4 mb-2">Congratulations!</h2>
                    <div className="bg-yellow-500 text-green-900 px-4 py-1 rounded-full text-sm font-bold">
                      Winning Bidder
                    </div>
                    <p className="text-sm mt-2 opacity-90">
                      You emerged the winner of this Year's full Round Exercise
                    </p>
                  </div>

                  {/* Winner Details */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xs opacity-80 mb-1">Company Name:</p>
                        <p className="text-lg font-bold">ZAYA OIL & GAS</p>
                      </div>
                      <div>
                        <p className="text-xs opacity-80 mb-1">Score:</p>
                        <p className="text-lg font-bold">148.50</p>
                      </div>
                      <div>
                        <p className="text-xs opacity-80 mb-1">Block:</p>
                        <p className="text-lg font-bold">PPL 307 D0</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-green-900 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      View Score Breakdown
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                      <Printer className="w-4 h-4" />
                      Print
                    </button>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                      Reserved Bidders
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  You haven't selected any block
                </h2>
                <p className="text-sm text-gray-600 max-w-md">
                  Click on any of the block categories on the left side of the screen to view results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiddingResults;