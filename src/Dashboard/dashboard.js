import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const username = localStorage.getItem("rememberedUsername") || "User";

  const [currentTime, setCurrentTime] = useState(new Date());
  const [sessionSeconds, setSessionSeconds] = useState(0);

  // Live clock
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  // Session timer
  useEffect(() => {
    const sessionInterval = setInterval(() => {
      setSessionSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(sessionInterval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    navigate("/");
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        
        {/* Sidebar */}
        {/* <div className="col-2 bg-dark text-white p-3">
          <h5 className="mb-4">Menu</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">Dashboard</li>
            <li className="nav-item mb-2" onClick={() => {
              navigate("/employee")
            }}>Profile</li>
            <li className="nav-item mb-2">Settings</li>
            <li
              className="nav-item mt-4 text-danger"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </li>
          </ul>
        </div> */}

        {/* Main Content */}
        <div className="col-10 bg-light">
          
          {/* Header */}
          {/* <div className="d-flex justify-content-between align-items-center bg-white p-3 shadow-sm mt-2">
            <h4>Dashboard</h4>
            <div>
              <strong>{username}</strong> 👤
            </div>
          </div> */}

          {/* Cards */}
          <div className="row mt-4 px-3 g-4">
            
            {/* Card 1: Clock */}
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Current Time</h5>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
                    alt="clock"
                    width="60"
                    className="mb-2"
                  />
                  <h4>{currentTime.toLocaleTimeString()}</h4>
                </div>
              </div>
            </div>

            {/* Card 2: Session Timer */}
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Session Time</h5>
                  <h3>{sessionSeconds} sec</h3>
                </div>
              </div>
            </div>

            {/* Card 3: Extra Info */}
            <div className="col-md-4">
              <div className="card text-center shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Welcome</h5>
                  <p>You are successfully logged in 🎉</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
