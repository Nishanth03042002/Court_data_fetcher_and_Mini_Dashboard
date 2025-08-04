import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="flex justify-between items-center px-6 py-3">
        <div className="flex items-center">
          <div className="text-xl font-bold text-indigo-600">Court-Data Fetcher & Mini-Dashboard</div>
        </div>
        <div className="flex items-center space-x-4">
          <a 
            href="https://districts.ecourts.gov.in/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-indigo-600"
          >
            District Courts
          </a>
          <a 
            href="https://delhihighcourt.nic.in/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-indigo-600"
          >
            Delhi High Court
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;