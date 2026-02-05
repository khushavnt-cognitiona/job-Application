import React from 'react';

const JobFilters = ({ 
  activeEmploymentType, 
  setActiveEmploymentType, 
  activeSalaryRange, 
  setActiveSalaryRange,
  onResetFilters 
}) => {
  const employmentTypes = [
    { label: 'Full Time', value: 'FULLTIME' },
    { label: 'Part Time', value: 'PARTTIME' },
    { label: 'Freelance', value: 'FREELANCE' },
    { label: 'Internship', value: 'INTERNSHIP' },
  ];

  const salaryRanges = [
    { label: '10 LPA and above', value: '1000000' },
    { label: '20 LPA and above', value: '2000000' },
    { label: '30 LPA and above', value: '3000000' },
    { label: '40 LPA and above', value: '4000000' },
  ];

  const handleEmploymentChange = (value) => {
      // Toggle logic or Single Select? Usually these APIs take comma separated.
      // For simplicity, let's treat this as radio for now or build array logic.
      // The API example says employment_type=FULLTIME,PARTTIME.
      // Let's implement multi-select logic.
      if (activeEmploymentType.includes(value)) {
          setActiveEmploymentType(activeEmploymentType.filter(type => type !== value));
      } else {
          setActiveEmploymentType([...activeEmploymentType, value]);
      }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-8 sticky top-24">
      <div>
        <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Type of Employment</h3>
        <div className="space-y-3">
          {employmentTypes.map(type => (
            <label key={type.value} className="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
                checked={activeEmploymentType.includes(type.value)}
                onChange={() => handleEmploymentChange(type.value)}
              />
              <span className="ml-3 text-gray-600 font-medium">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Salary Range</h3>
        <div className="space-y-3">
          {salaryRanges.map(range => (
            <label key={range.value} className="flex items-center cursor-pointer">
              <input 
                type="radio" 
                name="salary"
                className="form-radio h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500" 
                checked={activeSalaryRange === range.value}
                onChange={() => setActiveSalaryRange(range.value)}
              />
              <span className="ml-3 text-gray-600 font-medium">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button 
        onClick={onResetFilters}
        className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-lg font-medium transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default JobFilters;
