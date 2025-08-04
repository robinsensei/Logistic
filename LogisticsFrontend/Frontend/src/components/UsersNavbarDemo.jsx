import React from "react";
import UsersNavbar from "../components/UsersNavbar";

const UsersNavbarDemo = () => {

  const demoEmail = "admin@example.com";

  return (
    <div>
      <UsersNavbar email={demoEmail} />
      <div style={{ padding: "2rem" }}>
        <h2>Welcome to the Admin Dashboard (Design Demo)</h2>
        <p>This is a placeholder page to preview the UsersNavbar component.</p>
      </div>
    </div>
  );
};

export default UsersNavbarDemo;