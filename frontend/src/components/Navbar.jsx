
import { useState, useContext, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-blue-50 text-blue-600'
        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
    }`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">

      <nav className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight">
          <span className="text-blue-600">Expense</span>
          <span className="text-gray-800">Tracker.</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 md:gap-4">

          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={linkStyle}>
                Dashboard
              </NavLink>

              {/* Profile Dropdown */}
              <div className="relative ml-2" ref={profileRef}>

                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 transition"
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                >
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <span className="hidden sm:block text-gray-700 font-medium text-sm">
                    {user.name}
                  </span>

                  <svg
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      profileOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">

                    <div className="px-5 py-4 border-b border-gray-100">
                      <p className="font-semibold text-gray-800">
                        {user.name}
                      </p>

                      <p className="text-sm text-gray-500 mt-1 break-all">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-2">

                      <Link
                        to="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                      >
                        <span>📊</span>
                        My Dashboard
                      </Link>

                      <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition text-left"
                      >
                        <span>↪</span>
                        Logout
                      </button>

                    </div>
                  </div>
                )}

              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkStyle}>
                Login
              </NavLink>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
              >
                Get Started
              </Link>
            </>
          )}

        </div>
      </nav>
    </header>
  );
}

export default Navbar;
