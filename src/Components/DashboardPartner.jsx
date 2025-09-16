import React, { useState, useEffect } from "react";
import {
  Edit3,
  Save,
  X,
  Phone,
  LogOut,
  MapPin,
  User,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  Users,
  DollarSign,
} from "lucide-react";
import axios from "axios";
import useStore from "../store";
import { useNavigate, useParams } from "react-router";
import { useSearchParams } from "react-router";

const DashboardPartner = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(false);
  const [partnerCode, setPartnerCode] = useState();
  const [custId, setCustid] = useState(null);
  const url = import.meta.env.VITE_BASE_URL;

  const tcpCode = localStorage.getItem("code");
  let id = useParams();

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

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    setLoading(true);
    axios
      .get(`http://localhost:8080/api/auth/partner/${id.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res);
        setData(res?.data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleEdit = (row) => {
    setEditingId(row.id);
    setEditData({
      assigned: row.assigned,
      loanAmount: row.loanAmount,
      loanType: row.loanType,
      connected: row.connected,
      caseStatus: row.caseStatus,
      disbursedDate: row.disbursedDate,
      disbursedAmount: row.disbursedAmount,
      currentStatus: row.currentStatus,
    });
  };

  const handleSave = () => {
    const token = localStorage.getItem("jwt");
    const updateData = {
      assigned: editData.assigned,
      loanAmount: editData.loanAmount,
      loanType: editData.loanType,
      connected: editData.connected,
      caseStatus: editData.caseStatus,
      disbursedDate: editData.disbursedDate,
      disbursedAmount: editData.disbursedAmount,
      currentStatus: editData.currentStatus,
    };

    axios
      .patch(
        `http://localhost:8080/api/auth/partner/update/${editingId}`,
        updateData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => console.log(res))
      .catch((err) => console.log(err));

    setData(
      data.map((item) =>
        item.id === editingId ? { ...item, ...editData } : item
      )
    );
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleInputChange = (field, value) => {
    setEditData({ ...editData, [field]: value });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "follow up":
        return "bg-yellow-100 text-yellow-800";
      case "pending to connect":
        return "bg-orange-100 text-orange-800";
      case "send to lender":
        return "bg-blue-100 text-blue-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getConnectionColor = (status) => {
    return status === "Connected"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800";
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Calculate stats
  const totalLeads = data?.length || 0;
  const connectedLeads =
    data?.filter((lead) => lead.connected === "Connected").length || 0;
  const approvedCases =
    data?.filter((lead) => lead.caseStatus === "Approved").length || 0;
  const totalDisbursed =
    data?.reduce(
      (sum, lead) => sum + (parseFloat(lead.disbursedAmount) || 0),
      0
    ) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                <FileText size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Partner Dashboard</h1>
                <p className="text-blue-200 text-sm">Lead Management Portal</p>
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
        {/* Stats Cards */}
        <a className="text-blue-100 text-xs font-medium">
          Referral Link: {`${url}/signup?ref=${tcpCode}`}
        </a>
        {/* Lead Details Dashboard */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-xl">
            <h2 className="text-xl font-bold flex items-center">
              <FileText className="mr-3" size={24} />
              Lead Details Dashboard
            </h2>
            <p className="text-blue-100 text-sm mt-1">
              Manage your assigned leads
            </p>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2 text-gray-600">Loading data...</span>
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-gray-200">
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Ref No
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
                        Assigned
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Loan Amount
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Type of Loan
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Connected
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Case Status
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Disbursed Date
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Disbursed Amount
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Current Status
                      </th>
                      <th className="px-4 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {data && data.length > 0
                      ? data.map((row, index) => (
                          <tr
                            key={row.id}
                            className="hover:bg-gray-50 transition-colors duration-150 group"
                          >
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {formatDate(row.registeredAt)}
                            </td>
                            <td className="px-4 py-4">
                              <span className="text-sm font-mono text-gray-700 bg-gray-100 px-2 py-1 rounded">
                                {row.id}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="font-medium text-gray-900">
                                {row.name}
                              </div>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {row.mobile}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {row.city}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {row.state}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {row.pin}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-700">
                              {row.assigned}
                            </td>
                            <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                              ₹{row.loanAmountRequired?.toLocaleString() || 0}
                            </td>

                            <td className="px-4 py-4 text-sm text-gray-900">
                              {editingId === row.id ? (
                                <select
                                  value={editData.loanType || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "loanType",
                                      e.target.value
                                    )
                                  }
                                  className="w-full text-black px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select Type</option>
                                  <option value="Business Loan">
                                    Business Loan
                                  </option>
                                  <option value="Personal Loan">
                                    Personal Loan
                                  </option>
                                  <option value="Home Loan">Home Loan</option>
                                  <option value="LOP">LOP</option>
                                </select>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  {row.loanType || "-"}
                                </span>
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm">
                              {editingId === row.id ? (
                                <select
                                  value={editData.connected || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "connected",
                                      e.target.value
                                    )
                                  }
                                  className="w-full text-black px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select</option>
                                  <option value="Connected">Connected</option>
                                  <option value="Not Connected">
                                    Not Connected
                                  </option>
                                </select>
                              ) : row.connected ? (
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConnectionColor(
                                    row.connected
                                  )}`}
                                >
                                  {row.connected}
                                </span>
                              ) : (
                                "-"
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm">
                              {editingId === row.id ? (
                                <select
                                  value={editData.caseStatus || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "caseStatus",
                                      e.target.value
                                    )
                                  }
                                  className="w-full text-black px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select Status</option>
                                  <option value="Follow up">Follow up</option>
                                  <option value="Pending to Connect">
                                    Pending to Connect
                                  </option>
                                  <option value="Send to Lender">
                                    Send to Lender
                                  </option>
                                  <option value="Approved">Approved</option>
                                  <option value="Rejected">Rejected</option>
                                </select>
                              ) : row.caseStatus ? (
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                                    row.caseStatus
                                  )}`}
                                >
                                  {row.caseStatus}
                                </span>
                              ) : (
                                "-"
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm text-gray-900">
                              {editingId === row.id ? (
                                <input
                                  type="date"
                                  value={editData.disbursedDate || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "disbursedDate",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              ) : (
                                formatDate(row.disbursedDate)
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                              {editingId === row.id ? (
                                <input
                                  type="text"
                                  value={editData.disbursedAmount || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "disbursedAmount",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  placeholder="Amount"
                                />
                              ) : (
                                `₹${row.disbursedAmount?.toLocaleString() || 0}`
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm">
                              {editingId === row.id ? (
                                <select
                                  value={editData.currentStatus || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "currentStatus",
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                  <option value="">Select</option>
                                  <option value="Open">Open</option>
                                  <option value="Closed">Closed</option>
                                  <option value="On Hold">On Hold</option>
                                </select>
                              ) : (
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    row.currentStatus === "Open"
                                      ? "bg-green-100 text-green-800"
                                      : row.currentStatus === "Closed"
                                      ? "bg-gray-100 text-gray-800"
                                      : "bg-yellow-100 text-yellow-800"
                                  }`}
                                >
                                  {row.currentStatus || "Open"}
                                </span>
                              )}
                            </td>

                            <td className="px-4 py-4 text-sm">
                              {editingId === row.id ? (
                                <div className="flex items-center space-x-2">
                                  <button
                                    onClick={handleSave}
                                    className="inline-flex items-center p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors"
                                    title="Save"
                                  >
                                    <Save className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={handleCancel}
                                    className="inline-flex items-center p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Cancel"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => handleEdit(row)}
                                  className="inline-flex items-center p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                                  title="Edit"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      : null}
                  </tbody>
                </table>
              )}
            </div>

            {data && data.length === 0 && !loading && (
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  No leads found
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  No leads have been assigned to you yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPartner;
