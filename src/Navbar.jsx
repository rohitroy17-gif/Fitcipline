import React, { useState } from "react";
import { Link } from "react-router";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "./AuthProvider";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      setDropdownOpen(false);
      setMenuOpen(false);
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  const navLinks = (
    <>
      <NavLink to="/" className="hover:text-blue-400">Home</NavLink>
      <NavLink to="/features" className="hover:text-blue-400">Features</NavLink>
      <NavLink to="/workouts" className="hover:text-blue-400">Workouts</NavLink>
      <NavLink to="/analytics" className="hover:text-blue-400">Analytics</NavLink>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0B1C2D] text-gray-200 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-extrabold text-sky-400">
          Fitcipline
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks}
        </div>

        {/* AUTH SECTION */}
        <div className="flex items-center gap-4 relative">
          {!user ? (
            <>
              <NavLink to="/login" className="hidden md:block">
                <button className="px-4 py-2 bg-sky-500 rounded-lg text-white">
                  Login
                </button>
              </NavLink>
              <NavLink to="/register" className="hidden md:block">
                <button className="px-4 py-2 bg-emerald-500 rounded-lg text-white">
                  Register
                </button>
              </NavLink>
            </>
          ) : (
            <>
              {/* PROFILE BUTTON */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 focus:outline-none"
              >
                <img
                  src={user.photoURL || "/default-profile.png"}
                  alt="profile"
                  className="w-9 h-9 rounded-full border border-sky-400"
                />
                <span className="hidden sm:block font-semibold">
                  {user.displayName || "User"}
                </span>
              </button>

              {/* DROPDOWN (desktop & mobile) */}
              {dropdownOpen && (
                <div className="absolute right-0 top-14 w-48 bg-[#102A43] rounded-lg shadow-xl overflow-hidden z-50">
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-3 hover:bg-white/10"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/analytics"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-3 hover:bg-white/10"
                  >
                    Charts
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-red-400 hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>
              )}
            </>
          )}

          {/* HAMBURGER */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-[#102A43] px-6 py-6 flex flex-col gap-4 text-lg font-medium">
          {navLinks}

          {!user ? (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block bg-sky-500 text-center py-2 rounded-lg text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block bg-emerald-500 text-center py-2 rounded-lg text-white"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-sky-400"
              >
                My Profile
              </Link>
              <Link
                to="/analytics"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-sky-400"
              >
                Charts
              </Link>
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="text-left text-red-400 block"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;



