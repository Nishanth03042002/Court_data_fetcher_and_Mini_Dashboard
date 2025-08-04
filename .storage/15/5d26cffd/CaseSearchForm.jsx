import React, { useState, useEffect } from 'react';
import { courtTypes, delhiHighCourtCaseTypes, districtCourtCaseTypes, filingYears } from '../models/caseTypes';
import { fetchCaseDetails } from '../utils/api';
import { logQuery, storeResponse } from '../utils/db';

const CaseSearchForm = ({ onSearchComplete }) => {
  const [courtType, setCourtType] = useState('dhc');
  const [districtCourt, setDistrictCourt] = useState('');
  const [caseType, setCaseType] = useState('');
  const [caseNumber, setCaseNumber] = useState('');
  const [filingYear, setFilingYear] = useState(new Date().getFullYear().toString());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [caseTypes, setCaseTypes] = useState([]);

  useEffect(() => {
    // Set case types based on selected court
    setCaseTypes(courtType === 'dhc' ? delhiHighCourtCaseTypes : districtCourtCaseTypes);
    
    // Reset case type when court changes
    setCaseType('');
    
    // Reset district court if not district court
    if (courtType !== 'dc') {
      setDistrictCourt('');
    }
  }, [courtType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!caseType) {
      setError('Please select a case type');
      return;
    }
    if (!caseNumber || caseNumber.trim() === '') {
      setError('Please enter a case number');
      return;
    }
    if (!filingYear) {
      setError('Please select a filing year');
      return;
    }
    if (courtType === 'dc' && !districtCourt) {
      setError('Please select a district court');
      return;
    }

    setLoading(true);

    try {
      // Log the query to our database
      const queryId = logQuery({
        courtType,
        districtCourt: courtType === 'dc' ? districtCourt : null,
        caseType,
        caseNumber,
        filingYear
      });

      // Fetch the case details
      const result = await fetchCaseDetails(
        courtType,
        caseType,
        caseNumber,
        filingYear,
        districtCourt
      );

      // Store the response
      storeResponse(queryId, result);

      if (result.success) {
        // Call the callback with the result
        onSearchComplete(result.data);
      } else {
        setError(result.error || 'Failed to fetch case details');
      }
    } catch (err) {
      console.error('Error during search:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Search Court Cases</h2>
      
      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6">
          {/* Court Type Selection */}
          <div>
            <label htmlFor="courtType" className="block text-sm font-medium text-gray-700">Court Type</label>
            <select
              id="courtType"
              name="courtType"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
              value={courtType}
              onChange={(e) => setCourtType(e.target.value)}
              disabled={loading}
            >
              {courtTypes.map((court) => (
                <option key={court.id} value={court.id}>
                  {court.name}
                </option>
              ))}
            </select>
          </div>

          {/* District Court Selection (visible only when District Court is selected) */}
          {courtType === 'dc' && (
            <div>
              <label htmlFor="districtCourt" className="block text-sm font-medium text-gray-700">District Court</label>
              <select
                id="districtCourt"
                name="districtCourt"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
                value={districtCourt}
                onChange={(e) => setDistrictCourt(e.target.value)}
                disabled={loading}
              >
                <option value="">Select District Court</option>
                {courtTypes.find(c => c.id === 'dc')?.districts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Case Type Selection */}
          <div>
            <label htmlFor="caseType" className="block text-sm font-medium text-gray-700">Case Type</label>
            <select
              id="caseType"
              name="caseType"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
              value={caseType}
              onChange={(e) => setCaseType(e.target.value)}
              disabled={loading}
            >
              <option value="">Select Case Type</option>
              {caseTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name} ({type.id})
                </option>
              ))}
            </select>
          </div>

          {/* Case Number Input */}
          <div>
            <label htmlFor="caseNumber" className="block text-sm font-medium text-gray-700">Case Number</label>
            <input
              type="text"
              id="caseNumber"
              name="caseNumber"
              placeholder="e.g. 12345"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              value={caseNumber}
              onChange={(e) => setCaseNumber(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Filing Year Selection */}
          <div>
            <label htmlFor="filingYear" className="block text-sm font-medium text-gray-700">Filing Year</label>
            <select
              id="filingYear"
              name="filingYear"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
              value={filingYear}
              onChange={(e) => setFilingYear(e.target.value)}
              disabled={loading}
            >
              {filingYears.map((year) => (
                <option key={year.id} value={year.id}>
                  {year.name}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className={`w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${
                loading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </span>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Please ensure correct case details. 
          <br />For demonstration purposes, ~20% of searches will show errors.
        </p>
      </div>
    </div>
  );
};

export default CaseSearchForm;