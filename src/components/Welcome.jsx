import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="flex flex-col items-center justify-end min-h-full bg-white p-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to PopX</h1>
        <p className="mt-2 text-gray-600 max-w-sm">
          Your data is securely saved in local storage. pls Create Your Account to get started.
        </p>
      </div>
      <div className="w-full max-w-xs space-y-4 mt-60 mb-16">
        <Link to="/register">
          <button className="w-full py-3 px-4 mb-5 rounded-md text-white font-semibold bg-blue-600 hover:bg-blue-400 transition-colors">
            Create Account
          </button>
        </Link>
        <Link to="/login">
          <button className="w-full py-3 px-4 rounded-md text-#6C25FF font-semibold bg-blue-300 hover:bg-blue-200 transition-colors">
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Welcome;