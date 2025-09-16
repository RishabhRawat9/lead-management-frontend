import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import useStore from "../store";
import { useSearchParams } from "react-router";
import { useEffect } from "react";

export default function SignUpPage() {
  const [role, setRole] = useState("");
  const [loanFor, setLoanFor] = useState("");
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const referralCode = searchParams.get("ref");

  useEffect(() => {
    if (referralCode) {
      setRole("customer");
      setFormData((prev) => ({
        ...prev,
        referralCode: referralCode,
      }));
    }
  }, [referralCode]);

  const setTcpId = useStore((state) => state.setTcpId);
  const setTcpCode = useStore((state) => state.setTcpCode);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
      role: role,
      loanFor: loanFor,
      referralCode: referralCode,
    });
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      console.log("Submitted data:", {
        referralCode,
        role,
        loanFor,
        ...formData,
      });

      const response = await axios.post(
        "http://localhost:8080/api/auth/signup",
        formData
      );

      console.log("Success:", response);
      localStorage.setItem("jwt", response.data.token);

      if (role === "partner") {
        setTcpId(response.data.partnerInfo.id);
        setTcpCode(response.data.partnerInfo.referralCode);
        localStorage.setItem("code", response.data.partnerInfo.id);
        navigate(`/partner/${response.data.partnerInfo.id}`);
      } else if (role === "admin") {
        navigate("/admin");
      } else if (role === "customer") {
        navigate(`/customer/${response.data.customerInfo.id}`);
      }

      // Reset form on success
      setFormData({});
      setLoanFor("");
      if (!referralCode) {
        setRole("");
      }
    } catch (error) {
      console.error("Signup error:", error);
      let errorMessage = "An error occurred during signup. Please try again.";

      if (error.response) {
        if (error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (error.response.data && error.response.data.error) {
          errorMessage = error.response.data.error;
        } else if (error.response.status === 400) {
          errorMessage = "Invalid input data. Please check your information.";
        } else if (error.response.status === 409) {
          errorMessage = "User already exists with this email.";
        } else if (error.response.status === 422) {
          errorMessage = "Validation failed. Please check all required fields.";
        } else if (error.response.status === 500) {
          errorMessage = "Server error. Please try again later.";
        } else {
          errorMessage = `Error: ${error.response.status} - ${error.response.statusText}`;
        }
      } else if (error.request) {
        errorMessage = "Network error. Please check your internet connection.";
      } else {
        errorMessage = error.message || "An unexpected error occurred.";
      }

      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFormFields = () => {
    const commonClasses =
      "p-2 border text-black border-blue-900 rounded focus:outline-none focus:ring-2 focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed";

    if (role === "customer") {
      return (
        <>
          <div>
            <label className="block text-blue-900 font-medium mb-1">
              Loan requested for
            </label>
            <select
              value={loanFor}
              onChange={(e) => setLoanFor(e.target.value)}
              disabled={isLoading}
              className={commonClasses + " w-full"}
            >
              <option value="">-- Select --</option>
              <option value="self">Self</option>
              <option value="someoneElse">Someone Else</option>
            </select>
          </div>

          <input
            className={commonClasses}
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          <input
            className={commonClasses}
            type="tel"
            name="mobile"
            placeholder="Mobile"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="city"
            placeholder="City"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="state"
            placeholder="State"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="pin"
            placeholder="PIN"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="number"
            name="loanAmountRequired"
            placeholder="Loan Amount Required"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          {loanFor === "someoneElse" && (
            <input
              className={commonClasses}
              type="number"
              name="PotentialEarning"
              placeholder="Potential Earning"
              onChange={handleInputChange}
              disabled={isLoading}
            />
          )}
        </>
      );
    }

    if (role === "partner") {
      return (
        <>
          <input
            className={commonClasses}
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="tel"
            name="mobile"
            placeholder="Mobile"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="city"
            placeholder="City"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="state"
            placeholder="State"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />

          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          {referralCode && (
            <p className="text-green-700 text-sm">
              Referral code: <strong>{referralCode}</strong>
            </p>
          )}
        </>
      );
    }

    if (role === "admin") {
      return (
        <>
          <input
            className={commonClasses}
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="text"
            name="adminCode"
            placeholder="Admin Code"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleInputChange}
            disabled={isLoading}
            required
          />
        </>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 relative">
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg z-10">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-900"></div>
              <p className="mt-2 text-blue-900">Creating account...</p>
            </div>
          </div>
        )}

        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">
          Sign Up
        </h2>

        {!referralCode && (
          <div className="mb-4">
            <label className="block text-blue-900 font-medium mb-1">
              Select Role
            </label>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setLoanFor("");
              }}
              disabled={isLoading}
              className="w-full text-black p-2 border border-blue-900 rounded focus:outline-none focus:ring-2 focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option className="text-black" value="">
                -- Choose Role --
              </option>
              <option className="text-black" value="customer">
                Customer
              </option>
              <option className="text-black" value="partner">
                Tally Capital Partner
              </option>
              <option className="text-black" value="admin">
                Admin
              </option>
            </select>
          </div>
        )}

        {/* Show referral message if there's a referral code */}
        {referralCode && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 rounded">
            <p className="text-green-700 text-sm">
              You're signing up with referral code:{" "}
              <strong>{referralCode}</strong>
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3">{renderFormFields()}</div>

        {role && (
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className={`mt-6 w-full py-2 rounded transition duration-200 ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-900 hover:bg-blue-800"
            } text-white`}
          >
            {isLoading ? "Creating Account..." : "Submit"}
          </button>
        )}
      </div>
    </div>
  );
}
