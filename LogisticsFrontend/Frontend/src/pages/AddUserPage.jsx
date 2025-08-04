import React, { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import apiClient from "../api/axios.js";
import tableStyles from "../styles/DashboardTable.module.css";

const AddUserPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/users");
      setUsers(response.data);
    } catch (err) {
      setError("Failed to fetch users. Please try again later.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const renderTableContent = () => {
    if (isLoading) {
      return (
        <tr>
          <td colSpan="11" style={{ textAlign: "center" }}>Loading users...</td>
        </tr>
      );
    }

    if (error) {
      return (
        <tr>
          <td colSpan="11" style={{ textAlign: "center", color: "red" }}>{error}</td>
        </tr>
      );
    }

    if (users.length === 0) {
      return (
        <tr>
          <td colSpan="11" style={{ textAlign: "center" }}>No users found.</td>
        </tr>
      );
    }

    return users.map((user) => (
      <tr key={user.id}>
        <td>{user.id}</td>
        <td>{`${user.firstname} ${user.lastname}`}</td>
        <td>{user.email}</td>
        <td>{user.role}</td>
        <td>{user.contactNumber || "N/A"}</td>
        <td>{user.employeeId || "N/A"}</td>
        <td>{user.licenseNumber || "N/A"}</td>
        <td>{user.licenseExpiry ? new Date(user.licenseExpiry).toLocaleDateString() : "N/A"}</td>
        <td>{user.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"}</td>
        <td>{user.updatedAt ? new Date(user.updatedAt).toLocaleString() : "N/A"}</td>
        <td className={tableStyles.actionCell}>
          <button className={`${tableStyles.actionButton} ${tableStyles.updateButton}`}>Update</button>
          <button className={`${tableStyles.actionButton} ${tableStyles.deleteButton}`}>Delete</button>
        </td>
      </tr>
    ));
  };

  return (
    <DashboardLayout title="Manage Users">
      <div className={tableStyles.tableContainer}>
        <h3>All System Users</h3>
        <p>This table displays all registered users, including admins, staff, and clients.</p>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Employee ID</th>
              <th>License No.</th>
              <th>License Expiry</th>
              <th>Created At</th>
              <th>Updated At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>{renderTableContent()}</tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AddUserPage;