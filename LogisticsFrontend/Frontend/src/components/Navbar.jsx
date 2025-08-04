import React, { useState, useEffect } from "react";
import gsap from "gsap";
import PropTypes from "prop-types";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import Weblogo from "../assets/weblogo.png";
import styles from "../styles/Navbar.module.css";

gsap.registerPlugin(ScrollToPlugin);

const Navbar = ({ sectionAnchors = [], activeSection, useGsapScroll = false }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("authToken")
  );
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthChange = () => {
      setIsAuthenticated(!!localStorage.getItem("authToken"));
    };

    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  const handleSignInClick = () => {
    navigate("/signin");
  };

  const handleSignOutClick = () => {
    localStorage.removeItem("authToken");
    window.dispatchEvent(new Event("auth-change"));
    navigate("/");
  };

  const handleLogoClick = () => {
    if (useGsapScroll) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: "#hero", offsetY: 70 }
      });
      window.location.hash = "hero";
    } else {
      navigate("/");
    }
  };

  const handleNavClick = (anchor) => {
        if (useGsapScroll) {
          gsap.to(window, {
            duration: 1,
            scrollTo: { y: `#${anchor}`, offsetY: 70 }
          });
        }

        window.location.hash = anchor;
    };
  

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <button onClick={handleLogoClick} className={styles.logoButton} aria-label="Go to Home">
          <img src={Weblogo} alt="Website Logo" className={styles.logoImage} />
        </button>
      </div>
      <ul className={styles.navLinks}>
        {sectionAnchors.map((link) => (
          <li key={link.id}>
            <button
              className={`${styles.navButton} ${
                activeSection === link.id ? styles.active : ""
              }`}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.signIn}>
        {isAuthenticated ? (
          <Button className={styles.signOutButton} onClick={handleSignOutClick}>
            Sign Out
          </Button>
        ) : (
          <Button className={styles.signInButton} onClick={handleSignInClick}>
            Sign In
          </Button>
        )}
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  sectionAnchors: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  activeSection: PropTypes.string,
  useGsapScroll: PropTypes.bool,
};

Navbar.defaultProps = {
  sectionAnchors: [],
};

export default Navbar;