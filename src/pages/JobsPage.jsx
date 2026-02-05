import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import debounce from 'lodash.debounce';
import JobCard from '../components/JobCard';
import JobFilters from '../components/JobFilters';
import JobCardSkeleton from '../components/loader/JobCardSkeleton';
import { fetchJobs } from '../services/api';
import { containerVariants, itemVariants } from '../utils/animations';

const JobsPage = () => {
    const [searchInput, setSearchInput] = useState("");
    const [activeEmploymentType, setActiveEmploymentType] = useState([]);
    const [activeSalaryRange, setActiveSalaryRange] = useState("");
    
    // committed query state
    const [searchQuery, setSearchQuery] = useState("");

    // Debounce search update
    const debouncedSearch = React.useRef(
        debounce((val) => {
            setSearchQuery(val);
        }, 500)
    ).current;

    const handleSearchInput = (e) => {
        const val = e.target.value;
        setSearchInput(val);
        debouncedSearch(val);
    };

    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['jobs', { employmentType: activeEmploymentType, minPackage: activeSalaryRange, search: searchQuery }],
        queryFn: fetchJobs,
        keepPreviousData: true,
    });

    const jobsList = data?.jobs || [];

    const resetFilters = () => {
        setActiveEmploymentType([]);
        setActiveSalaryRange("");
        setSearchInput("");
        setSearchQuery("");
    };
    
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                        <JobCardSkeleton key={n} />
                    ))}
                </div>
            );
        }

        if (isError) {
             return (
                <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                    <img 
                        src="https://assets.ccbp.in/frontend/react-js/failure-img.png" 
                        alt="failure view" 
                        className="w-full max-w-sm mb-6"
                    />
                    <h1 className="text-2xl font-bold text-gray-900">Oops! Something Went Wrong</h1>
                    <p className="text-gray-500 mt-2 mb-6">{error.message || "We cannot seem to find the page you are looking for"}</p>
                    <button 
                        onClick={() => refetch()}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition"
                    >
                        Retry
                    </button>
                </div>
            );
        }

        if (jobsList.length === 0) {
            return (
                <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                    <img 
                        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png" 
                        alt="no jobs" 
                        className="w-full max-w-xs mb-6"
                    />
                    <h1 className="text-2xl font-bold text-gray-900">No Jobs Found</h1>
                    <p className="text-gray-500 mt-2">We could not find any jobs. Try other filters.</p>
                </div>
            )
        }

        return (
            <motion.div 
              className="grid grid-cols-1 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
                {jobsList.map(job => (
                    <motion.div key={job.id} variants={itemVariants}>
                        <JobCard job={job} />
                    </motion.div>
                ))}
            </motion.div>
        );
    };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900 hidden md:block">Explore Jobs</h1>
        <div className="w-full md:w-auto flex-1 max-w-2xl">
           <div className="bg-white p-1.5 rounded-lg shadow-sm border border-gray-200 flex items-center focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
              <div className="flex-1 flex items-center px-3">
                <Search className="h-5 w-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search jobs..." 
                  className="w-full bg-transparent border-none focus:ring-0 text-gray-900 placeholder-gray-500 py-2 px-3 text-sm focus:outline-none"
                  value={searchInput}
                  onChange={handleSearchInput}
                />
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="hidden lg:block lg:col-span-1">
          <JobFilters 
             activeEmploymentType={activeEmploymentType}
             setActiveEmploymentType={setActiveEmploymentType}
             activeSalaryRange={activeSalaryRange}
             setActiveSalaryRange={setActiveSalaryRange}
             onResetFilters={resetFilters}
          />
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4">
          <details className="bg-white rounded-lg border border-gray-200 shadow-sm group">
             <summary className="font-bold p-4 cursor-pointer flex justify-between items-center list-none">
                <span>Filters</span>
                <span className="transition group-open:rotate-180">
                  <Filter className="h-5 w-5" />
                </span>
             </summary>
             <div className="p-4 pt-0 border-t border-gray-100">
                <JobFilters 
                    activeEmploymentType={activeEmploymentType}
                    setActiveEmploymentType={setActiveEmploymentType}
                    activeSalaryRange={activeSalaryRange}
                    setActiveSalaryRange={setActiveSalaryRange}
                    onResetFilters={resetFilters}
                />
             </div>
          </details>
        </div>

        {/* Job List */}
        <div className="lg:col-span-3 space-y-6">
            {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default JobsPage;
