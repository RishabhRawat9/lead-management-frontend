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

  let id = useParams(); //gives a object.{id:id}

  useEffect(() => {
    //get the leads.
    const token = localStorage.getItem("jwt");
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
      .catch((err) => console.log(err));
  }, []);

  const handleEdit = (row) => {
    setEditingId(row.id);
    setEditData({
      assigned: row.assigned,
      loanAmount: row.loanAmount,
      typeOfLoan: row.typeOfLoan,
      connected: row.connected,
      caseStatus: row.caseStatus,
      disbursedDate: row.disbursedDate,
      disbursedAmount: row.disbursedAmount,
      currentStatus: row.currentStatus,
    });
  };

  const handleSave = () => {
    const token = localStorage.getItem("jwt");
    //all the edited data also has to be saved to the db.
    const updateData = {
      assigned: editData.assigned,
      loanAmount: editData.loanAmount,
      typeOfLoan: editData.typeOfLoan,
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
      ) //changing the update for the edited lead.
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
    // Clear all localStorage data
    localStorage.clear();
    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Lead Details Dashboard */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Lead Details Dashboard
                </h2>
                <p className="text-black">
                  referral link: {`${url}/signup?ref=${tcpCode}`}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                <LogOut size={16} />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600">Loading data...</span>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-800">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Ref No
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Mobile
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      City
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      State
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      PIN
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Assigned
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Loan Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Type of Loan
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Connected
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Case Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Disbursed Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Disbursed Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Current Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data
                    ? data.map((row, index) => (
                        <tr
                          key={row.id}
                          className={`hover:bg-gray-50 group ${
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }`}
                        >
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {row.id}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                            {row.name}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {row.mobile}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-black">
                            {row.city}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-black">
                            {row.state}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-black">
                            {row.pin}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-black">
                            {row.assigned}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-black">
                            {row.loanAmountRequired}
                          </td>

                          {/*  */}
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {editingId === row.id ? (
                              <select
                                value={editData.typeOfLoan || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "typeOfLoan",
                                    e.target.value
                                  )
                                }
                                className="w-full text-black px-2 py-1 border border-gray-300 rounded text-sm"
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
                              row.typeOfLoan || "-"
                            )}
                          </td>

                          <td className="px-4 py-3 whitespace-nowrap text-sm">
                            {editingId === row.id ? (
                              <select
                                value={editData.connected || ""}
                                onChange={(e) =>
                                  handleInputChange("connected", e.target.value)
                                }
                                className="w-full text-black px-2 py-1 border border-gray-300 rounded text-sm"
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

                          <td className="px-4 py-3 whitespace-nowrap text-sm">
                            {editingId === row.id ? (
                              <select
                                value={editData.caseStatus || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "caseStatus",
                                    e.target.value
                                  )
                                }
                                className="w-full text-black  px-2 py-1 border border-gray-300 rounded text-sm"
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

                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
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
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                              />
                            ) : (
                              row.disbursedDate || "-"
                            )}
                          </td>

                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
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
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                                placeholder="Amount"
                              />
                            ) : (
                              row.disbursedAmount || "-"
                            )}
                          </td>

                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {editingId === row.id ? (
                              <select
                                value={editData.currentStatus || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "currentStatus",
                                    e.target.value
                                  )
                                }
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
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

                          {/* Actions column */}
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                            {editingId === row.id ? (
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={handleSave}
                                  className="inline-flex items-center p-1 text-green-600 hover:text-green-800"
                                  title="Save"
                                >
                                  <Save className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={handleCancel}
                                  className="inline-flex items-center p-1 text-red-600 hover:text-red-800"
                                  title="Cancel"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleEdit(row)}
                                className="inline-flex items-center p-1 text-blue-600 hover:text-blue-800 opacity-0 group-hover:opacity-100 transition-opacity"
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

          {data.length === 0 && !loading && (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No data found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                No records available.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPartner;
