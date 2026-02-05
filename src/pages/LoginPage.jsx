import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const token = Cookies.get('jwt_token');
  if (token !== undefined) {
    return <Navigate to="/" />;
  }

  const onChangeUsername = event => {
    setUsername(event.target.value);
  };

  const onChangePassword = event => {
    setPassword(event.target.value);
  };

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 60,
      path: '/',
    });
    toast.success('Login Successful!');
    navigate('/', { replace: true });
  };

  const onSubmitFailure = errorMsg => {
    toast.error(errorMsg);
  };

  const submitForm = async event => {
    event.preventDefault();
    const userDetails = { username, password };
    const url = 'https://apis.ccbp.in/login';
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    };
    try {
        const response = await fetch(url, options);
        const data = await response.json();
        if (response.ok === true) {
            onSubmitSuccess(data.jwt_token);
        } else {
            onSubmitFailure(data.error_msg);
        }
    } catch(e) {
        onSubmitFailure("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg border border-gray-100">
        <div className="text-center">
            <div className="flex justify-center mb-4">
               <Briefcase className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">Jobby App</h2>
            <p className="mt-2 text-sm text-gray-600">Please sign in to continue</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={submitForm}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-700 tracking-wide">Username</label>
              <input
                type="text"
                className="w-full text-base px-4 py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500 my-2"
                id="username"
                value={username}
                onChange={onChangeUsername}
                placeholder="Username (e.g. rahul)"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700 tracking-wide">Password</label>
              <input
                className="w-full text-base px-4 py-2 border-b border-gray-300 focus:outline-none focus:border-blue-500 my-2"
                type="password"
                id="password"
                value={password}
                onChange={onChangePassword}
                placeholder="Password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center bg-blue-600 hover:bg-blue-700 text-gray-100 p-3  rounded-lg tracking-wide font-semibold shadow-md cursor-pointer transition ease-in duration-500"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
