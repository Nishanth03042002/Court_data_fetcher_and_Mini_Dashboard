import React, { useState } from 'react';
import CaseSearchForm from './CaseSearchForm';
import CaseDetails from './CaseDetails';
import SearchHistory from './SearchHistory';
import Documentation from './Documentation';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [caseData, setCaseData] = useState(null);

  const handleSearchComplete = (data) => {
    setCaseData(data);
    setActiveTab('results');
  };

  const handleSelectHistoryResult = (data) => {
    setCaseData(data);
    setActiveTab('results');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Court-Data Fetcher & Mini-Dashboard</h1>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('search')}
            className={`${
              activeTab === 'search'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Search
          </button>
          <button
            onClick={() => setActiveTab('results')}
            className={`${
              activeTab === 'results'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${!caseData ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!caseData}
          >
            Results
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`${
              activeTab === 'history'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            History
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`${
              activeTab === 'docs'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Documentation
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      <div>
        {activeTab === 'search' && (
          <div className="max-w-2xl mx-auto">
            <CaseSearchForm onSearchComplete={handleSearchComplete} />
          </div>
        )}
        
        {activeTab === 'results' && caseData && (
          <CaseDetails caseData={caseData} />
        )}
        
        {activeTab === 'history' && (
          <SearchHistory onSelectResult={handleSelectHistoryResult} />
        )}
        
        {activeTab === 'docs' && (
          <Documentation />
        )}
      </div>
    </div>
  );
};

export default Dashboard;