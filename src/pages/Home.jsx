import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home as HomeIcon, Store, ArrowRight } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Cost Estimation System
          </h1>
          <p className="text-xl text-gray-600">
            Choose your project type to get started
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Residential Card */}
          <div
            onClick={() => navigate('/residential/projects')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-6 rounded-full mb-6">
                <HomeIcon className="w-16 h-16 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Residential Projects
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                Floor plan analysis, room detection, and comprehensive cost estimation for residential properties
              </p>
              <div className="flex items-center text-blue-600 font-semibold text-lg">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Retail Card */}
          <div
            onClick={() => navigate('/retail/projects')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-500"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-100 p-6 rounded-full mb-6">
                <Store className="w-16 h-16 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Retail Display Projects
              </h2>
              <p className="text-gray-600 mb-6 text-lg">
                Gondola, display units, and retail fixtures with material-based BOQ generation
              </p>
              <div className="flex items-center text-purple-600 font-semibold text-lg">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-6 text-gray-700">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-3xl mb-2">📤</div>
              <h3 className="font-semibold mb-2">Upload DXF Files</h3>
              <p className="text-sm text-gray-600">
                Automatic analysis of architectural drawings
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-semibold mb-2">Instant Estimates</h3>
              <p className="text-sm text-gray-600">
                Get detailed BOQ and cost breakdown instantly
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-3xl mb-2">📄</div>
              <h3 className="font-semibold mb-2">Export Reports</h3>
              <p className="text-sm text-gray-600">
                Download professional PDF and Excel reports
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;