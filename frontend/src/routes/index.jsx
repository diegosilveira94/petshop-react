import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import PrivateRoute from "./PrivateRoute";
import OwnersPage from "../pages/Owners";
import PetsPage from "../pages/Pets";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/owners" element={<OwnersPage />} />
      <Route path="/pets" element={<PetsPage />} />
    </Routes>
  );
}

export default AppRoutes;
