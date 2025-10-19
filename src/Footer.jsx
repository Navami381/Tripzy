import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">About</h2>
          <p className="text-gray-400">
            Tripzy is your ultimate travel companion. Explore amazing destinations, book packages, and plan unforgettable journeys with us.
          </p>
        </div>

        {/* Branch Location */}
        <div>
          <h2 className="text-xl font-bold mb-4">Branch Locations</h2>
          <ul className="text-gray-400 space-y-2">
            <li>New York</li>
            <li>London</li>
            <li>Tokyo</li>
            <li>Sydney</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="text-gray-400 space-y-2">
            <li><a href="#section1" className="hover:text-yellow-400 transition-colors">Home</a></li>
            <li><a href="#section2" className="hover:text-yellow-400 transition-colors">Destinations</a></li>
            <li><a href="#section3" className="hover:text-yellow-400 transition-colors">Packages</a></li>
            <li><a href="#section4" className="hover:text-yellow-400 transition-colors">Services</a></li>
            <li><a href="#section5" className="hover:text-yellow-400 transition-colors">Gallery</a></li>
            <li><a href="#section6" className="hover:text-yellow-400 transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Followers / Social Media */}
        <div>
          <h2 className="text-xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Tripzy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
