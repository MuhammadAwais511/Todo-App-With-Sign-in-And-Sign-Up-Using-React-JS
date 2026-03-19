// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to TodoApp
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Organize your tasks, boost your productivity.
        </p>
        {user ? (
          <Link
            to="/todo"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg text-lg"
          >
            Go to My Todos
          </Link>
        ) : (
          <div className="space-x-4">
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg text-lg"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold px-8 py-3 rounded-lg text-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;