import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  // Get user and logout function from auth context
  const { user, logout } = useAuth();

  // Get current page location
  const location = useLocation();

  // Handle logout
  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  // Check if link is active (for highlighting)
  const isActive = (path) => {
    return location.pathname === path;
  };

  // ========== IF USER IS LOGGED IN ==========
  if (user) {
    // Styles for logged-in navbar
    const linkStyle = "px-3.5 py-2 rounded-lg text-sm font-bold transition-all duration-200";
    const activeStyle = "bg-indigo-50 text-indigo-700";
    const inactiveStyle = "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

    return (
      <nav className="bg-white border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">

            {/* Left side - Logo and Navigation Links */}
            <div className="flex items-center">
              {/* Logo */}
              {/* Logo */}
              <Link to="/dashboard" className="flex items-center gap-2 group">
                <div className="shrink-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 100 100"
                    className="w-8 h-8 drop-shadow-sm transform group-hover:scale-110 transition-transform duration-200"
                  >
                    <rect width="100" height="100" rx="24" fill="#0F172A" />
                    <rect x="20" y="55" width="14" height="25" rx="7" fill="#818CF8" />
                    <rect x="43" y="35" width="14" height="45" rx="7" fill="#3B82F6" />
                    <rect x="66" y="15" width="14" height="65" rx="7" fill="#10B981" />
                    <path
                      d="M 27 60 Q 45 30, 73 20"
                      fill="none"
                      stroke="#F43F5E"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <circle cx="73" cy="20" r="6" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
                  </svg>
                </div>
                <span className="text-indigo-600 font-extrabold text-xl tracking-tight">
                  FinTrack
                </span>
              </Link>

              {/* Navigation Links */}
              <div className="ml-10 flex space-x-2">
                {/* Dashboard link */}
                <Link
                  to="/dashboard"
                  className={`${linkStyle} ${isActive("/dashboard") ? activeStyle : inactiveStyle}`}
                >
                  Dashboard
                </Link>

                {/* Records link */}
                <Link
                  to="/records"
                  className={`${linkStyle} ${isActive("/records") ? activeStyle : inactiveStyle}`}
                >
                  Records
                </Link>

                {/* Users link - only for admin */}
                {user.role === "admin" && (
                  <Link
                    to="/users"
                    className={`${linkStyle} ${isActive("/users") ? activeStyle : inactiveStyle}`}
                  >
                    Users
                  </Link>
                )}
              </div>
            </div>

            {/* Right side - User info and Logout */}
            <div className="flex items-center space-x-5">
              {/* User info */}
              <div className="flex items-center text-sm">
                <span className="font-bold text-slate-800">{user.name}</span>
                <span className="ml-3 px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md text-xs font-bold uppercase tracking-wider">
                  {user.role}
                </span>
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  // ========== IF USER IS NOT LOGGED IN (PUBLIC NAVBAR) ==========
  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-slate-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo - clicking goes to home */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Modern SaaS Icon */}
            <div className="shrink-0">
              <svg width="30" height="30" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md transform group-hover:scale-110 transition-transform duration-200">
                {/* Background Box */}
                <rect width="100" height="100" rx="22" fill="#4F46E5" />

                {/* Chart Bars */}
                <rect x="22" y="58" width="12" height="22" rx="6" fill="#818CF8" />
                <rect x="44" y="38" width="12" height="42" rx="6" fill="white" fillOpacity="0.9" />
                <rect x="66" y="18" width="12" height="62" rx="6" fill="#34D399" />

                {/* Trend Line (Yellow/Amber) */}
                <path
                  d="M 28 62 Q 45 25, 72 22"
                  stroke="#F59E0B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Logo Text */}
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              Fin<span className="text-indigo-600">Track</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Home link - only show if not on home page */}
            {location.pathname !== "/" && (
              <Link
                to="/"
                className="px-4 py-2 text-slate-600 hover:text-indigo-600 font-semibold transition-colors"
              >
                Home
              </Link>
            )}

            {/* Sign In - only show if not on login page */}
            {location.pathname !== "/login" && (
              <Link
                to="/login"
                className="px-4 py-2 text-slate-600 hover:text-indigo-600 font-semibold transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Sign Up - only show if not on register page */}
            {location.pathname !== "/register" && (
              <Link
                to="/register"
                className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;