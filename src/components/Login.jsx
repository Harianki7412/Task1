import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { email, name: 'Marry Doe' };
    onLogin(userData);
    navigate('/home');
  };

  return (
    <div className="flex flex-col min-h-full bg-white p-6 max-w-xs mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mt-12 mb-2">
        Signin to your<br />PopX account
      </h1>
      <p className="text-gray-500 mb-8">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4 flex-grow">
        {/* Floating Email Input */}
        <div className="relative">
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="email"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Email Address
          </label>
        </div>
        {/* Floating Password Input */}
        <div className="relative">
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="password"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Password
          </label>
        </div>
        <div className="flex-grow"></div>
        <button
          type="submit"
          className="w-full py-3 rounded-md text-white font-semibold bg-gray-400 hover:bg-gray-500 transition-colors"
        >
          Login
        </button>
      </form>
      <Link to="/register" className="mt-6 text-center text-sm text-gray-500 hover:underline">
        Don't have an account? Create one
      </Link>
    </div>
  );
};

export default Login;