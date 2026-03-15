import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();
  const username = localStorage.getItem("rememberedUsername") || "User";

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/");
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">

        {/* Sidebar */}
        <div className="col-2 bg-dark text-white p-3">
          <h5 className="mb-4">Menu</h5>
          <ul className="nav flex-column">

            <li
              className="nav-item mb-2"
              style={{cursor:"pointer"}}
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </li>

            <li
              className="nav-item mb-2"
              style={{cursor:"pointer"}}
              onClick={() => navigate("/employee")}
            >
              Profile
            </li>

            <li
              className="nav-item mb-2"
              style={{cursor:"pointer"}}
              onClick={() => navigate("/settings")}
            >
              Settings
            </li>
             <li
              className="nav-item mb-2"
              style={{cursor:"pointer"}}
              onClick={() => navigate("/image")}
            >
              Image Upload
            </li>
             <li
              className="nav-item mb-2"
              style={{cursor:"pointer"}}
              onClick={() => navigate("/chat")}
            >
              Chat
            </li>

            <li
              className="nav-item mt-4 text-danger"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </li>

          </ul>
        </div>

        {/* Main Content */}
        <div className="col-10 bg-light">

          {/* Header */}
          <div className="d-flex justify-content-between align-items-center bg-white p-3 shadow-sm mt-2">
            <h4>Dashboard</h4>
            <div>
              <strong>{username}</strong> 👤
            </div>
          </div>

          {/* Page Content */}
          <div className="p-4">
            <Outlet />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Layout;