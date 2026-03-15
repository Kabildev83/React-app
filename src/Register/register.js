import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginService from "../Services/LoginService/loginService";
import CForm from "../components/cform";

function Register() {
  const navigate = useNavigate();

  // ✅ Form model (UI definition only)
  const registerFormModel = {
    title: "Register",
    submitText: "Register",
    fields: [
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        placeholder: "example@email.com",
      },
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
    ],
  };

  // ✅ EMPTY state – dynamic population
  const [entities, setEntities] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ✅ onChange logic lives HERE (not in CForm)
  const handleChange = (modelName, field, value) => {
    setEntities((prev) => ({
      ...prev,
      [modelName]: {
        ...(prev[modelName] || {}),
        [field]: value,
      },
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    const { email, username, password } =
      entities.register || {};

    if (!emailRegex.test(email || "")) {
      setMessage("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      const response = await loginService.getInstance().register(
        username,
        password,
        email
      );

      if (response.isValidResponse()) {
        setMessage("Registration successful! Redirecting...");
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">
          {registerFormModel.title}
        </h3>

        <CForm
          model={registerFormModel}
          modelName="register"           
          values={entities.register}    
          onChange={handleChange}        
          onSubmit={handleRegister}
          loading={loading}
          message={message}
        />
      </div>
    </div>
  );
}

export default Register;
