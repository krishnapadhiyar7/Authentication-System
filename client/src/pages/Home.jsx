import React, { useRef } from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";

const Home = () => {
  const learnMoreRef = useRef(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Header learnMoreRef={learnMoreRef} />

      {/* Learn More Section */}
      <section
        ref={learnMoreRef}
        className="max-w-6xl mx-auto px-6 py-24"
      >
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            How This Application Helps You
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            This authentication system is designed to be secure, reliable, and
            easy to understand — even for users with no technical background.
          </p>
        </div>

        {/* Feature Explanation (NO CARDS) */}
        <div className="space-y-14">
          {/* Step 1 */}
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Easy Account Creation
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl">
                Users can quickly create an account by entering their name,
                email address, and password. The signup process is simple and
                guided, making it easy for anyone to get started without any
                technical knowledge.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Email Verification for Safety
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl">
                After registration, a one-time verification code is sent to the
                user’s email address. This step ensures that the account belongs
                to a real person and helps prevent unauthorized access.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Secure Login Experience
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl">
                Once verified, users can log in securely using their credentials.
                The system manages authentication safely in the background,
                ensuring a smooth and protected login experience.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Password Recovery Support
              </h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl">
                If a user forgets their password, they can securely reset it
                using a verification code sent to their email. This ensures
                account recovery without compromising security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Footer (HOME PAGE ONLY) */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center">
          <p className="text-gray-600 text-sm flex items-center justify-center gap-1">
            Made with
            <span className="text-red-500 animate-pulse">❤️</span>
            by
            <span className="font-semibold text-gray-800">
              Krishna Padhiyar
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
