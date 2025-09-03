import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout && onLogout();
    navigate('/login');
  };
  console.log(user);

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-white p-6 max-w-xs mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mt-12 mb-8">
          Account Settings
        </h1>
        <p className="text-gray-700">No user data available.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-full  bg-white p-6 max-w-xs mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mt-12 mb-8">
        Home
      </h1>
      <div className="flex flex-col items-center mb-8">
        <img
          src="../src/assets/Logo.jpg"
          alt="User Profile"
          className="h-25 w-25 rounded-full mr-4"
        />
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
        </div>
          <p className="text-gray-500 font-bold ">{user.phone}</p>
          <p className="text-gray-500 font-bold ">{user.company}</p>
          <p className="text-gray-500 font-bold ">{user.email}</p>
      </div>
      <p className="text-gray-700 leading-relaxed mb-4">
        Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
      <div className="flex-grow"></div>
      <button
        onClick={handleLogout}
        className="w-full py-3 rounded-md text-white font-semibold bg-red-500 hover:bg-red-600 transition-colors mt-8"
      >
        Logout
      </button>
    </div>
  );
}

export default Home