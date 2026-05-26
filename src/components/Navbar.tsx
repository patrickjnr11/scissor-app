import { Link } from "react-router-dom";

import { useAuth } from "../utils/auth";

function Navbar() {
  const { isAuthenticated, logout } =
    useAuth();

  return (
    <nav
      style={{
        padding: "20px",
        borderBottom: "1px solid #ccc",
        display: "flex",
        gap: "20px",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      <Link to="/">Home</Link>

      <Link to="/dashboard">
        Dashboard
      </Link>

      <Link to="/analytics">
        Analytics
      </Link>

      {!isAuthenticated ? (
        <Link to="/login">Login</Link>
      ) : (
        <button
          onClick={logout}
          style={{
            padding: "8px",
          }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;