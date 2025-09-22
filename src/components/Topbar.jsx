import { FaBell, FaUserCircle } from "react-icons/fa";
import "./Topbar.css";

export default function Topbar() {
  return (
    <header className="topbar">
      <h4>Welcome to IDIMS Pro</h4>
      <div className="topbar-actions">
        <FaBell size={18} className="icon" />
        <FaUserCircle size={22} className="icon" />
      </div>
    </header>
  );
}
