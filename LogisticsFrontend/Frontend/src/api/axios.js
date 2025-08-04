import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/v1",
});

apiClient.interceptors.request.use(
  (config) => {
    // Retrieve the user object from localStorage, which is set by AuthContext
    const userString = localStorage.getItem("user");
    if (userString) {
      const user = JSON.parse(userString);
      if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if the error is a 401/403 and not from the sign-in page
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403) &&
      !error.config.url.includes("/auth/authenticate")
    ) {
      // Clear the entire user object from localStorage, which logs the user out.
      localStorage.removeItem("user");
      // Redirect to the sign-in page with a reason for a better UX
      window.location.href = "/signin?reason=session_expired";
    }
    return Promise.reject(error);
  }
);

export default apiClient;