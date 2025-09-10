import React from 'react';
import { BookOpen, GraduationCap, Users, ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
     {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">EduAccess</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">About</button>
              <button className="text-gray-600 hover:text-gray-900">Programs</button>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
                Breaking Financial Barriers in Education
              </h1>
              <p className="mt-6 text-xl text-gray-500">
                We're committed to ensuring every student has access to quality education, 
                regardless of their financial circumstances.
              </p>
              <div className="mt-8">
                <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                alt="Students studying"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center">
                <Users className="h-12 w-12 text-indigo-600" />
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">2M+</p>
              <p className="mt-2 text-lg text-gray-500">Students Impacted</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <GraduationCap className="h-12 w-12 text-indigo-600" />
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">90%</p>
              <p className="mt-2 text-lg text-gray-500">Graduation Rate</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <BookOpen className="h-12 w-12 text-indigo-600" />
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">500+</p>
              <p className="mt-2 text-lg text-gray-500">Partner Schools</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Section */}
      <div className="bg-white">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Sign In</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="Enter your password"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Sign In
                </button>
              </div>
            </form>
            <p className="mt-4 text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <button className="font-medium text-indigo-600 hover:text-indigo-500">
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-indigo-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">EduAccess</span>
              </div>
              <p className="mt-4 text-gray-500">
                Making quality education accessible to all.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                Programs
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Scholarships
                  </button>
                </li>
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Mentorship
                  </button>
                </li>
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Resources
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    About
                  </button>
                </li>
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Blog
                  </button>
                </li>
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                Legal
              </h3>
              <ul className="mt-4 space-y-4">
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Privacy
                  </button>
                </li>
                <li>
                  <button className="text-base text-gray-500 hover:text-gray-900">
                    Terms
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-8">
            <p className="text-base text-gray-400 text-center">
              © 2024 EduAccess. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;