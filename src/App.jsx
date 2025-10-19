// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
 

function ScrollControlWrapper({ children }) {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  useEffect(() => {
    // Disable scroll if not logged in and currently on home page
    if (!isLoggedIn && location.pathname === "/") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isLoggedIn, location.pathname]);

  return children;
}

function App() {
  return (
    <ScrollControlWrapper>
      <div className="flex flex-col min-h-screen h-full scroll-smooth">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />       {/* Home page */}
            <Route path="/login" element={<Login />} /> {/* Login page */}
           
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ScrollControlWrapper>
  );
}

export default App;
