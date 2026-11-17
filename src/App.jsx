import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./pages/DashboardPage";
import DisponibilitePage from "./pages/DisponibilitePage";
import ClientPage from "./pages/ClientPage";
import ChambrePage from "./pages/ChambrePage";
import ParametrePage from "./pages/ParametrePage";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/disponibilite" element={<DisponibilitePage />} />
          <Route path="/clients" element={<ClientPage />} />
          <Route path="/chambres" element={<ChambrePage />} />
          <Route path="/parametres" element={<ParametrePage />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
