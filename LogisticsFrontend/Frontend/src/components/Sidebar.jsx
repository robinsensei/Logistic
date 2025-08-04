import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import styles from "../styles/Sidebar.module.css";
import weblogo from "../assets/weblogo.png";
import profileIcon from "../assets/profile-icon.png";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  const firstname = user?.firstname || "User";
  const email = user?.email || "user@example.com";
  const role = user?.role || "User";

  const formattedRole = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

  return (
    <aside className={styles.sidebar}>
      <Link to="/dashboard" className={styles.logoRow}>
        <img src={weblogo} alt="Web Logo" className={styles.logoImg} />
        <span className={styles.adminLabel}>{formattedRole}</span>
      </Link>
      <nav className={styles.nav}>
        <ul className={styles.menuSection}>
          <li className={styles.menuHeader}>Menu</li>
          <ul className={styles.menuList}>
            <li>
              <NavLink to="/dashboard/add-routes" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Add Routes
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/client-account-activation" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Client Account Activation
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/add-users" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Add Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/add-schedule" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Add Schedule
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/plan-a-routes" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Plan A Routes
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/stop" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Stop
              </NavLink>
            </li>
          </ul>
          <li className={styles.menuHeader}>Resources</li>
          <ul className={styles.menuList}>
            <li>
              <NavLink to="/dashboard/add-bus" className={({ isActive }) => (isActive ? styles.activeLink : undefined)}>
                Add Bus
              </NavLink>
            </li>
          </ul>
        </ul>
      </nav>
      <div className={styles.footer}>
        <div className={styles.userProfile}>
          <img src={profileIcon} alt="Profile" className={styles.profileIcon} />
          <div className={styles.userInfo}>
            <span className={styles.userName}>{firstname}</span>
            <span className={styles.userEmail}>{email}</span>
          </div>
        </div>
        <button onClick={handleLogout} className={styles.logoutButton}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;