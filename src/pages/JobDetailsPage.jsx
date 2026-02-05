import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Briefcase, Globe, ArrowLeft, Star, Loader2, ExternalLink } from 'lucide-react';
import Cookies from 'js-cookie';

const JobDetailsPage = () => {
  const { id } = useParams();
  const [jobData, setJobData] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]);
  const [apiStatus, setApiStatus] = useState('INITIAL'); // INITIAL, SUCCESS, FAILURE, IN_PROGRESS

  useEffect(() => {
    const getJobData = async () => {
      setApiStatus('IN_PROGRESS');
      const jwtToken = Cookies.get('jwt_token');
      const apiUrl = `https://apis.ccbp.in/jobs/${id}`;
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      };

      try {
          const response = await fetch(apiUrl, options);
          if (response.ok) {
            const data = await response.json();
            setJobData(data.job_details);
            setSimilarJobs(data.similar_jobs);
            setApiStatus('SUCCESS');
          } else {
            setApiStatus('FAILURE');
          }
      } catch(e) {
          setApiStatus('FAILURE');
      }
    };
    getJobData();
  }, [id]);

  if (apiStatus === 'IN_PROGRESS') {
      return (
        <div className="flex items-center justify-center min-h-screen">
            <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
        </div>
      );
  }

  if (apiStatus === 'FAILURE') {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
             <img 
                src="https://assets.ccbp.in/frontend/react-js/failure-img.png" 
                alt="failure view" 
                className="w-full max-w-sm mb-6"
             />
             <h1 className="text-2xl font-bold text-gray-900">Oops! Something Went Wrong</h1>
             <p className="text-gray-500 mt-2 mb-6">We cannot seem to find the page you are looking for</p>
             <Link to="/jobs" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                Back to Jobs
             </Link>
        </div>
    );
  }

  if (!jobData) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link to="/jobs" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Jobs
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
        {/* Header */}
        <div className="p-8 border-b border-gray-100 bg-gradient-to-br from-white to-gray-50">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="bg-white border border-gray-200 p-2 rounded-xl h-20 w-20 flex items-center justify-center shadow-sm">
                <img src={jobData.company_logo_url} alt="job details company logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{jobData.title}</h1>
                
                <div className="flex items-center text-yellow-500 font-bold mt-1">
                    <Star className="h-4 w-4 fill-current mr-1" />
                    <span>{jobData.rating}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-600">
                  <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full"><MapPin className="h-3.5 w-3.5 mr-1.5" /> {jobData.location}</div>
                  <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full"><Briefcase className="h-3.5 w-3.5 mr-1.5" /> {jobData.employment_type}</div>
                  <div className="flex items-center bg-green-50 text-green-700 px-3 py-1 rounded-full font-bold "><DollarSign className="h-3.5 w-3.5 mr-1" /> {jobData.package_per_annum}</div>
                </div>
              </div>
            </div>
            
            <a 
              href={jobData.company_website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition"
            >
              Visit Website <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
            <section className="mb-10">
              <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Description</h2>
                  <a href={jobData.company_website_url} className="text-blue-600 font-medium text-sm flex items-center gap-1">Visit <ExternalLink className="h-3 w-3"/></a>
              </div>
              <p className="text-gray-600 leading-relaxed text-base">
                {jobData.job_description}
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Skills</h2>
              <div className="flex flex-wrap gap-4">
                  {jobData.skills.map(skill => (
                      <div key={skill.name} className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                          <img src={skill.image_url} alt={skill.name} className="h-8 w-8 object-contain" />
                          <span className="font-semibold text-gray-800">{skill.name}</span>
                      </div>
                  ))}
              </div>
            </section>
            
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Life at Company</h2>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                  <p className="flex-1 text-gray-600 leading-relaxed">
                      {jobData.life_at_company.description}
                  </p>
                  <div className="flex-1 rounded-xl overflow-hidden shadow-lg">
                      <img src={jobData.life_at_company.image_url} alt="life at company" className="w-full h-auto" />
                  </div>
              </div>
            </section>
        </div>
      </div>

      {/* Similar Jobs */}
      <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarJobs.map(job => (
                  <div key={job.id} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                      <div className="flex items-start gap-4 mb-4">
                          <img 
                            src={job.company_logo_url} 
                            alt="similar job company logo" 
                            className="h-12 w-12 object-contain bg-gray-50 rounded-lg p-1 border border-gray-100" 
                          />
                          <div>
                              <h3 className="font-bold text-gray-900 line-clamp-1">{job.title}</h3>
                              <div className="flex items-center text-yellow-500 text-sm font-medium">
                                <Star className="h-3 w-3 fill-current mr-1" /> {job.rating}
                              </div>
                          </div>
                      </div>
                      
                      <div className="mb-4">
                         <h4 className="font-semibold text-gray-900 mb-1">Description</h4>
                         <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">{job.job_description}</p>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                          <div className="flex gap-3 text-xs text-gray-500 font-medium">
                             <div className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {job.location}</div>
                             <div className="flex items-center"><Briefcase className="h-3 w-3 mr-1" /> {job.employment_type}</div>
                          </div>
                      </div>
                      
                      <Link to={`/jobs/${job.id}`} className="block text-center mt-4 w-full bg-blue-50 text-blue-600 text-sm font-semibold py-2 rounded-lg hover:bg-blue-100 transition-colors">
                          View Job
                      </Link>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
