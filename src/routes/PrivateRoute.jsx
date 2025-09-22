import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, roles }) {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />; // redirect if not logged in
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" />;

  return children;
}
