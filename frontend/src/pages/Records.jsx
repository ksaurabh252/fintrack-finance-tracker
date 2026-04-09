// Financial records page with CRUD operations
// View, Add, Edit, Delete records with filters

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import Loading from "../components/Loading";
import Modal from "../components/Modal";
import RecordForm from "../components/RecordForm";
import RecordFilters from "../components/RecordFilters";
import api from "../services/api";

const Records = () => {
  // Get current user
  const { user } = useAuth();

  // State management
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({});

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Fetch records when component mounts or filters change
  useEffect(() => {
    fetchRecords();
  }, [filters]);

  // Fetch records from API
  const fetchRecords = async () => {
    setLoading(true);
    setError("");

    try {
      // Build query params from filters
      const params = new URLSearchParams();

      if (filters.type) params.append("type", filters.type);
      if (filters.category) params.append("category", filters.category);
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);

      const queryString = params.toString();
      const url = `/records${queryString ? `?${queryString}` : ""}`;

      const response = await api.get(url);

      if (response.data.success) {
        setRecords(response.data.data.records || []);
      }
    } catch (err) {
      console.error("Fetch records error:", err);
      setError(err.response?.data?.message || "Failed to load records");
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle add record
  const handleAddRecord = async (formData) => {
    setFormLoading(true);

    try {
      const response = await api.post("/records", formData);

      if (response.data.success) {
        // Close modal and refresh records
        setShowAddModal(false);
        fetchRecords();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add record");
    } finally {
      setFormLoading(false);
    }
  };

  // Handle edit record
  const handleEditRecord = async (formData) => {
    setFormLoading(true);

    try {
      const response = await api.patch(
        `/records/${selectedRecord._id}`,
        formData,
      );

      if (response.data.success) {
        // Close modal and refresh records
        setShowEditModal(false);
        setSelectedRecord(null);
        fetchRecords();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update record");
    } finally {
      setFormLoading(false);
    }
  };

  // Handle delete record
  const handleDeleteRecord = async () => {
    setFormLoading(true);

    try {
      const response = await api.delete(`/records/${selectedRecord._id}`);

      if (response.data.success) {
        // Close modal and refresh records
        setShowDeleteModal(false);
        setSelectedRecord(null);
        fetchRecords();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete record");
    } finally {
      setFormLoading(false);
    }
  };

  // Open edit modal
  const openEditModal = (record) => {
    setSelectedRecord(record);
    setShowEditModal(true);
  };

  // Open delete modal
  const openDeleteModal = (record) => {
    setSelectedRecord(record);
    setShowDeleteModal(true);
  };

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <Layout>
      {/* Page header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Financial Records
          </h1>
          <p className="text-gray-600 mt-1">
            {records.length} record{records.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Add button - only visible to admin */}
        {user?.role === "admin" && (
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700cursor-pointer"
          >
            + Add Record
          </button>
        )}
      </div>

      {/* Filters */}
      <RecordFilters onFilterChange={handleFilterChange} />

      {/* Error message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <Loading />
      ) : (
        // Records table
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {records.length === 0 ? (
            // Empty state
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No records found</p>
              <p className="text-gray-400 text-sm mt-2">
                {user?.role === "admin"
                  ? "Click 'Add Record' to create your first entry"
                  : "No records to display"}
              </p>
            </div>
          ) : (
            // Records table
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Notes
                    </th>
                    {user?.role === "admin" && (
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {records.map((record) => (
                    <tr key={record._id} className="hover:bg-gray-50">
                      {/* Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {formatDate(record.date)}
                      </td>

                      {/* Type badge */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${record.type === "income"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                            }`}
                        >
                          {record.type}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 capitalize">
                        {record.category}
                      </td>

                      {/* Amount */}
                      <td
                        className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${record.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                          }`}
                      >
                        {record.type === "income" ? "+" : "-"}
                        {formatCurrency(record.amount)}
                      </td>

                      {/* Notes */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {record.notes || "-"}
                      </td>

                      {/* Actions - only for admin */}
                      {user?.role === "admin" && (
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => openEditModal(record)}
                            className="text-blue-600 hover:text-blue-900 mr-3 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => openDeleteModal(record)}
                            className="text-red-600 hover:text-red-900 cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Add Record Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Record"
      >
        <RecordForm
          onSubmit={handleAddRecord}
          onCancel={() => setShowAddModal(false)}
          loading={formLoading}
        />
      </Modal>

      {/* Edit Record Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedRecord(null);
        }}
        title="Edit Record"
      >
        <RecordForm
          record={selectedRecord}
          onSubmit={handleEditRecord}
          onCancel={() => {
            setShowEditModal(false);
            setSelectedRecord(null);
          }}
          loading={formLoading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedRecord(null);
        }}
        title="Delete Record"
      >
        <div>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete this record? This action cannot be
            undone.
          </p>

          {selectedRecord && (
            <div className="bg-gray-50 rounded-md p-4 mb-6">
              <p className="text-sm text-gray-600">
                <strong>Amount:</strong> {formatCurrency(selectedRecord.amount)}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Type:</strong> {selectedRecord.type}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Category:</strong> {selectedRecord.category}
              </p>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <button
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedRecord(null);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              disabled={formLoading}
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteRecord}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400"
              disabled={formLoading}
            >
              {formLoading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
};

export default Records;
