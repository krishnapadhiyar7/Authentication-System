import React, { useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Header = ({ learnMoreRef }) => {
  const { userData, getUserData, isLoggedin } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userData) getUserData();
  }, []);

  const handleLearnMore = () => {
    learnMoreRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleGetStarted = () => {
    navigate("/login");
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-40" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 text-center">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <img
            src={assets.header_img}
            alt="user"
            className="w-32 h-32 rounded-full shadow-xl ring-4 ring-white"
          />
        </div>

        {/* Greeting */}
        <h1 className="text-base text-gray-600 mb-2">
          Hey {userData ? userData.name : "Developer"} 👋
        </h1>

        {/* Hero Title */}
        <h2 className="text-4xl sm:text-6xl font-extrabold text-gray-800 leading-tight mb-5">
          Secure & Simple
          <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Authentication System
          </span>
        </h2>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
          Create accounts, verify emails, reset passwords and keep user data
          safe — all in a smooth, easy-to-use experience.
        </p>

        {/* Actions */}
        <div className="flex justify-center gap-6">
          {/* ✅ Show ONLY when NOT logged in */}
          {!isLoggedin && (
            <button
              onClick={handleGetStarted}
              className="
                px-10 py-4 rounded-full
                bg-indigo-600 text-white font-medium
                hover:bg-indigo-500
                hover:shadow-lg
                hover:-translate-y-0.5
                active:scale-95
                transition-all duration-200
              "
            >
              Get Started
            </button>
          )}

          {/* Always visible */}
          <button
            onClick={handleLearnMore}
            className="
              px-10 py-4 rounded-full
              bg-white border border-gray-300
              text-gray-800 font-medium
              hover:bg-gray-50
              hover:shadow-md
              hover:-translate-y-0.5
              active:scale-95
              transition-all duration-200
            "
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Header;
