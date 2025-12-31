import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { backendUrl, setIsLoggedIn } = useContext(AppContext);

  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle query param
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const mode = params.get("mode");
    if (mode === "signup") setState("Sign Up");
    if (mode === "login") setState("Login");
  }, [location.search]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(
          backendUrl + "/api/auth/register",
          { name, email, password }
        );

        if (!data.success) return toast.error(data.message);

        setIsLoggedIn(true);
        toast.success("Account created successfully");
        navigate("/");
      } else {
        const { data } = await axios.post(
          backendUrl + "/api/auth/login",
          { email, password }
        );

        if (!data.success) return toast.error(data.message);

        setIsLoggedIn(true);
        toast.success("Login successful");
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4">
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-xl border border-gray-200 overflow-hidden">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={assets.logo}
            alt="logo"
            onClick={() => navigate("/")}
            className="w-28 cursor-pointer hover:opacity-80 transition"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          {state === "Login" ? "Welcome back" : "Create your account"}
        </h2>
        <p className="text-gray-600 text-center mb-8">
          {state === "Login"
            ? "Login to access your account"
            : "Sign up to get started"}
        </p>

        {/* Tabs */}
        <div className="flex mb-8 bg-gray-100 rounded-full p-1">
          {["Login", "Sign Up"].map((item) => (
            <button
              key={item}
              onClick={() => setState(item)}
              className={`w-1/2 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                state === item
                  ? "bg-white shadow text-indigo-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Animated Form */}
        <form onSubmit={onSubmitHandler} className="space-y-5">
          {/* Animated Name Field */}
          <div
            className={`transition-all duration-300 ease-in-out ${
              state === "Sign Up"
                ? "max-h-24 opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-2 overflow-hidden"
            }`}
          >
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white"
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white"
            required
          />

          {/* Submit */}
          <button
            className="
              w-full py-3 rounded-full
              bg-gradient-to-r from-indigo-600 to-purple-600
              text-white font-medium
              hover:shadow-lg
              hover:-translate-y-0.5
              active:scale-95
              transition-all duration-200
            "
          >
            {state}
          </button>
        </form>

        {/* Footer Switch */}
        <p className="text-center text-sm text-gray-600 mt-8">
          {state === "Login" ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setState("Sign Up")}
                className="text-indigo-600 cursor-pointer hover:underline"
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("Login")}
                className="text-indigo-600 cursor-pointer hover:underline"
              >
                Login here
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;
