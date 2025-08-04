import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import tableStyles from "../styles/DashboardTable.module.css";
import apiClient from "../api/axios"; // Import the apiClient
import { useAuth } from "../context/AuthContext";

const ClientAccountPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth(); // Get user from AuthContext

  // Fetch pending clients when the component mounts
  useEffect(() => {
    const fetchPendingClients = async () => {
      try {
        setLoading(true);
        // The apiClient will automatically add the auth token.
        const response = await apiClient.get("/users/clients/pending");
        setClients(response.data);
      } catch (err) {
        // The interceptor will handle 401/403 redirects.
        setError(err.response?.data?.message || "Failed to fetch pending clients.");
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if we have a user token
    if (user) {
      fetchPendingClients();
    }
  }, [user]); // Rerun only when the user changes

  // Handle the approval action
  const handleApprove = async (clientId) => {
    try {
      // The apiClient will automatically add the auth token.
      await apiClient.put(`/users/${clientId}/approve`);

      // On success, remove the approved client from the local state
      // to update the UI instantly without a page refresh.
      setClients((prevClients) =>
        prevClients.filter((client) => client.id !== clientId)
      );
    } catch (err) {
      console.error("Approval error:", err.message);
      setError("Could not approve the client. Please try again.");
    }
  };

  // Helper to render table body based on state
  const renderTableContent = () => {
    if (loading) {
      return <tr><td colSpan="5" style={{ textAlign: "center" }}>Loading...</td></tr>;
    }
    if (error) {
      return <tr><td colSpan="5" style={{ textAlign: "center", color: "red" }}>{error}</td></tr>;
    }
    if (clients.length === 0) {
      return <tr><td colSpan="5" style={{ textAlign: "center" }}>No pending client accounts found.</td></tr>;
    }
    return clients.map((client) => (
      <tr key={client.id}>
        <td>{client.id}</td>
        <td>{`${client.firstname || ""} ${client.lastname || ""}`}</td>
        <td>{client.email}</td>
        <td>{client.status ? client.status.replace(/_/g, " ") : "N/A"}</td>
        <td>
          <button
            className={tableStyles.actionButton} // You can style this button in your CSS module
            onClick={() => handleApprove(client.id)}
          >
            Approve
          </button>
        </td>
      </tr>
    ));
  };

  return (
    <DashboardLayout title="Client Account Activation">
      <div className={tableStyles.tableContainer}>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>Client ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{renderTableContent()}</tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default ClientAccountPage;