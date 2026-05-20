import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <div className="sidebar">

      <h2>Urban Harvest</h2>

      <Link to="/dashboard">
        Dashboard
      </Link>

      <Link to="/products">
        Products
      </Link>

    </div>
  );
}

export default Sidebar;