import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';

const SchoolDetail = () => {
  const { id } = useParams(); // 'id' corresponds to the schoolName
  const navigate = useNavigate();
  const { getSchoolDetails } = useApi();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const result = await getSchoolDetails(id);
        setData(result);
      } catch (err) {
        console.error("Could not fetch school details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center h-64 text-indigo-600 font-bold animate-pulse">
      Loading {id}'s Curriculum...
    </div>
  );

  if (!data) return <div className="text-center p-20 text-red-500">School data not found.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Navigation & Header */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center text-slate-500 hover:text-indigo-600 transition-colors font-medium"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        Back to Results
      </button>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <svg className="w-32 h-32 text-indigo-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
        </div>

        <header className="relative z-10 border-b border-slate-50 pb-8 mb-10">
          <span className="bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">
            Engineering Institution
          </span>
          <h1 className="text-5xl font-black text-slate-900 leading-tight">{data.name}</h1>
          <p className="text-slate-400 mt-2 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/></svg>
            Oriental Region, Morocco
          </p>
        </header>

        {/* The Curriculum Roadmap Visualization */}
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
              Curriculum Roadmap
              <span className="ml-3 h-px flex-1 bg-slate-100"></span>
            </h2>
            
            <div className="space-y-8 relative">
              {/* Vertical Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-indigo-100"></div>
              
              {data.technologies?.map((tech, index) => (
                <div key={tech} className="relative flex items-center pl-16 group">
                  {/* Dot */}
                  <div className="absolute left-[21px] w-2.5 h-2.5 rounded-full bg-indigo-600 border-4 border-white ring-4 ring-indigo-50 group-hover:scale-125 transition-transform"></div>
                  
                  <div className="bg-slate-50 group-hover:bg-indigo-50/50 p-5 rounded-2xl border border-slate-100 group-hover:border-indigo-100 transition-all w-full flex justify-between items-center">
                    <div>
                      <span className="text-xs text-slate-400 font-bold block mb-1">Module 0{index + 1}</span>
                      <h4 className="font-bold text-slate-700 text-lg">{tech}</h4>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-indigo-200 group-hover:text-indigo-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats & Metadata Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-200">
              <h3 className="text-lg font-bold mb-4">Stack Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400 text-sm">Total Modules</span>
                  <span className="font-mono text-xl">{data.technologies?.length || 0}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <span className="text-slate-400 text-sm">Type</span>
                  <span className="text-sm font-bold uppercase tracking-widest text-indigo-400">Public</span>
                </div>
              </div>
            </div>

            <div className="p-6 border border-slate-200 rounded-3xl">
              <h3 className="font-bold mb-3 text-slate-800">Why this school?</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                This curriculum focuses on modern software engineering standards, preparing students for high-demand roles in {data.technologies?.[0] || 'Modern Web'} development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetail;