import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const { token } = useContext(AuthContext);

  if (token) {
    return <Navigate to="/" />;
  }

  return children;
}