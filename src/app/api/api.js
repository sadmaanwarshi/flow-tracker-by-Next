import axios from "axios";
import toast from "react-hot-toast";


const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    // If the request succeeds, just pass it through normally
    return response;
  },
  (error) => {
    // Check if the error is exactly a 401 Unauthorized
    if (error.response && error.response.status === 401) {
      
      // Prevent showing the "Session Expired" toast if they are already on the login page
      // (e.g., if they just typed the wrong password)
      if (window.location.pathname !== "/login" && window.location.pathname !== "/") {
        
        // 1. Show the nice toast alert
        toast.error("Session expired. Please log in again.", {
          duration: 4000,
        });

        // 2. Clear the dead token from storage
        localStorage.removeItem("token");

        // 3. Force redirect to the login page. 
        // We use window.location.href here because this file lives outside 
        // of React's component tree, so the Next.js useRouter hook won't work.
        window.location.href = "/login";
      }
    }

    // Reject the promise so the specific component (like Dashboard) stops loading
    return Promise.reject(error);
  }
);

export default api;
