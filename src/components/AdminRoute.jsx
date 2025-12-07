// AdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import auth from "../auth";

const AdminRoute = ({ children }) => {
  const role = auth.getRole();
  return role === "admin" || role === "superadmin" ? children : <Navigate to="/login" />;
};

export default AdminRoute;