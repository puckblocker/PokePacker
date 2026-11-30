import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  // VARIABLES
  const [time, setTime] = useState({});
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // LOGIN INFO BACKEND FRONTEND INTERACTION
  async function handleLoginForm(event) {
    event.preventDefault();

    // PACKAGE INFO
    const userData = {
      userName: userName,
      password: password,
    };

    // SEND USER INFO TO BACKEND
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/loginUser`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        },
      );
      // GRAB TOKEN
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login Failed.");
        return;
      }

      // STORE TOKEN LOCALLY (WILL CHANGE METHOD EVENTUALLY)
      if (response.ok) {
        localStorage.setItem("packer_token", data.token);
        localStorage.setItem("packer_type", data.type); // save account type
        localStorage.setItem("packer_id", data.id);
        localStorage.setItem("packer_status", data.status);

        console.log("Token Saved.");

        const userType = localStorage.getItem("packer_type");

        // SETUP DESTINATIONS
        const routes = {
          buyer: "/buyer/home",
          seller: "/seller/home",
          admin: "/admin/home",
        };

        // SEND TO HOME PAGE
        const dest = routes[userType] || "/";
        navigate(dest);
      } else {
        console.error("Token Failed To Save: ", data.message);
      }
    } catch (error) {
      console.error("Error: ", error);
      setError("Could not reach the server. Please try again.") // Login Test 4 
    }
  }

  return (
    <div className="visitor-page">
      <div className="card-frame">
        <div className="card-inner">
          <button type="button" className="btn-back" onClick={() => navigate("/")}>
            Back to Visitor Page
          </button>
          <h1> Login Page </h1>
          {/* LOGIN INFO */}
          <form className="auth-form" onSubmit={handleLoginForm}>
            <div className="field">
              <label htmlFor="username">Username: </label>
              <input
                id="username"
                type="text"
                value={userName}
                onChange={(event) => setUserName(event.target.value)}
                required
              ></input>
            </div>
            <div className="field">
              <label htmlFor="password">Password: </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              ></input>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
