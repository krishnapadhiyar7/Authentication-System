import React, { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const EmailVerify = () => {
  axios.defaults.withCredentials = true;

  const { backendUrl, isLoggedin, userData } = useContext(AppContext);
  const navigate = useNavigate();

  const inputRefs = useRef([]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [cooldown, setCooldown] = useState(30);
  const [verified, setVerified] = useState(false);

  /* ================= OTP INPUT HANDLERS ================= */
  const handleInput = (e, index) => {
    if (e.target.value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").slice(0, 6);
    paste.split("").forEach((char, i) => {
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = char;
      }
    });
  };

  /* ================= SEND OTP ON LOAD ================= */
  useEffect(() => {
    if (!isLoggedin) return;

    const sendOtp = async () => {
      try {
        await axios.post(backendUrl + "/api/auth/send-verify-otp");
        setCooldown(30);
      } catch {
        toast.error("Failed to send OTP");
      }
    };

    sendOtp();
  }, [isLoggedin]);

  /* ================= COOLDOWN TIMER ================= */
  useEffect(() => {
    if (cooldown === 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  /* ================= RESEND OTP ================= */
  const handleResendOtp = async () => {
    try {
      setResendLoading(true);
      const { data } = await axios.post(
        backendUrl + "/api/auth/send-verify-otp"
      );

      if (data.success) {
        toast.success("OTP resent to your email");
        setCooldown(30);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  /* ================= VERIFY OTP ================= */
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const otp = inputRefs.current.map((el) => el.value).join("");
    if (otp.length !== 6) {
      return toast.error("Enter valid 6-digit OTP");
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        backendUrl + "/api/auth/verify-account",
        { otp }
      );

      if (data.success) {
        setVerified(true);
        setTimeout(() => navigate("/"), 1500);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  if (userData?.isAccountVerified) {
    navigate("/");
    return null;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 text-sm text-center">

        {/* SUCCESS */}
        {verified ? (
          <div className="py-10 animate-fadeIn">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
              <svg
                className="w-10 h-10 text-green-600 animate-scaleIn"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              Email Verified!
            </h2>
            <p className="text-gray-600 mt-1">
              Redirecting to home...
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-semibold text-gray-800 mb-2">
              Verify Your Email
            </h1>
            <p className="mb-6 text-gray-600">
              Enter the 6-digit OTP sent to your email
            </p>

            {/* OTP INPUTS */}
            <div
              className="flex justify-between mb-6"
              onPaste={handlePaste}
            >
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    type="text"
                    maxLength="1"
                    className="w-12 h-12 border rounded-md text-center text-lg focus:outline-indigo-500"
                  />
                ))}
            </div>

            <button
              disabled={loading}
              onClick={onSubmitHandler}
              className="w-full py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>

            {/* RESEND OTP */}
            <div className="mt-4">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={cooldown > 0 || resendLoading}
                className="text-indigo-600 text-sm hover:underline disabled:opacity-50"
              >
                {cooldown > 0
                  ? `Resend OTP in ${cooldown}s`
                  : resendLoading
                  ? "Resending..."
                  : "Resend OTP"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Animations */}
      <style>
        {`
          .animate-scaleIn {
            animation: scaleIn 0.4s ease-out forwards;
          }
          .animate-fadeIn {
            animation: fadeIn 0.4s ease-out forwards;
          }
          @keyframes scaleIn {
            0% { transform: scale(0.5); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default EmailVerify;
