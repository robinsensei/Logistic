import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import SignInForm from "../components/SignInForm";
import styles from "../styles/SignUpForm.module.css";
import busPic from "../assets/BusPicture.jpeg";
import { useState } from "react";

const SignInPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        "http://localhost:8080/api/v1/auth/authenticate",
        credentials
      );

      const { token, roles, firstname } = response.data;


      const userRole = roles && roles.length > 0 ? roles[0] : null;

      const userData = {
        token,
        role: userRole, 
        roles, 
        firstname,
        email: credentials.email,
      };

   
      login(userData);

     
      const from = location.state?.from?.pathname;
      if (from) {
        navigate(from, { replace: true });
      } else {
 
        navigate(userRole === "ADMIN" ? "/dashboard" : "/", { replace: true });
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else if (err.response) {
        setError("Sign-in failed. Please check your credentials.");
      } else {
        setError("Sign-in failed. Could not connect to the server.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={styles.pageBackground} style={{ backgroundImage: `url(${busPic})` }} aria-hidden="true" />
      <div className={styles.pageWrapper}>
        <Navbar />
        <div className={styles.centeredContent}>
          <SignInForm onSubmit={handleSignIn} error={error} isLoading={isLoading} />
        </div>
      </div>
    </>
  );
};

export default SignInPage;