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

  const renderFormFields = () => {
    const commonClasses =
      "p-2 border text-black border-blue-900 rounded focus:outline-none focus:ring-2 focus:ring-blue-800";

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
          />

          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
          />

          <input
            className={commonClasses}
            type="text"
            name="mobile"
            placeholder="Mobile"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="city"
            placeholder="City"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="state"
            placeholder="State"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="pin"
            placeholder="PIN"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="loanAmountRequired"
            placeholder="Loan Amount Required"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="password"
            onChange={handleInputChange}
          />

          {loanFor === "someoneElse" && (
            <input
              className={commonClasses}
              type="text"
              name="PotentialEarning"
              placeholder="Potential Earning"
              onChange={handleInputChange}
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
          />
          <input
            className={commonClasses}
            type="text"
            name="mobile"
            placeholder="Mobile"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="city"
            placeholder="City"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="state"
            placeholder="State"
            onChange={handleInputChange}
          />

          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="password"
            onChange={handleInputChange}
          />
          <p>referral code: {referralCode}</p>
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
          />
          <input
            className={commonClasses}
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="text"
            name="adminCode"
            placeholder="Admin Code"
            onChange={handleInputChange}
          />
          <input
            className={commonClasses}
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleInputChange}
          />
        </>
      );
    }

    return null;
  };

  const handleSubmit = () => {
    console.log("Submitted data:", {
      referralCode,
      role,
      loanFor,
      ...formData,
    });

    axios
      .post("http://localhost:8080/api/auth/signup", formData)
      .then((response) => {
        console.log("Success:", response.data.body.token);
        localStorage.setItem("jwt", response.data.body.token);
        if (role === "partner") {
          // this is to just get the customer list for the partner.
          setTcpId(response.data.body.partnerInfo.id);
          setTcpCode(response.data.body.partnerInfo.referralCode);
          localStorage.setItem("code", response.data.body.partnerInfo.id);
          navigate(`/partner/${response.data.body.partnerInfo.id}`);
        } else if (role === "admin") {
          navigate("/admin");
        } else if (role === "customer") {
          navigate("/customer");
        }
      })
      .catch((error) => {
        alert(error);
      });
    setFormData({});
    setLoanFor("");
    setRole("");
  };

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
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
              className="w-full text-black p-2 border border-blue-900 rounded focus:outline-none focus:ring-2 focus:ring-blue-800"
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
            className="mt-6 w-full bg-blue-900 text-white py-2 rounded hover:bg-blue-800 transition duration-200"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
