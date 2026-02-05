import React from 'react';
import { MapPin, Star, Briefcase, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
            <div className="h-16 w-16 rounded-md overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center p-2">
                <img src={job.company_logo_url} alt="company logo" className="h-full w-full object-contain" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {job.title}
                </h3>
                <div className="flex items-center mt-1 text-yellow-500 font-medium">
                    <Star className="h-4 w-4 fill-current mr-1" />
                    <span>{job.rating}</span>
                </div>
            </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1.5" />
            {job.location}
          </div>
          <div className="flex items-center">
            <Briefcase className="h-4 w-4 mr-1.5" />
            {job.employment_type}
          </div>
          <div className="flex items-center ml-auto text-gray-900 font-bold">
            {job.package_per_annum}
          </div>
      </div>
      
      <hr className="border-gray-100 my-4" />

      <div>
          <h4 className="font-bold text-gray-900 mb-2">Description</h4>
          <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
            {job.job_description}
          </p>
      </div>

      <Link 
        to={`/jobs/${job.id}`}
        className="mt-6 w-full text-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
