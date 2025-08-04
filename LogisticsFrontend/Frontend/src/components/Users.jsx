import React, { useState, useEffect } from "react";
import styles from "../styles/Users.module.css";
import UsersNavbar from "./UsersNavbar";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const adminEmail = localStorage.getItem("adminEmail") || "admin@example.com";

  useEffect(() => {

    setTimeout(() => {
      setUsers([
        { id: 1, email: "admin@example.com", name: "Admin User" },
        { id: 2, email: "user@example.com", name: "Regular User" },
      ]);
      setLoading(false);
    }, 500); 
  }, []);

  if (loading) return <div>Loading users...</div>;

  return (
  <div className={styles.usersPageWrapper}>
    <UsersNavbar email={adminEmail} title="Admin Dashboard" />
    <div className={styles.usersContainer}>
      <h2>Users</h2>
        <table className={styles.usersTable}>
          <thead>
            <tr>
              <th>Email</th>
              <th>Name</th>

            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.email}</td>
                <td>{user.name}</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;