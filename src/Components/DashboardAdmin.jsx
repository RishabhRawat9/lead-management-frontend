import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";
const DashboardAdmin = () => {
  const [customers, setCustomers] = useState([]);
  const [partners, setPartners] = useState([]);
  const navigate = useNavigate();
  const handleLogout = () => {
    // Clear all localStorage data
    localStorage.clear();
    // Redirect to login page
    navigate("/login");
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            My Capital – Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <LogOut size={16} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8 text-black">
        {/* TCP Consolidated View */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            TCP Consolidated View
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    TCP Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Total Leads
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Connected
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Follow up
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Disbursed Cases
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Disbursed Amount
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Rejected
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Document Pending
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                    Send to Lender
                  </th>
                </tr>
              </thead>
              <tbody>
                {partners !== undefined
                  ? partners.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-2">
                          {row.name}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.totalLeads}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.connectedLeads}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.followUpLeads}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.disbursedCases}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.disbursedAmount}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.rejectedCases}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.documentPendingCases}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">
                          {row.sentToLenderCases}
                        </td>
                      </tr>
                    ))
                  : null}
              </tbody>
            </table>
          </div>
        </div>

        {/* All Lead Details Dashboard */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            All Lead Details Dashboard
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Date
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Ref No
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Name
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Mobile
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    City
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    State
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    PIN
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Assigned
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Loan Amount
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Type of Loan
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Connected
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Case Status
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Disbursed Date
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Disbursed Amount
                  </th>
                  <th className="border border-gray-300 px-3 py-2 text-left font-medium">
                    Current Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {customers !== undefined
                  ? customers.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-3 py-2">
                          {row.date}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.id}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.name}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.mobile}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.city}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.state}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.pin}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.assignedTcpPartner}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.loanAmountRequired}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.typeOfLoan}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          <span
                            className={`px-2 py-1 text-xs rounded ${
                              row.connected === "Connected"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {row.connected}
                          </span>
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.caseStatus}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.disbursedDate}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          {row.disbursedAmount}
                        </td>
                        <td className="border border-gray-300 px-3 py-2">
                          <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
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
  );
};

export default DashboardAdmin;
