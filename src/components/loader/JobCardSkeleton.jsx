import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const JobCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4 w-full">
            <div className="h-16 w-16">
                 <Skeleton height="100%" borderRadius="0.375rem" />
            </div>
            <div className="flex-1">
                <Skeleton width="80%" height={24} />
                <Skeleton width="40%" height={16} className="mt-2" />
            </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
          <Skeleton width={80} />
          <Skeleton width={80} />
          <div className="ml-auto">
             <Skeleton width={60} />
          </div>
      </div>
      
      <div className="my-4">
          <Skeleton count={3} />
      </div>

      <div className="mt-auto pt-2">
         <Skeleton height={40} borderRadius="0.5rem" />
      </div>
    </div>
  );
};

export default JobCardSkeleton;
