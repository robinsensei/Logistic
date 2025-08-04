import React from "react";
import noran from "../assets/team/noran.png";
import jansen from "../assets/team/jansen.jpg";
import jose from "../assets/team/jose.jpg";
import jay from "../assets/team/jay.jpg";
import robin from "../assets/team/RobinPic.jpg";

const team = [
  {
    name: "Noran, Leonardo jr. Noserale",
    position: "Project Manager",
    img: noran,
  },
  {
    name: "Dela Pena, Rollie Jansen Rojas",
    position: "Frontend Developer",
    img: jansen,
  },
  {
    name: "Ladrera, Jose Mariano Luna",
    position: "Backend Developer",
    img: jose,
  },
  {
    name: "Sediaco, Ryan Jay Falcutila",
    position: "Mobile Developer",
    img: jay,
  },
  {
    name: "Domingo, Robinson Carag",
    position: "QA Engineer / Automation Tester",
    img: robin,
  },
];

const ContactSection = () => (
  <div id="contact" style={{ minHeight: "100vh", padding: "4rem" }}>
    <h2>Contact</h2>
    <h3 style={{ marginTop: "2rem" }}>Our Team</h3>
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "2rem",
        marginTop: "2rem",
        justifyContent: "center",
      }}
    >
      {team.map((member) => (
        <div
          key={member.name}
          style={{
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            padding: "1.5rem",
            textAlign: "center",
            width: "220px",
            flex: "0 0 auto",
          }}
        >
          <img
            src={member.img}
            alt={member.name}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "50%",
              marginBottom: "1rem",
              border: "2px solid #eee",
            }}
          />
          <div style={{ fontWeight: 600 }}>{member.name}</div>
          <div style={{ color: "#666", fontSize: "0.95rem" }}>{member.position}</div>
        </div>
      ))}
    </div>
  </div>
);

export default ContactSection;