import { useState } from "react";
import React from "react";
import { useNavigate } from "react-router";

export default function Home() {
  const [loanAmount, setLoanAmount] = useState("100000");
  const [interestRate, setInterestRate] = useState("7.5");
  const [loanTenure, setLoanTenure] = useState("5");
  const [emi, setEmi] = useState(null);

  const navigate = useNavigate();
  function handleLogin() {
    navigate("/login");
  }

  const calculateEMI = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 100 / 12; // Monthly interest rate
    const tenure = parseFloat(loanTenure) * 12; // Total months

    if (principal && rate && tenure) {
      const emiValue =
        (principal * rate * Math.pow(1 + rate, tenure)) /
        (Math.pow(1 + rate, tenure) - 1);
      setEmi(emiValue.toFixed(2));
    }
  };
  function handleSignup() {
    navigate("/signup");
  }

  return (
    <div className="min-h-screen bg-gray-50 w-dvw ">
      {/* Header */}
      <header className="bg-blue-900 text-white">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-1xl font-bold tracking-wide">TALLY CAPITAL</h1>
            <div className="flex gap-3">
              <button
                onClick={handleLogin}
                className="px-6 py-2 bg-gray-600 hover:bg-gray-700 rounded transition-colors"
              >
                Log In
              </button>
              <button
                onClick={handleSignup}
                className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-3xl font-bold mb-6">
            Financial Solutions Tailored to Your Needs
          </h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Competitive rates, simplified processes, and dedicated support to
            help you achieve your financial goals.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Our Offerings */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 border-b-2 border-orange-400 pb-3">
                Our Offerings
              </h3>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-semibold text-blue-700 mb-3">
                    Business Loan
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Fuel your business growth with our flexible loan options.
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-blue-700 mb-3">
                    Loan Against Property
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Unlock the value of your property for your financial needs.
                  </p>
                </div>

                <button className="w-full sm:w-auto px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors">
                  Request Call Back
                </button>
              </div>
            </div>

            {/* EMI Calculator */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 border-b-2 border-orange-400 pb-3">
                EMI Calculator
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Loan Amount ($):
                  </label>
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    placeholder="e.g., 100000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Annual Interest Rate (%):
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    placeholder="e.g., 7.5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Loan Tenure (Years):
                  </label>
                  <input
                    type="number"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(e.target.value)}
                    placeholder="e.g., 5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <button
                  onClick={calculateEMI}
                  className="w-full px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
                >
                  Calculate EMI
                </button>

                {emi && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="text-lg font-semibold text-blue-800 mb-2">
                      Your Monthly EMI:
                    </h4>
                    <p className="text-2xl font-bold text-blue-900">${emi}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
            <div className="max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-orange-400 mb-2">
                    Get in Touch
                  </h4>
                  <p className="text-blue-100 mb-2">📧 info@tallycapital.com</p>
                  <p className="text-blue-100 mb-2">📞 +1 (555) 123-4567</p>
                  <p className="text-blue-100">
                    🏢 123 Finance Street, Business District
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-orange-400 mb-2">
                    Business Hours
                  </h4>
                  <p className="text-blue-100 mb-2">
                    Monday - Friday: 9:00 AM - 6:00 PM
                  </p>
                  <p className="text-blue-100 mb-2">
                    Saturday: 10:00 AM - 4:00 PM
                  </p>
                  <p className="text-blue-100">Sunday: Closed</p>
                </div>
              </div>
            </div>
            <div className="border-t border-blue-700 mt-8 pt-6">
              <p className="text-blue-200">
                © 2024 Tally Capital. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
