import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { LogOut, Users, TrendingUp, FileText, DollarSign } from "lucide-react";

const DashboardAdmin = () => {
  const [customers, setCustomers] = useState([]);
  const [partners, setPartners] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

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
      return dateString; // fallback to original string if parsing fails
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    axios
      .get("http://localhost:8080/api/auth/admin", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res);
        setCustomers(res.data.customers);
        setPartners(res.data.partners);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                <TrendingUp size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-blue-200 text-sm">
                  Tally Capital Management
                </p>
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
        {/* TCP Consolidated View */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-xl">
            <h2 className="text-xl font-bold flex items-center">
              <Users className="mr-3" size={24} />
              TCP Consolidated View
            </h2>
            <p className="text-blue-100 text-sm mt-1">
              Partner performance overview
            </p>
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
                      TCP Name
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Total Leads
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Connected
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Follow up
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Disbursed Cases
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Disbursed Amount
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Rejected
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Document Pending
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Send to Lender
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {partners !== undefined
                    ? partners.map((row, index) => (
                        <tr
                          key={index}
                          className="hover:bg-gray-50 transition-colors duration-150"
                        >
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {formatDate(row.registeredAt)}
                          </td>
                          <td className="px-4 py-4">
                            <div className="font-medium text-gray-900">
                              {row.name}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {row.totalLeads}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {row.connectedLeads}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              {row.followUpLeads}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                              {row.disbursedCases}
                            </span>
                          </td>
                          <td className="px-4 py-4 font-semibold text-gray-900">
                            ₹{row.disbursedAmount?.toLocaleString() || 0}
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              {row.rejectedCases}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                              {row.documentPendingCases}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                              {row.sentToLenderCases}
                            </span>
                          </td>
                        </tr>
                      ))
                    : null}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* All Lead Details Dashboard */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-t-xl">
            <h2 className="text-xl font-bold flex items-center">
              <FileText className="mr-3" size={24} />
              All Lead Details Dashboard
            </h2>
            <p className="text-green-100 text-sm mt-1">
              Comprehensive lead information
            </p>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-200">
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Ref No
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Mobile
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      City
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      State
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      PIN
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Assigned
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Loan Amount
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Type of Loan
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Connected
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Case Status
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Disbursed Date
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Disbursed Amount
                    </th>
                    <th className="px-3 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Current Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {customers !== undefined
                    ? customers.map((row, index) => (
                        <tr
                          key={index}
                          className="hover:bg-gray-50 transition-colors duration-150"
                        >
                          <td className="px-3 py-4 text-sm text-gray-900">
                            {formatDate(row.registeredAt)}
                          </td>
                          <td className="px-3 py-4">
                            <span className="text-sm font-mono text-gray-700 bg-gray-100 px-2 py-1 rounded">
                              {row.id}
                            </span>
                          </td>
                          <td className="px-3 py-4">
                            <div className="font-medium text-gray-900">
                              {row.name}
                            </div>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {row.mobile}
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {row.city}
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {row.state}
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {row.pin}
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {row.assignedTcpPartner}
                          </td>
                          <td className="px-3 py-4 text-sm font-semibold text-gray-900">
                            ₹{row.loanAmountRequired?.toLocaleString() || 0}
                          </td>
                          <td className="px-3 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {row.loanType}
                            </span>
                          </td>
                          <td className="px-3 py-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                row.connected === "Connected"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {row.connected}
                            </span>
                          </td>
                          <td className="px-3 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              {row.caseStatus}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            {formatDate(row.disbursedDate)}
                          </td>
                          <td className="px-3 py-4 text-sm font-semibold text-gray-900">
                            ₹{row.disbursedAmount?.toLocaleString() || 0}
                          </td>
                          <td className="px-3 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                              {row.currentStatus}
                            </span>
                          </td>
                        </tr>
                      ))
                    : null}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
