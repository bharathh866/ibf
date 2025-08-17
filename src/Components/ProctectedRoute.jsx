import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("accessToken");
  const storedRoles = localStorage.getItem("roles");
  const roles = storedRoles ? JSON.parse(storedRoles) : [];

  if (!token) {
    return <Navigate to="/login" />;
  }

  const isAllowed = allowedRoles.some((role) => roles.includes(role));
  if (!isAllowed) {
    return <Navigate to="/unauthorized" />; // Create an Unauthorized page or redirect elsewhere
  }

  return children;
};

export default ProtectedRoute;
