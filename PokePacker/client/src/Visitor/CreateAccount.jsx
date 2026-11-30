import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  // VARIABLES
  const [time, setTime] = useState({});
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // SEND USER INFO TO BACKEND
  async function handleUserForm(event) {
    // PREVENT PAGE REFRESH
    event.preventDefault();

    // PACKAGE INFO
    const userData = {
      userName: userName,
      email: email,
      password: password,
    };

    // SEND USER INFO TO BACKEND
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/createUser`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        }
      );

      if (!response.ok) {
        throw new Error("Could not create account. Please try again.");
      }

      setMessage(
        "Account created successfully! You must now await admin approval before you can log in."
      );

      setUserName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.error("Error: ", error);
      setError(error.message);
    }
  }

  return (
    <div className="visitor-page">
      <div className="card-frame">
        <div className="card-inner">
          <button type="button" className="btn-back" onClick={() => navigate("/")}>
            Back to Visitor Page
          </button>
          <h1> Create an Account! </h1>
          {/* CREATE ACCOUNT INFO */}
          {message && <p className="form-success" role="status">{message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <form className="auth-form" onSubmit={handleUserForm}>
            <div className="field">
              <label htmlFor="username">Username: </label>
              <input
                id="username"
                type="text"
                value={userName}
                onChange={(event) => setUserName(event.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email: </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password: </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary">Create Account</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;
