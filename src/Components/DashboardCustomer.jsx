import React, { useEffect, useState } from "react";
import { Plus, Check, X, FileText, LogOut } from "lucide-react";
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

  const handleInputChange = (field, value) => {
    setNewEntry((prev) => ({
      ...prev,
      [field]: value,
      id: id.id,
    }));
  };
  const id = useParams();
  useEffect(() => {
    //get the leads.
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
        console.log("here");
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
      loanAmount: "",
    });
    setIsAdding(false);
  };

  const handleAddNew = () => {
    setIsAdding(true);
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorage.clear();
    // Redirect to login page
    navigate("/login");
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold">DASHBOARD</h1>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <LogOut size={16} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-400 rounded-lg p-4 mb-4 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-green-800 bg-green-200 px-2 py-1 rounded">
                PRIORITY
              </span>
            </div>

            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">Name:</span>
              <span className="font-semibold text-gray-900">
                {customerData.name || "N/A"}
              </span>
            </div>

            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">Email:</span>
              <span className="font-semibold text-blue-600">
                {customerData.email}
              </span>
            </div>

            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">Phone:</span>
              <span className="font-semibold text-gray-900">
                {customerData.mobile || "N/A"}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">
                Assigned Tcp Name:
              </span>
              <span className="font-semibold text-gray-900">
                {customerData.assignedTcpPartnerName || "N/A"}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">
                Loan Amount:
              </span>
              <span className="font-semibold text-gray-900">
                {customerData.loanAmountRequired || "N/A"}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-sm font-medium text-gray-600">
                Potential Earnings:
              </span>
              <span className="font-semibold text-gray-900">
                {customerData.potentialEarning || "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 md:p-6">
        {/* Add Button */}
        <div className="flex justify-center mb-4 md:mb-6">
          <button
            onClick={handleAddNew}
            disabled={isAdding}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 md:px-6 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm md:text-base"
          >
            <Plus size={18} className="md:w-5 md:h-5" />
            Add
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white text-black rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  NAME
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  MOBILE
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  CITY
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  STATE
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  PIN
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  ASSIGNED TCP NAME
                </th>
                <th className="px-4 py-4 text-left font-semibold text-sm">
                  LOAN AMOUNT REQUIRED
                </th>
              </tr>
            </thead>

            <tbody>
              {isAdding && (
                <tr className="bg-blue-50 border-b-2 border-blue-200">
                  <td className="px-4 py-4">
                    <input
                      type="text"
                      value={newEntry.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder="Enter name"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="tel"
                      value={newEntry.mobile}
                      onChange={(e) =>
                        handleInputChange("mobile", e.target.value)
                      }
                      placeholder="Mobile number"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="text"
                      value={newEntry.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      placeholder="City"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="text"
                      value={newEntry.state}
                      onChange={(e) =>
                        handleInputChange("state", e.target.value)
                      }
                      placeholder="State"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="text"
                      value={newEntry.pin}
                      onChange={(e) => handleInputChange("pin", e.target.value)}
                      placeholder="PIN"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  {/* EMAIL INPUT - Already exists */}
                  <td className="px-4 py-4">
                    <input
                      type="email"
                      value={newEntry.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder="Email"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  {/* PASSWORD INPUT - Already exists */}
                  <td className="px-4 py-4">
                    <input
                      type="password"
                      value={newEntry.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      placeholder="Password"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    Auto-assigned
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={newEntry.loanAmountRequired}
                        onChange={(e) =>
                          handleInputChange(
                            "loanAmountRequired",
                            e.target.value
                          )
                        }
                        placeholder="Amount"
                        className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        onClick={handleSave}
                        className="bg-green-600 hover:bg-green-700 text-white p-1 rounded transition-colors"
                        title="Save"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-red-600 hover:bg-red-700 text-white p-1 rounded transition-colors"
                        title="Cancel"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}

              {leads
                ? leads.map((loan, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.mobile}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.city}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.state}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.pin}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        {loan.assignedTcpPartnerName}
                      </td>
                      <td className="px-4 py-4 text-sm text-black">
                        ₹{loan.loanAmountRequired}
                      </td>
                    </tr>
                  ))
                : null}

              {/* Empty State Row */}
              {leads.length === 0 && !isAdding && (
                <tr>
                  <td colSpan="7" className="px-4 py-16 text-center">
                    <div className="flex flex-col items-center text-gray-500">
                      <FileText size={48} className="mb-4 text-gray-400" />
                      <p className="text-lg font-medium">No data found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Results Counter */}
          <div className="bg-gray-50 px-4 py-2 text-sm text-gray-600">
            Showing {leads.length} of {leads.length} results
          </div>
        </div>
      </div>
    </div>
  );
}
