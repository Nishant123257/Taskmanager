import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h1>Task Dashboard</h1>
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}
