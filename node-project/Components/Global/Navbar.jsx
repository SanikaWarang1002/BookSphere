import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../src/assets/booklogo1.png";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `transition duration-300 hover:text-yellow-300 ${
      isActive
        ? "text-yellow-300 font-semibold border-b-2 border-yellow-300"
        : "text-white"
    }`;

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-blue-700 shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="BookSphere"
            className="w-16 h-16 rounded-full bg-white p-1 shadow-md"
          />

          <h1 className="text-2xl font-bold text-white tracking-wide">
            BookSphere
          </h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <NavLink to="/books" className={navLinkClass}>
            Books
          </NavLink>

          <NavLink to="/authors" className={navLinkClass}>
            Authors
          </NavLink>

          <NavLink to="/add-author" className={navLinkClass}>
            Add Author
          </NavLink>

          <NavLink to="/add-book" className={navLinkClass}>
            Add Book
          </NavLink>
          
          <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>

        </div>

        {/* Desktop Logout */}
        <button
          onClick={logout}
          className="hidden md:block bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition duration-300 hover:scale-105"
        >
          Logout
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo-800 flex flex-col text-white px-6 pb-5 space-y-4">

          <NavLink
            to="/books"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            Books
          </NavLink>

          <NavLink
            to="/authors"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            Authors
          </NavLink>

          <NavLink
            to="/add-author"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            Add Author
          </NavLink>

          <NavLink
            to="/add-book"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            Add Book
          </NavLink>

          <NavLink to="/dashboard"
          onClick={() => setMenuOpen(false)}
          className={navLinkClass}>
            Dashboard</NavLink> 

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 rounded-lg py-2 mt-2 transition"
          >
            Logout
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;