import React from "react";

import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useSearchParams } from "react-router";
import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [role, setRole] = useState("");
  const [partnerId, setPartnerId] = useState();

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const referralCode = searchParams.get("ref");
  useEffect(() => {
    if (referralCode) {
      localStorage.setItem("referralCode", referralCode);
    }
  }, [referralCode]);

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    axios
      .post("http://localhost:8080/api/auth/login", {
        email: email,
        password: password,
      })
      .then((response) => {
        console.log("Success:", response);
        localStorage.setItem("jwt", response.data.body.token);
        setRole(response.data.body.role);
        if (response.data.body.role === "partner") {
          setPartnerId(response.data.body.partnerInfo.id);
          const id = parseInt(response.data.body.partnerInfo.id);
          localStorage.setItem("code", response.data.body.partnerInfo.id);
          navigate(`/partner/${id}`);
        } else if (response.data.body.role === "admin") {
          navigate("/admin");
        } else if (response.data.body.role === "customer") {
          navigate(`/customer/${response.data.body.customerInfo.id}`);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    console.log("Login attempt:", { email, password });
    setIsSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-blue-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Form Container */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-700 mb-2">Sign In</h1>
          </div>

          {/* Form */}
          <div className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors pr-12"
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-gray-900 text-white py-4 px-4 rounded-xl font-semibold hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Submit"
              )}
            </button>
          </div>
          <p className="text-center text-sm text-gray-600 mt-6">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-blue-700 hover:text-blue-800 font-medium transition-colors"
            >
              Sign up for free
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
