import React from 'react';

const CaseDetails = ({ caseData }) => {
  if (!caseData) {
    return null;
  }

  const {
    caseId,
    courtName,
    caseType,
    caseNumber,
    filingYear,
    registrationDate,
    status,
    petitioner,
    respondent,
    advocate,
    hearingDates,
    orders,
    filedBy,
    category,
    bench,
  } = caseData;

  const upcomingHearing = hearingDates.find(hearing => hearing.upcoming);
  
  return (
    <div className="bg-white shadow-sm rounded-lg overflow-hidden">
      <div className="bg-indigo-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            {caseId}
          </h2>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
            status === 'Disposed' ? 'bg-green-100 text-green-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {status}
          </span>
        </div>
        <p className="text-indigo-200 mt-1">{courtName}</p>
      </div>
      
      <div className="p-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="rounded-md bg-gray-50 p-4 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Case Information</h3>
            <table className="mt-3 w-full text-sm">
              <tbody>
                <tr>
                  <td className="py-1 text-gray-500">Case Type:</td>
                  <td className="py-1 font-medium text-gray-900">{caseType}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Case Number:</td>
                  <td className="py-1 font-medium text-gray-900">{caseNumber}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Filing Year:</td>
                  <td className="py-1 font-medium text-gray-900">{filingYear}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Registration Date:</td>
                  <td className="py-1 font-medium text-gray-900">{registrationDate}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Category:</td>
                  <td className="py-1 font-medium text-gray-900">{category}</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="rounded-md bg-gray-50 p-4 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Parties</h3>
            <table className="mt-3 w-full text-sm">
              <tbody>
                <tr>
                  <td className="py-1 text-gray-500">Petitioner:</td>
                  <td className="py-1 font-medium text-gray-900">{petitioner}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Respondent:</td>
                  <td className="py-1 font-medium text-gray-900">{respondent}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Filed By:</td>
                  <td className="py-1 font-medium text-gray-900">{filedBy}</td>
                </tr>
                <tr>
                  <td className="py-1 text-gray-500">Advocate:</td>
                  <td className="py-1 font-medium text-gray-900">{advocate}</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="rounded-md bg-gray-50 p-4 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Bench Information</h3>
            <ul className="mt-3 text-sm space-y-1">
              {bench.map((judge, index) => (
                <li key={index} className="font-medium text-gray-900">{judge}</li>
              ))}
            </ul>
            {upcomingHearing && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-indigo-600">Next Hearing</h4>
                <div className="mt-1 px-3 py-2 bg-indigo-50 rounded-md text-sm">
                  <p className="font-medium text-indigo-800">{upcomingHearing.date}</p>
                  <p className="text-indigo-600">{upcomingHearing.purpose} • {upcomingHearing.courtRoom}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Hearings */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Hearing History</h3>
          
          {hearingDates.length > 0 ? (
            <div className="overflow-hidden rounded-md border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Court Room</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {hearingDates.map((hearing, index) => (
                    <tr key={index} className={hearing.upcoming ? 'bg-indigo-50' : ''}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{hearing.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{hearing.purpose}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{hearing.courtRoom}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {hearing.upcoming ? (
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            Upcoming
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 italic">No hearing dates available</p>
          )}
        </div>
        
        {/* Orders/Judgments */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Orders & Judgments</h3>
          
          {orders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {orders.map((order, index) => (
                <div key={index} className="border border-gray-200 rounded-md p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{order.date}</p>
                      <p className="text-sm text-gray-500 mt-1">{order.type}</p>
                    </div>
                    <a
                      href={order.downloadUrl}
                      className="p-2 rounded-full text-indigo-600 hover:bg-indigo-50"
                      title="Download PDF"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('In a real application, this would download the actual order PDF.');
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No orders or judgments available</p>
          )}
        </div>
      </div>
      
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Case Details
          </button>
          
          <p className="text-xs text-gray-500">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CaseDetails;