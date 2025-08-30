import "../aims/dashboard.css";
import { Link } from "react-router-dom";

export default function AIMSNav() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/5/5f/Bulacan_State_University.png"
          alt="BSU Logo"
        />
        <div className="logo-text">
          <h2>Bulacan State University</h2>
          <p>University Health Services</p>
        </div>
      </div>

      <nav className="nav">
        <button className="fas fa-dashboard">
          <Link to="/aims">
            <i className="fas fa-th-large"></i> Dashboard
          </Link>
        </button>
          <Link to="/aims/user-management">
            <i className="fas fa-users"></i> User Management
          </Link>
        <button>
          <i className="fas fa-boxes"></i> Inventory Management
        </button>
        <button>
          <i className="fas fa-warehouse"></i> Stock Room Management
        </button>
      </nav>
    </aside>
  );
}
