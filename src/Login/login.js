import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import loginService from "../Services/LoginService/loginService";
import CForm from "../components/cform";

function Login() {
  const navigate = useNavigate();

  // UI model
  const loginFormModel = {
    title: "Login",
    submitText: "Login",
    fields: [
      {
        name: "username",
        label: "Username",
        type: "text",
        required: true,
      },
      {
        name: "password",
        label: "Password",
        type: "password",
        required: true,
      },
      // {
      //   name: "rememberMe",
      //   label: "Remember Me",
      //   type: "checkbox",
      // },
    ],
  };

  // ✅ Empty dynamic state
  const [entities, setEntities] = useState({});
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ onChange logic (page owns it)
  const handleChange = (modelName, field, value) => {
    setEntities((prev) => ({
      ...prev,
      [modelName]: {
        ...(prev[modelName] || {}),
        [field]: value,
      },
    }));
  };

  // ✅ Remember-me autofill
  // useEffect(() => {
  //   const rememberedUsername = localStorage.getItem("rememberedUsername");
  //   if (rememberedUsername) {
  //     setEntities((prev) => ({
  //       ...prev,
  //       login: {
  //         ...(prev.login || {}),
  //         username: rememberedUsername,
  //         rememberMe: true,
  //       },
  //     }));
  //   }
  // }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    const { username, password } = entities.login || {};

    try {
      const apiResponse = await loginService.getInstance().login(
        username,
        password
      );

      if (apiResponse.isValidResponse()) {
        localStorage.setItem("jwtToken", apiResponse.data.token);

        setMessage("Login successful!");
        navigate("/dashboard");
      } else {
        setMessage("Invalid username or password");
      }
    } catch (error) {
      console.log(error)
      setMessage("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">
          {loginFormModel.title}
        </h3>

        <CForm
          model={loginFormModel}
          modelName="login"          // 👈 critical
         values={entities.login || { username: "", password: "" }}
          onChange={handleChange}
          onSubmit={handleLogin}
          loading={loading}
          message={message}
        />

        <p className="text-center mt-3">
          New User?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>

    </div>
  );
}

export default Login;
