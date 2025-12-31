import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setIsLoggedIn, setUserData } =
    useContext(AppContext);

  const sendVerificationOtp = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/send-verify-otp",
        {},
        { withCredentials: true } // ✅ REQUIRED
      );

      if (data.success) {
        toast.success(data.message);
        navigate("/email-verify");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to send OTP"
      );
    }
  };

  const logout = async () => {
    try {
      await axios.post(
        backendUrl + "/api/auth/logout",
        {},
        { withCredentials: true } // ✅ REQUIRED
      );
      setIsLoggedIn(false);
      setUserData(null);
      navigate("/");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <img
          src={assets.logo}
          alt="logo"
          onClick={() => navigate("/")}
          className="w-28 cursor-pointer hover:opacity-90 transition"
        />

        {/* Right Section */}
        {userData ? (
          <div className="relative group">
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-semibold cursor-pointer shadow-md">
              {userData.name[0].toUpperCase()}
            </div>

            {/* Hover bridge */}
            <div className="absolute top-full left-0 w-full h-2"></div>

            {/* Dropdown */}
            <div
              className="
                absolute right-0 mt-1 w-48
                opacity-0 invisible
                group-hover:opacity-100 group-hover:visible
                transition-all duration-150
              "
            >
              <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden text-sm">
                {!userData.isAccountVerified && (
                  <button
                    onClick={sendVerificationOtp}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition"
                  >
                    Verify Email
                  </button>
                )}
                <button
                  onClick={logout}
                  className="w-full px-4 py-3 text-left text-red-500 hover:bg-gray-50 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login?mode=login")}
            className="px-6 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
