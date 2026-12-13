import { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const linkStyle = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition ${
      isActive
        ? 'bg-blue-50 text-blue-600 font-semibold'
        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Expense<span className="text-gray-800">Tracker.</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-3">

          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={linkStyle}>
                Dashboard
              </NavLink>

              <span className="hidden sm:block text-gray-600 font-medium ml-2">
                Hi, {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkStyle}>
                Login
              </NavLink>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </nav>
    </header>
  );
}

export default Navbar;