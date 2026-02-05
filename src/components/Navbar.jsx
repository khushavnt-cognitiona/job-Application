import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, Menu, X, User, LogOut } from 'lucide-react';
import Cookies from 'js-cookie';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login');
  };
  
  // Profile Fetch Logic
  React.useEffect(() => {
    const fetchProfile = async () => {
       const token = Cookies.get('jwt_token');
       if (!token) return;
       
       try {
           const response = await fetch('https://apis.ccbp.in/profile', {
               headers: { Authorization: `Bearer ${token}` }
           });
           if (response.ok) {
               const data = await response.json();
               setProfileData(data.profile_details);
           }
       } catch (e) {
           console.error("Profile fetch failed", e);
       }
    };
    
    // Only fetch if on a protected route implies token exists, but let's be safe.
    fetchProfile();
  }, []);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <img 
                 src="https://assets.ccbp.in/frontend/react-js/logo-img.png" 
                 alt="website logo" 
                 className="h-8 w-auto"
              />
            </Link>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
              <Link to="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Home
              </Link>
              <Link to="/jobs" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Jobs
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            {/* Profile Section */}
            {profileData && (
              <div className="flex items-center gap-3 mr-4">
                  <img 
                    src={profileData.profile_image_url} 
                    alt="profile" 
                    className="h-9 w-9 rounded-full border border-gray-200"
                  />
                  <div className="text-sm">
                      <div className="font-medium text-gray-900">{profileData.name}</div>
                  </div>
              </div>
            )}
            
            <button 
              onClick={handleLogout}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-sm flex items-center gap-2"
            >
              Logout
            </button>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden border-t border-gray-100">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/" className="border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900 block pl-3 pr-4 py-2 text-base font-medium">
              Home
            </Link>
            <Link to="/jobs" className="border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900 block pl-3 pr-4 py-2 text-base font-medium">
              Jobs
            </Link>
          </div>
          {profileData && (
              <div className="pt-4 pb-4 border-t border-gray-200">
                  <div className="flex items-center px-4">
                      <div className="flex-shrink-0">
                          <img className="h-10 w-10 rounded-full" src={profileData.profile_image_url} alt="profile" />
                      </div>
                      <div className="ml-3">
                          <div className="text-base font-medium text-gray-800">{profileData.name}</div>
                          <div className="text-sm font-medium text-gray-500">{profileData.short_bio}</div>
                      </div>
                  </div>
                  <div className="mt-3 space-y-1">
                      <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100">
                          Sign out
                      </button>
                  </div>
              </div>
          )}
          {!profileData && (
             <div className="pt-4 pb-4 border-t border-gray-200">
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100">
                     Sign out
                </button>
             </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
