import React, { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import AddBusForm from "../components/AddBusForm";
import apiClient from "../api/axios";
import tableStyles from "../styles/DashboardTable.module.css";

const AddBusPage = () => {
  const [buses, setBuses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [editingBus, setEditingBus] = useState(null); 


  const fetchBuses = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get("/buses");
      setBuses(response.data);
    } catch (error) {
      setServerError("Failed to fetch buses.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBuses();
  }, [fetchBuses]);

  // CREATE and UPDATE handler
  const handleFormSubmit = async (busData) => {
    setIsLoading(true);
    setServerError(null);
    const isEditing = !!busData.id;

    try {
      if (isEditing) {
        // UPDATE
        await apiClient.put(`/buses/${busData.id}`, busData);
      } else {
        // CREATE
        await apiClient.post("/buses", busData);
      }
      // Refresh the list and clear the form
      fetchBuses();
      setEditingBus(null);
    } catch (error) {
      setServerError(error.response?.data?.message || "An error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  // DELETE handler
  const handleDelete = async (busId) => {
    if (window.confirm("Are you sure you want to delete this bus?")) {
      try {
        await apiClient.delete(`/buses/${busId}`);
        // Refresh list after delete
        fetchBuses();
      } catch (error) {
        setServerError("Failed to delete bus.");
      }
    }
  };

  return (
    <DashboardLayout title="Manage Buses">
    
      <AddBusForm
        onSubmit={handleFormSubmit}
        isLoading={isLoading}
        serverError={serverError}
        initialData={editingBus} 
        key={editingBus ? editingBus.id : "new"} 
      />

      <div className={tableStyles.tableContainer}>
        <h3>Existing Buses</h3>
        <table className={tableStyles.dashboardTable}>
          <thead>
            <tr>
              <th>Plate Number</th>
              <th>Model</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map((bus) => (
              <tr key={bus.id}>
                <td>{bus.plateNumber}</td>
                <td>{bus.model}</td>
                <td>{bus.capacity}</td>
                <td>{bus.status}</td>
                <td className={tableStyles.actionCell}>
                  <button onClick={() => setEditingBus(bus)} className={`${tableStyles.actionButton} ${tableStyles.updateButton}`}>Edit</button>
                  <button onClick={() => handleDelete(bus.id)} className={`${tableStyles.actionButton} ${tableStyles.deleteButton}`}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AddBusPage;