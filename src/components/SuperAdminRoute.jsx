import React from "react";
import { Navigate } from "react-router-dom";
import auth from "../auth";

const SuperAdminRoute = ({ children }) => {
  const role = auth.getRole();
  return role === "superadmin" ? children : <Navigate to="/login" />;
};

export default SuperAdminRoute;