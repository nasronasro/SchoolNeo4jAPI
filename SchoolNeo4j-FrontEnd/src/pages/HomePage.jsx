import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">Welcome, Student!</h1>
        <p className="text-lg text-slate-600 mt-2">Find the perfect school based on the tech stack you want to master.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-4">Start Your Search</h2>
            <p className="opacity-90 mb-6">Select from Backend, Frontend, AI, and DevOps categories to find your match.</p>
          </div>
          <Link to="/search" className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold text-center w-max hover:bg-indigo-50 transition-colors">
            Go to Search →
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Trending Tech</h2>
          <div className="flex flex-wrap gap-2">
            {['React', 'Python', 'Neo4j', 'Docker', 'Tailwind'].map(tech => (
              <span key={tech} className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600">
                #{tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;