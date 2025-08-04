import React, { useState, useEffect } from 'react';
import { getQueries, getResponseByQueryId, deleteQuery, clearDatabase } from '../utils/db';

const SearchHistory = ({ onSelectResult }) => {
  const [queries, setQueries] = useState([]);
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  // Load queries on component mount
  useEffect(() => {
    loadQueries();
  }, []);

  const loadQueries = () => {
    const history = getQueries();
    setQueries(history);
  };

  const handleViewDetails = (queryId) => {
    const response = getResponseByQueryId(queryId);
    if (response && response.success && response.data) {
      onSelectResult(response.data);
    } else {
      alert('Error: Could not load case details for this query.');
    }
  };

  const handleDeleteQuery = (queryId, e) => {
    e.stopPropagation();
    if (deleteQuery(queryId)) {
      loadQueries();
    }
  };

  const handleClearAll = () => {
    if (clearDatabase()) {
      setQueries([]);
      setIsConfirmingClear(false);
    }
  };

  const formatCourtType = (query) => {
    if (query.courtType === 'dhc') {
      return 'Delhi High Court';
    }
    if (query.courtType === 'dc' && query.districtCourt) {
      return `${query.districtCourt.charAt(0).toUpperCase() + query.districtCourt.slice(1)} District Court`;
    }
    return 'District Court';
  };

  if (queries.length === 0) {
    return (
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Search History</h2>
        <div className="text-center py-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="mt-4 text-gray-500">No search history yet</p>
          <p className="text-sm text-gray-400 mt-2">Your previous searches will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Search History</h2>
        <div>
          {isConfirmingClear ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Are you sure?</span>
              <button
                onClick={handleClearAll}
                className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md"
              >
                Yes, clear all
              </button>
              <button
                onClick={() => setIsConfirmingClear(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm px-3 py-1 rounded-md"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsConfirmingClear(true)}
              className="text-gray-600 hover:text-red-600 text-sm"
            >
              Clear All
            </button>
          )}
        </div>
      </div>
      
      <div className="divide-y divide-gray-200">
        {queries.map((query) => {
          // Format the timestamp
          const date = new Date(query.timestamp);
          const formattedDate = date.toLocaleDateString();
          const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          return (
            <div
              key={query.id}
              className="p-4 hover:bg-gray-50 cursor-pointer"
              onClick={() => handleViewDetails(query.id)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{query.caseType}{query.caseNumber}/{query.filingYear}</h3>
                  <p className="text-sm text-gray-500 mt-1">{formatCourtType(query)}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-gray-500">{formattedDate}, {formattedTime}</span>
                  <button
                    onClick={(e) => handleDeleteQuery(query.id, e)}
                    className="text-gray-400 hover:text-red-600"
                    title="Delete from history"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchHistory;