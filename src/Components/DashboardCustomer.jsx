import React, { useEffect, useState } from "react";
import {
  Plus,
  Check,
  X,
  FileText,
  LogOut,
  Users,
  TrendingUp,
  DollarSign,
  User,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";

export default function LoanDashboard() {
  const [leads, setLeads] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [customerData, setCustomerData] = useState({});
  const [newEntry, setNewEntry] = useState({
    name: "",
    mobile: "",
    city: "",
    state: "",
    pin: "",
    loanAmountRequired: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  // Function to format date to show only date without time
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch (error) {
      return dateString;
    }
  };

  const handleInputChange = (field, value) => {
    setNewEntry((prev) => ({
      ...prev,
      [field]: value,
      id: id.id,
    }));
  };

  const id = useParams();

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    axios
      .get(`http://localhost:8080/api/auth/customer/${id.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res);
        if (res.data) {
          const customer = res.data.find((el) => el.email !== null);
          setCustomerData(customer);
          const leadData = res.data.filter((lead) => lead.id !== customer.id);
          setLeads(leadData);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const handleSave = () => {
    const token = localStorage.getItem("jwt");
    axios
      .post(`http://localhost:8080/api/auth/customer/add`, newEntry, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res);
        // Refresh the data after successful save
        window.location.reload();
      })
      .catch((err) => console.log(err));
    setIsAdding(false);
  };

  const handleCancel = () => {
    setNewEntry({
      name: "",
      mobile: "",
      city: "",
      state: "",
      pin: "",
      loanAmountRequired: "",
      email: "",
      password: "",
    });
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setIsAdding(true);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const totalLeads = leads?.length || 0;
  const totalLoanAmount =
    leads?.reduce(
      (sum, lead) => sum + (parseFloat(lead.loanAmountRequired) || 0),
      0
    ) || 0;
  const avgLoanAmount = totalLeads > 0 ? totalLoanAmount / totalLeads : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                <User size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Customer Dashboard</h1>
                <p className="text-blue-200 text-sm">Loan Management Portal</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <LogOut size={18} />
              <span className="hidden md:inline font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Priority Lead Card */}
        {customerData?.email && (
          <div className="bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-400 rounded-xl p-6 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Name</p>
                <p className="text-base font-semibold text-gray-900">
                  {customerData.name || "N/A"}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Email</p>
                <p className="text-base font-semibold text-blue-600">
                  {customerData.email}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Phone</p>
                <p className="text-base font-semibold text-gray-900">
                  {customerData.mobile || "N/A"}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">
                  Assigned TCP
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {customerData.assignedTcpPartnerName || "N/A"}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">Loan Amount</p>
                <p className="text-base font-semibold text-gray-900">
                  ₹{customerData.loanAmountRequired?.toLocaleString() || "N/A"}
                </p>
              </div>

              <div className="space-y-1 bg-green-200 p-3 rounded-lg">
                <p className="text-sm font-medium text-green-700">
                  💰 Potential Earnings
                </p>
                <p className="text-lg font-bold text-green-800">
                  ₹{customerData.potentialEarning?.toLocaleString() || "0"}
                </p>
              </div>
            </div>
          </div>
        )}

        {isAdding && (
          <div className="bg-white  text-black rounded-xl shadow-xl border border-gray-100 p-6">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 rounded-lg mb-6">
              <h3 className="text-lg font-bold flex items-center">
                <Plus className="mr-2" size={20} />
                Add New Lead
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={newEntry.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter full name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile *
                </label>
                <input
                  type="tel"
                  value={newEntry.mobile}
                  onChange={(e) => handleInputChange("mobile", e.target.value)}
                  placeholder="Enter mobile number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={newEntry.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  value={newEntry.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  placeholder="Enter password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  value={newEntry.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  placeholder="Enter city"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State *
                </label>
                <input
                  type="text"
                  value={newEntry.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  placeholder="Enter state"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PIN Code *
                </label>
                <input
                  type="text"
                  value={newEntry.pin}
                  onChange={(e) => handleInputChange("pin", e.target.value)}
                  placeholder="Enter PIN code"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Amount Required *
                </label>
                <input
                  type="number"
                  value={newEntry.loanAmountRequired}
                  onChange={(e) =>
                    handleInputChange("loanAmountRequired", e.target.value)
                  }
                  placeholder="Enter amount"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={handleCancel}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <X size={16} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Check size={16} />
                Save Lead
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-xl border border-gray-100">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-xl">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold flex items-center">
                  <FileText className="mr-3" size={24} />
                  Lead Management Dashboard
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  Manage your loan applications
                </p>
              </div>
              <button
                onClick={handleAddNew}
                disabled={isAdding}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
              >
                <Plus size={18} />
                <span className="font-medium">Add New Lead</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-200">
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Mobile
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      City
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      State
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      PIN
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Assigned TCP
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Loan Amount
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y text-black divide-gray-200">
                  {leads && leads.length > 0 ? (
                    leads.map((loan, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        <td className="px-4 py-4 text-sm text-gray-900">
                          {formatDate(loan.registeredAt)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-medium text-gray-900">
                            {loan.name}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {loan.mobile}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {loan.city}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {loan.state}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {loan.pin}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">
                          {loan.assignedTcpPartnerName || "-"}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                          ₹{loan.loanAmountRequired?.toLocaleString() || 0}
                        </td>
                      </tr>
                    ))
                  ) : !isAdding ? (
                    <tr>
                      <td colSpan="8" className="px-4 py-16 text-center">
                        <div className="flex flex-col items-center text-gray-500">
                          <FileText size={48} className="mb-4 text-gray-400" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">
                            No leads found
                          </h3>
                          <p className="text-gray-500">
                            Start by adding your first lead
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            {leads && leads.length > 0 && (
              <div className="bg-gray-50 px-4 py-3 text-sm text-gray-600 rounded-b-lg mt-4">
                Showing {leads.length} of {leads.length} results
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
