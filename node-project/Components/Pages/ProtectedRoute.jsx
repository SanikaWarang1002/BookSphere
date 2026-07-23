import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../Global/Navbar";

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/auth" />;
  }

  return (
    <>
      <Navbar />
      {children}
      <Outlet/>
    </>
  );
}

export default ProtectedRoute;