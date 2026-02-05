import React from 'react';
import { Building2 } from 'lucide-react';

const CompaniesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-full mb-6">
        <Building2 className="h-12 w-12 text-blue-600" />
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Top Companies</h1>
      <p className="text-gray-500 text-lg mb-8 max-w-2xl mx-auto">
        We are partnering with the world's best companies. This page is under construction.
      </p>
      <button className="bg-white border border-gray-300 text-gray-700 font-medium py-2 px-6 rounded-lg hover:bg-gray-50 transition-colors">
        Coming Soon
      </button>
    </div>
  );
};

export default CompaniesPage;
