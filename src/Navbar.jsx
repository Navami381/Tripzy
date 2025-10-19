// src/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User } from "lucide-react";

function Navbar() {
  const [active, setActive] = useState("section1");
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "section1",
        "section2",
        "section3",
        "section4",
        "section5",
        "section6",
        "contact",
      ];
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (let id of sections) {
        const section = document.getElementById(id);
        if (
          section &&
          section.offsetTop <= scrollPos &&
          section.offsetTop + section.offsetHeight > scrollPos
        ) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", id: "section1" },
    { name: "Destinations", id: "section2" },
    { name: "Packages", id: "section3" },
    { name: "Services", id: "section4" },
    { name: "Gallery", id: "section5" },
    { name: "Reviews", id: "section6" },
    { name: "Contact", id: "contact" },
  ];

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName") || "";
  const userEmail = localStorage.getItem("userEmail") || "";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo pinned to far left */}
        <div
          className="text-3xl font-extrabold tracking-widest text-yellow-400 cursor-pointer"
          onClick={() => scrollTo("section1")}
        >
          Tripzy
        </div>

        {/* Desktop Menu with extra space from logo */}
        <ul className="hidden md:flex items-center space-x-8 text-lg ml-16">
          {links.map((link) => (
            <li
              key={link.id}
              className={`cursor-pointer hover:text-yellow-300 transition-colors duration-300 ${
                active === link.id ? "text-yellow-400 font-bold" : ""
              }`}
              onClick={() => scrollTo(link.id)}
            >
              {link.name}
            </li>
          ))}

          {!isLoggedIn ? (
            <li>
              <Link
                to="/login"
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition"
              >
                Login
              </Link>
            </li>
          ) : (
            <li className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-800 transition"
              >
                <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center">
                  <User size={20} className="text-black" />
                </div>
                <span className="hidden sm:block font-semibold">{userName}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-black shadow-lg rounded-lg py-2 flex flex-col z-50 border border-gray-200">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold text-gray-800">{userName}</p>
                    <p className="text-sm text-gray-600 truncate">{userEmail}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 hover:bg-gray-100 text-left text-red-500 font-semibold transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}

          <li>
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition"
              onClick={() => scrollTo("section3")}
            >
              Book Now
            </button>
          </li>
        </ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-black focus:outline-none hover:text-gray-700 transition-colors"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col bg-gray-900 p-4 space-y-4">
          {links.map((link) => (
            <li
              key={link.id}
              className={`block cursor-pointer hover:text-yellow-300 transition-colors duration-300 ${
                active === link.id ? "text-yellow-400 font-bold" : ""
              }`}
              onClick={() => scrollTo(link.id)}
            >
              {link.name}
            </li>
          ))}

          {!isLoggedIn ? (
            <li>
              <Link
                to="/login"
                className="w-full block bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            </li>
          ) : (
            <li className="relative text-center">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex justify-center items-center gap-2 p-2 rounded-full hover:bg-gray-800 transition w-full"
              >
                <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center">
                  <User size={20} className="text-black" />
                </div>
                <span className="font-semibold">{userName}</span>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-black shadow-lg rounded-lg py-2 flex flex-col z-50 border border-gray-200">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold text-gray-800">{userName}</p>
                    <p className="text-sm text-gray-600 truncate">{userEmail}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 hover:bg-gray-100 text-left text-red-500 font-semibold transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}

          <li>
            <button
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition"
              onClick={() => scrollTo("section3")}
            >
              Book Now
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
