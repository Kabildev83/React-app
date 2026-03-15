// import axios from "axios";

// // Create an axios instance with a base URL
// const api = axios.create({
//   baseURL: "https://localhost:7115", // common base URL
//   headers: {
//     "Content-Type": "application/json"
//   }
// });

// api.interceptors.request.use(
//   (config) => {
//     // Example: attach token if exists
//      const token = localStorage.getItem("jwtToken");
//      console.log("token",token)
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default api;


import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: "https://localhost:7115",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: attach JWT token if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jwtToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.url?.includes("/login")) {
      config.headers["Cache-Control"] = "no-cache";
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const path = window.location.pathname;

    if (status === 401 && !path.includes("/login")) {
      localStorage.removeItem("jwtToken");
      window.location.href = "/login";
    }

    if (status === 403) {
      window.location.href = "/access-denied";
    }
    // if (error.response && error.response.status === 401) {
    //   // Token invalid or expired: remove and redirect to login
    //   localStorage.removeItem("jwtToken");
    //   window.location.href = "/login";
    // }
    return Promise.reject(error);
  }
);

export default api;
