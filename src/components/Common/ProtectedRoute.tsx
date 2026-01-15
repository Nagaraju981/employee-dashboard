import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/storage";

type Props = {
    children: React.ReactElement;
};

export default function ProtectedRoute({ children }: Props) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}
