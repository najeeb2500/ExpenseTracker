
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              Smart Expense Management
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight">
              Manage Your Money,
              <span className="text-blue-600"> Smartly.</span>
            </h1>

            <p className="text-gray-500 text-lg mt-6 leading-relaxed">
              Track your daily expenses, monitor your spending habits,
              and take control of your finances with our simple
              expense tracker.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              {user ? (
                <Link
                  to="/dashboard"
                  className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Go to Dashboard →
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Get Started →
                  </Link>

                  <Link
                    to="/login"
                    className="border border-gray-300 text-gray-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Illustration */}
          <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
            <p className="text-blue-100 font-medium">
              Take Control of Your Finances
            </p>

            <h2 className="text-3xl font-bold mt-4">
              Every Rupee Counts!
            </h2>

            <div className="bg-white/10 rounded-2xl p-6 mt-8">
              <p className="text-blue-100 text-sm">
                Expense Management
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold">
                  Track Expenses
                </span>
                <span className="text-4xl">₹</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-100 text-sm">Daily</p>
                <p className="font-bold text-xl mt-2">Tracking</p>
              </div>

              <div className="bg-white/10 p-4 rounded-xl">
                <p className="text-blue-100 text-sm">Monthly</p>
                <p className="font-bold text-xl mt-2">Analysis</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything You Need
            </h2>
            <p className="text-gray-500 mt-3">
              Simple tools to manage your everyday expenses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition">
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-gray-800">
                Track Expenses
              </h3>
              <p className="text-gray-500 mt-3 leading-relaxed">
                Easily add and manage your daily expenses in one place.
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-800">
                Expense Summary
              </h3>
              <p className="text-gray-500 mt-3 leading-relaxed">
                View your total and monthly expenses with useful summaries.
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition">
              <div className="text-3xl mb-4">📁</div>
              <h3 className="text-xl font-bold text-gray-800">
                Category Management
              </h3>
              <p className="text-gray-500 mt-3 leading-relaxed">
                Organize expenses by categories and understand your spending.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>
          © {new Date().getFullYear()} ExpenseTracker. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
