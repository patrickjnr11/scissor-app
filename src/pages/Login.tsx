import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import { useAuth } from "../utils/auth";

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const handleLogin = () => {
    login();

    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1>Login</h1>

      <p>
        Simulated authentication page.
      </p>

      <button
        onClick={handleLogin}
        style={{
          padding: "10px",
          marginTop: "20px",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;