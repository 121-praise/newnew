"use client";
import React, { useState } from 'react';
import { X, Search, ChevronDown, Minus, Plus, Grid, FileText, BarChart3, Home, Settings, HelpCircle, Printer } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Modal } from 'antd';

const BiddingResults = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [bidIteration, setBidIteration] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedBlocks, setExpandedBlocks] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const incrementIteration = () => {
    setBidIteration(prev => prev + 1);
  };

  const decrementIteration = () => {
    setBidIteration(prev => Math.max(1, prev - 1));
  };

  const toggleBlock = (index) => {
    setExpandedBlocks(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleBlockClick = (block) => {
    setSelectedBlock(block);
  };

  const blocks = [
    'PPL-269', 'PPL-269', 'PPL-269', 'PPL-51', 'PPL-269', 'PPL-269', 
    'PPL-269', 'PPL-307', 'PPL-269', 'PPL-269', 'PPL-269'
  ];

  const isResultsPage = pathname === '/bidding/results';

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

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
            <Link
              href="/bidding"
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                pathname === '/bidding'
                  ? 'bg-[#0e9145] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Bids
            </Link>
            <Link
              href="/bidding/commercial-bids"
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                pathname === '/bidding/commercial-bids'
                  ? 'bg-[#0e9145] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Commercial Bids
            </Link>
            <Link
              href="/bidding/results"
              className={`px-8 py-3 rounded-full text-sm font-medium transition-colors ${
                pathname === '/bidding/results'
                  ? 'bg-[#0e9145] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Results
            </Link>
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
              <div className="w-full max-w-4xl">
                {/* Winner Card */}
                <div 
                  className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-10 text-white relative overflow-hidden"
                  style={{
                    backgroundImage: 'url(/assets/icons/companies/Certificate.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundBlendMode: 'overlay'
                  }}
                >
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-2 border-yellow-400 rounded-full opacity-20"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-yellow-400 rounded-full opacity-20"></div>
                  <Image
                    src="/assets/icons/companies/winning.svg"
                    alt="Decorative"
                    width={16}
                    height={16}
                    className="absolute top-1/2 right-1/4"
                  />
                  
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-6 relative z-10">
                    <Image
                      src="/assets/images/auth/company-logo.png"
                      alt="Company Logo"
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div className="text-xs font-semibold">
                      NIGERIAN UPSTREAM<br/>PETROLEUM REGULATORY<br/>COMMISSION
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="flex flex-col items-center mb-6 relative z-10">
                    {selectedBlock === 'PPL-51' || selectedBlock === 'PPL-307' ? (
                      <>
                        <div className="relative">
                          <span className="text-6xl font-bold text-white">
                            {selectedBlock === 'PPL-51' ? '2' : '3'}
                          </span>
                        </div>
                        <Image
                          src="/assets/icons/companies/reserved-bidder.svg"
                          alt="Reserved Bidder"
                          width={140}
                          height={28}
                          className="mt-2"
                        />
                      </>
                    ) : (
                      <>
                        <Image
                          src="/assets/icons/companies/winning.svg"
                          alt="Winning Bidder"
                          width={140}
                          height={28}
                          className="mt-2"
                        />
                        <p className="text-sm mt-2 opacity-90">
                          You emerged the winner of this Years full Round Exercise
                        </p>
                      </>
                    )}
                  </div>

                  {/* Winner Details */}
                  <div className="bg-green-700 rounded-xl p-6 mt-6 relative z-10">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xs text-white opacity-80 mb-1">Company Name:</p>
                        <p className="text-lg font-bold text-white">ZAYA OIL & GAS</p>
                      </div>
                      <div>
                        <p className="text-xs text-white opacity-80 mb-1">Score:</p>
                        <p className="text-lg font-bold text-white">148.50</p>
                      </div>
                      <div>
                        <p className="text-xs text-white opacity-80 mb-1">Block:</p>
                        <p className="text-lg font-bold text-white">{selectedBlock}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6 relative z-10 justify-between">
                    <div className="flex gap-3">
                      <button 
                        className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
                        onClick={showModal}
                      >
                        View Score Breakdown
                      </button>
                      <button className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                        <Image
                          src="/assets/icons/companies/document-download2.svg"
                          alt="Download"
                          width={16}
                          height={16}
                        />
                        Download
                      </button>
                      <button className="bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                        <Printer className="w-4 h-4" />
                        Print
                      </button>
                    </div>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                      <Image
                        src="/assets/icons/companies/arrow-right.svg"
                        alt="Arrow Right"
                        width={16}
                        height={16}
                      />
                      Reserved Bidders
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  You havent selected any block
                </h2>
                <p className="text-sm text-gray-600 max-w-md">
                  Click on any of the block categories on the left side of the screen to view results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal
        title="Bid Score Breakdown"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
        width={500}
      >
        <div className="py-4">
          {/* Table Header */}
          <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
            <span className="text-sm font-semibold text-gray-700">Category</span>
            <span className="text-sm font-semibold text-gray-700">Score</span>
          </div>

          {/* Table Rows */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">2D Seismic Acquisition</span>
              <span className="text-sm text-gray-900 font-medium">10</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Appraisal Well</span>
              <span className="text-sm text-gray-900 font-medium">60</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Appraisal Well</span>
              <span className="text-sm text-gray-900 font-medium">10</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Seismic Processing</span>
              <span className="text-sm text-gray-900 font-medium">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Signature Bonus</span>
              <span className="text-sm text-gray-900 font-medium">18,574,230,714,28,573</span>
            </div>
          </div>

          {/* Total Score Bar */}
          <div className="mt-6 bg-[#0e9145] text-white px-4 py-3 rounded-lg flex justify-between items-center">
            <span className="font-semibold text-sm">Total Score</span>
            <span className="font-semibold text-sm">4,574,230,714,28,573</span>
          </div>

          {/* Close Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleOk}
              className="bg-[#0e9145] hover:bg-[#0c7a38] text-white px-8 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BiddingResults;