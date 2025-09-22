import { NavLink } from "react-router-dom";
import { FaUser, FaChartBar, FaCogs, FaShoppingCart } from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      {/* <h2 className="logo">IDIMS</h2> */}
      <nav>
        <NavLink to="/dashboard"><FaChartBar /> Dashboard</NavLink>
        <NavLink to="/activity-login">🕒 Activity Login</NavLink>
        <NavLink to="/project-navigator">🧭 Project Navigator</NavLink>
        <NavLink to="/human-resource">👥 Human Resource</NavLink>
        <NavLink to="/sales">💼 Sales</NavLink>
        <NavLink to="/purchase"><FaShoppingCart /> Purchase</NavLink>
        <NavLink to="/productivity">📈 Productivity</NavLink>
        <NavLink to="/accounts">💳 Accounts</NavLink>
        <NavLink to="/wms">📦 WMS</NavLink>
        <NavLink to="/smart-view">👁 Smart View</NavLink>
        <NavLink to="/record-management">📑 Record Management</NavLink>
        <NavLink to="/master"><FaCogs /> Master</NavLink>
      </nav>
    </div>
  );
}
