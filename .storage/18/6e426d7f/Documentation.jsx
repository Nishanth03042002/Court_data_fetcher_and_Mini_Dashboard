import React from 'react';

const Documentation = () => {
  return (
    <div className="bg-white shadow-sm rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Documentation & Help</h2>
      
      <div className="prose max-w-none">
        <section className="mb-8">
          <h3 className="text-lg font-medium text-gray-900">About This Application</h3>
          <p className="text-gray-600 mt-2">
            This Court-Data Fetcher &amp; Mini-Dashboard is designed to help legal professionals, 
            researchers, and individuals easily search and retrieve case information from 
            various courts. Currently, the application supports searching for cases from the Delhi High Court 
            and various District Courts.
          </p>
        </section>
        
        <section className="mb-8">
          <h3 className="text-lg font-medium text-gray-900">How to Search for Cases</h3>
          <ol className="list-decimal pl-5 mt-3 space-y-2 text-gray-600">
            <li>
              <span className="font-medium text-gray-700">Select Court Type:</span> Choose between Delhi High Court or District Court.
            </li>
            <li>
              <span className="font-medium text-gray-700">Select District Court (if applicable):</span> If you selected District Court, choose the specific district court from the dropdown.
            </li>
            <li>
              <span className="font-medium text-gray-700">Select Case Type:</span> Choose the appropriate case type (e.g., Criminal Appeal, Writ Petition).
            </li>
            <li>
              <span className="font-medium text-gray-700">Enter Case Number:</span> Input the numerical part of the case number only.
            </li>
            <li>
              <span className="font-medium text-gray-700">Select Filing Year:</span> Choose the year in which the case was filed.
            </li>
            <li>
              <span className="font-medium text-gray-700">Click Search:</span> Submit your search and view the results.
            </li>
          </ol>
        </section>
        
        <section className="mb-8">
          <h3 className="text-lg font-medium text-gray-900">Understanding Case Information</h3>
          <div className="mt-3 space-y-3 text-gray-600">
            <p>
              The case details view provides comprehensive information about a case:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium text-gray-700">Case ID:</span> The complete case identifier including type, number, and year.</li>
              <li><span className="font-medium text-gray-700">Status:</span> Current status of the case (Pending, Disposed, or Final Judgment).</li>
              <li><span className="font-medium text-gray-700">Parties:</span> Information about petitioners, respondents, and advocates.</li>
              <li><span className="font-medium text-gray-700">Hearing History:</span> Past and upcoming hearing dates with details.</li>
              <li><span className="font-medium text-gray-700">Orders & Judgments:</span> List of orders passed in the case with download links.</li>
            </ul>
          </div>
        </section>
        
        <section className="mb-8">
          <h3 className="text-lg font-medium text-gray-900">Search History</h3>
          <p className="text-gray-600 mt-2">
            All your searches are saved locally in your browser. You can:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
            <li>Click on any previous search to view the case details again</li>
            <li>Delete individual searches from your history</li>
            <li>Clear your entire search history</li>
          </ul>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  Your search history is stored locally in your browser and is not transmitted to any server.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="mb-6">
          <h3 className="text-lg font-medium text-gray-900">Disclaimers</h3>
          <div className="mt-3 text-sm text-gray-600">
            <p className="mb-3">
              <strong>Demo Application:</strong> This is a demonstration application and does not actually connect to court databases. The data shown is simulated for demonstration purposes.
            </p>
            <p className="mb-3">
              <strong>Data Accuracy:</strong> In a production version, the accuracy of case information would depend on the data provided by the respective court's official website.
            </p>
            <p>
              <strong>Official References:</strong> For official and legally binding information, please refer to the official court websites:
            </p>
            <ul className="list-disc pl-5 mt-2">
              <li><a href="https://delhihighcourt.nic.in/" className="text-indigo-600 hover:text-indigo-800" target="_blank" rel="noopener noreferrer">Delhi High Court</a></li>
              <li><a href="https://districts.ecourts.gov.in/" className="text-indigo-600 hover:text-indigo-800" target="_blank" rel="noopener noreferrer">District Courts of India</a></li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Documentation;