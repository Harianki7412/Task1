import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      isAgency: formData.isAgency,
    };
    onLogin(userData);
    navigate('/home');
  };

  return (
    <div className="flex flex-col min-h-full  bg-white p-6 max-w-xs mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mt-12 mb-8">
        Create your<br />PopX account
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-6 flex-grow">
        {/* Floating Name Input */}
        <div className="relative">
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="name"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Full Name*
          </label>
        </div>
        {/* Floating Phone Input */}
        <div className="relative">
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="phone"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Phone number*
          </label>
        </div>
        {/* Floating Email Input */}
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="email"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Email address*
          </label>
        </div>
        {/* Floating Password Input */}
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="password"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Password*
          </label>
        </div>
        {/* Floating Company Input */}
        <div className="relative">
          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-[#6C25FF] peer"
            placeholder=" "
          />
          <label
            htmlFor="company"
            className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#6C25FF] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-1"
          >
            Company name
          </label>
        </div>
        {/* Agency Radio */}
        <div className="mt-4">
          <p className="text-gray-500 mb-2">Are you an Agency?*</p>
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 text-gray-700">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={() => setFormData(prev => ({...prev, isAgency: 'yes'}))}
                className="form-radio text-[#6C25FF] focus:ring-[#6C25FF]"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-700">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={() => setFormData(prev => ({...prev, isAgency: 'no'}))}
                className="form-radio text-[#6C25FF] focus:ring-[#6C25FF]"
              />
              <span>No</span>
            </label>
          </div>
        </div>
        <div className="flex-grow"></div>
        <button
          type="submit"
          className="w-full py-3 rounded-md text-white font-semibold bg-[#6C25FF] hover:bg-[#6C25FF]/90 transition-colors"
        >
          Create Account
        </button>
      </form>
      <Link to="/login" className="mt-6 text-center text-sm text-gray-500 hover:underline">
        Already have an account? Login
      </Link>
    </div>
  );
};

export default Register;