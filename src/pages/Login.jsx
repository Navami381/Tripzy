import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/vu.jpg"; // 🖼️ your background image

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name && email && password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      navigate("/"); // Redirect to Home
    } else {
      setError("Please fill in all fields!");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (name && email && password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      navigate("/"); // Redirect to Home
    } else {
      setError("Please fill in all fields!");
    }
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 flex flex-col gap-5 border border-white/30">
        <h2 className="text-3xl font-extrabold text-center text-black">
          Tripzy {isSignup ? "Sign Up" : "Login"} ✈️
        </h2>
        <p className="text-center text-black">
          {isSignup
            ? "Create your account and start your journey!"
            : "Sign in to start your journey!"}
        </p>

        {error && (
          <div className="text-red-500 text-center font-semibold">{error}</div>
        )}

        {isSignup ? (
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 rounded-lg transition-all duration-300"
            >
              Sign Up
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none bg-white/30 text-black placeholder-gray-700"
              required
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 rounded-lg transition-all duration-300"
            >
              Login
            </button>
          </form>
        )}

        <p className="text-center text-black mt-2">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
          <span
            className="text-yellow-400 font-semibold cursor-pointer hover:underline"
            onClick={() => {
              setError("");
              setIsSignup(!isSignup);
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
