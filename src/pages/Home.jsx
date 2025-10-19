// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Bed, Map, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

// React Slick for Reviews
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Images
import section1Img from "../assets/london.jpg";
import section2Img from "../assets/ice.jpg";
import section3Img from "../assets/rome.jpg";
import section4Img from "../assets/ff.jpg";
import sectionDuckImg from "../assets/duck.jpg";

import adventureImg from "../assets/package.jpg";
import relaxationImg from "../assets/spa.jpg";
import luxuryImg from "../assets/resort.jpg";

import gallery1 from "../assets/greece.jpg";
import gallery2 from "../assets/tokyo.jpg";
import gallery3 from "../assets/bangkok.jpg";
import gallery4 from "../assets/sydney.jpg";
import gallery5 from "../assets/singapore.jpg";
import gallery6 from "../assets/capetown.jpg";
import gallery7 from "../assets/istanbul.jpg";
import gallery8 from "../assets/newzealand.jpg";

// ✈️ Destination Card
function DestinationCard({ place }) {
  return (
    <motion.div
      className="relative group bg-white shadow-lg rounded overflow-hidden cursor-pointer"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <img src={place.img} alt={place.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{place.name}</h2>
        <p className="text-gray-700">{place.description}</p>
      </div>
    </motion.div>
  );
}

// 💼 Service Card
function ServiceCard({ icon: Icon, title, description }) {
  return (
    <motion.div
      className="bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center max-w-sm mx-auto"
      whileHover={{ scale: 1.07, y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-center items-center w-24 h-24 mb-4 bg-gradient-to-tr from-yellow-400 to-yellow-300 rounded-full shadow-inner text-white">
        <Icon size={40} />
      </div>
      <h3 className="text-2xl font-semibold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-base mb-4">{description}</p>
    </motion.div>
  );
}

function Home() {
  const [quickView, setQuickView] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [filter, setFilter] = useState("All");
  const [currentBg, setCurrentBg] = useState(0);
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const homeBackgrounds = [section1Img, sectionDuckImg];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % homeBackgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const destinations = [
    { img: section1Img, name: "London", description: "London, the capital of England, beautifully blends history and modernity." },
    { img: section2Img, name: "Iceland", description: "Iceland, the land of fire and ice, offers glaciers, geysers, volcanoes, and waterfalls." },
    { img: section3Img, name: "Rome", description: "Rome, the Eternal City, takes you through centuries of history — from the Colosseum to Vatican City." },
    { img: section4Img, name: "Bali", description: "Bali, Indonesia’s tropical gem, is known for beaches, temples, and rice terraces." },
  ];

  const packages = [
    { title: "Adventure Package", description: "Experience thrilling adventures...", img: adventureImg, type: "Adventure", price: "₹45,000", days: "5 Days", rating: 5, offer: "Limited Time Offer!" },
    { title: "Relaxation Package", description: "Peaceful spa days...", img: relaxationImg, type: "Relax", price: "₹55,000", days: "6 Days", rating: 4, offer: "3 Days Left" },
    { title: "Luxury Package", description: "Premium resorts...", img: luxuryImg, type: "Luxury", price: "₹85,000", days: "8 Days", rating: 5 },
  ];

  const services = [
    { icon: Plane, title: "Flight Booking", description: "Book domestic and international flights at exclusive rates." },
    { icon: Bed, title: "Hotel Booking", description: "Stay at premium hotels, villas, and resorts with comfort and great deals." },
    { icon: Map, title: "Tour Guide", description: "Get expert local guides for an authentic experience in every destination." },
    { icon: Shield, title: "Travel Insurance", description: "Travel worry-free with complete insurance coverage for your trips." },
  ];

  const gallery = [
    { img: gallery1, name: "Greece" }, { img: gallery2, name: "Tokyo" }, { img: gallery3, name: "Bangkok" },
    { img: gallery4, name: "Sydney" }, { img: gallery5, name: "Singapore" }, { img: gallery6, name: "Cape Town" },
    { img: gallery7, name: "Istanbul" }, { img: gallery8, name: "New Zealand" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex flex-col flex-grow">

      {/* 🏠 Home Section */}
      <section id="section1" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={currentBg}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${homeBackgrounds[currentBg]})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>

        <motion.div
          className="relative z-10 bg-black bg-opacity-50 p-8 rounded text-center text-white"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold mb-4">Explore the World</h1>
          <p className="text-xl mb-6">Discover amazing places and unforgettable experiences</p>

          {!isLoggedIn ? (
            <button
              onClick={() => navigate("/login")}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded transition"
            >
              Login to Explore
            </button>
          ) : (
            <button
              onClick={() => document.getElementById("section2")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded transition"
            >
              Discover Now
            </button>
          )}
        </motion.div>
      </section>

      {isLoggedIn && (
        <>
          {/* Destinations Section */}
          <section id="section2" className="min-h-screen pt-24 p-8 bg-gray-50">
            <h1 className="text-4xl font-bold text-center mb-12">Destinations</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {destinations.map((place, i) => <DestinationCard key={i} place={place} />)}
            </div>
          </section>

          {/* ✅ Corrected Packages Section */}
          <section id="section3" className="pt-24 p-8 bg-gray-100 relative">
            <h1 className="text-4xl font-bold text-center mb-12">Packages</h1>

            {/* Filter Buttons */}
            <div className="flex justify-center gap-4 mb-8">
              {["All", "Adventure", "Relax", "Luxury"].map((f) => (
                <button
                  key={f}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    filter === f
                      ? "bg-yellow-400 text-black"
                      : "bg-yellow-100 hover:bg-yellow-200 text-gray-800"
                  }`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Package Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {packages
                .filter((pkg) => filter === "All" || pkg.type === filter)
                .map((pkg, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow duration-300 flex flex-col relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    {/* Package Type Badge */}
                    <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 rounded-full font-semibold text-sm z-10">
                      {pkg.type}
                    </div>

                    {/* Image with Hover Overlay */}
                    <div className="relative group">
                      <img src={pkg.img} alt={pkg.title} className="w-full h-56 object-cover" />
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4 gap-2">
                        <p className="text-white text-lg">{pkg.description}</p>
                        <div className="flex gap-2">
                          <button
                            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-1 px-3 rounded text-sm"
                            onClick={() => setQuickView(pkg)}
                          >
                            Quick View
                          </button>
                          <button
                            className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-1 px-3 rounded text-sm"
                            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Package Details */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h2 className="text-2xl font-bold mb-2 text-gray-800">{pkg.title}</h2>
                      <p className="text-gray-600 flex-grow">{pkg.description}</p>
                      <div className="mt-4 flex justify-between items-center text-gray-700 font-semibold">
                        <span>{pkg.price}</span>
                        <span>{pkg.days}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>

            {/* Quick View Modal */}
            <AnimatePresence>
              {quickView && (
                <motion.div
                  className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="bg-white rounded-lg p-6 max-w-lg w-full relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <button
                      className="absolute top-2 right-2 text-red-500 font-bold text-2xl"
                      onClick={() => setQuickView(null)}
                    >
                      &times;
                    </button>
                    <img
                      src={quickView.img}
                      alt={quickView.title}
                      className="w-full h-56 object-cover rounded mb-4"
                    />
                    <h2 className="text-2xl font-bold mb-2">{quickView.title}</h2>
                    <p className="text-gray-700 mb-2">{quickView.description}</p>
                    <p className="font-semibold">{quickView.price} | {quickView.days}</p>
                    <p className="mt-2 text-yellow-400 font-bold">
                      {"⭐".repeat(quickView.rating || 5)}{" "}
                      <span className="text-gray-500">({quickView.rating || 5}/5)</span>
                    </p>
                    <button
                      className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition"
                      onClick={() => {
                        setQuickView(null);
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Book Now
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Services Section */}
          <section id="section4" className="pt-24 p-8 bg-gray-50">
            <h1 className="text-4xl font-bold text-center mb-12">Services</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {services.map((s, i) => (
                <ServiceCard
                  key={i}
                  icon={s.icon}
                  title={s.title}
                  description={s.description}
                />
              ))}
            </div>
          </section>


          {/* Gallery */}
          <section id="section5" className="pt-24 p-8 bg-gray-50">
            <h1 className="text-4xl font-bold text-center mb-12">Gallery</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {gallery.map((item, i) => (
                <div key={i} className="relative overflow-hidden rounded-lg cursor-pointer group shadow-lg">
                  <img src={item.img} alt={item.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xl font-semibold">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
              {/* Reviews Section (dots + swipe) */}
<section id="section6" className="pt-24 pb-16 bg-gray-100">
  <h1 className="text-4xl font-bold text-center mb-12">Customer Reviews</h1>
  <div className="max-w-6xl mx-auto px-4">
    <Slider
      dots={true}       // ✅ show dots
      arrows={false}    // ❌ hide arrows
      infinite={true}
      speed={300}
      slidesToShow={3}  // default 3 slides
      slidesToScroll={1}
      swipe={true}      // ✅ allow touch/mouse swipe
      autoplay={true}
      autoplaySpeed={3000}
      responsive={[
        { breakpoint: 1024, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 0, settings: { slidesToShow: 1 } },
      ]}
    >
      {[
        { name: "Sophia Williams", review: "Tripzy made our honeymoon unforgettable! ❤️", img: "https://randomuser.me/api/portraits/women/44.jpg", rating: 5 },
        { name: "James Carter", review: "Smooth booking and an amazing Bali experience!", img: "https://randomuser.me/api/portraits/men/32.jpg", rating: 4 },
        { name: "Olivia Brown", review: "Loved every bit of the Iceland adventure!", img: "https://randomuser.me/api/portraits/women/68.jpg", rating: 5 },
        { name: "Liam Johnson", review: "Exceptional service and comfortable hotels.", img: "https://randomuser.me/api/portraits/men/51.jpg", rating: 5 },
        { name: "Emma Davis", review: "Customer support was super helpful throughout.", img: "https://randomuser.me/api/portraits/women/25.jpg", rating: 4 },
        { name: "Michael Lee", review: "Affordable prices and premium experiences!", img: "https://randomuser.me/api/portraits/men/43.jpg", rating: 5 },
        { name: "Ava Smith", review: "Amazing destinations and well-organized trips.", img: "https://randomuser.me/api/portraits/women/15.jpg", rating: 5 },
        { name: "Noah Wilson", review: "Highly recommend Tripzy for solo travelers.", img: "https://randomuser.me/api/portraits/men/18.jpg", rating: 4 },
      ].map((rev, i) => (
        <div key={i}>
          <motion.div
            className="bg-white p-6 rounded-xl shadow-lg text-center mx-2"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={rev.img}
              alt={rev.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-yellow-400 shadow-md"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{rev.name}</h3>
            <p className="text-gray-600 italic mb-3">“{rev.review}”</p>
            <p className="text-yellow-400 text-lg">
              {"⭐".repeat(rev.rating)}{" "}
              <span className="text-gray-500 text-sm ml-1">({rev.rating}/5)</span>
            </p>
          </motion.div>
        </div>
      ))}
    </Slider>
  </div>
</section>

         
          {/* Contact */}
          <section id="contact" className="min-h-screen pt-24 p-8 bg-white flex flex-col lg:flex-row items-center justify-center gap-12">
            <div className="flex flex-col items-center lg:items-start space-y-4 max-w-md">
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 tracking-widest">𝕋𝕣𝕚𝕡𝕫𝕪</div>
              <p className="text-gray-600 text-center lg:text-left">
                Plan your dream trips with Tripzy — the ultimate travel companion. Explore destinations, book packages, and enjoy unforgettable experiences.
              </p>
              <div className="flex flex-col gap-2 text-gray-700 mt-2">
                <p><span className="font-semibold">Email:</span> contact@tripzy.com</p>
                <p><span className="font-semibold">Phone:</span> +91 123 456 7890</p>
                <p><span className="font-semibold">Address:</span> 123 Travel Street, Adventure City, India</p>
              </div>
            </div>

            <div className="flex flex-col space-y-4 max-w-md w-full">
              <h2 className="text-3xl font-bold text-gray-800">Get in Touch</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-4">
                <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} className="border rounded p-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400" required />
                <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} className="border rounded p-3 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400" required />
                <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} className="border rounded p-3 w-full h-36 focus:outline-none focus:ring-2 focus:ring-yellow-400" required />
                <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded transition transform hover:scale-105 shadow-lg">
                  Send Message
                </button>
                {submitted && <p className="text-green-600 mt-2 text-center">Thank you! Your message has been sent.</p>}
              </form>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Home;
