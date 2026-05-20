import { useNavigate } from "react-router-dom";

function Header() {
const navigate = useNavigate();

function handleLogout() {
    navigate("/");
  }
 return (
    <div className="header">
        <h1>Dashboard</h1>

      <div
        className="profile-card"
        onClick={handleLogout}
      >
        <p>Welcome User 👋</p>

        <span>Logout</span>
      </div>

    </div>
  );
}

export default Header;