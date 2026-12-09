import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./pages/DashboardPage";
import ClientPage from "./pages/ClientPage";
import ChambrePage from "./pages/ChambrePage";
import ParametrePage from "./pages/ParametrePage";
import ReservationPage from "./pages/ReservationPage";
import PaiementPage from "./pages/PaiementPage";
import PlanningPage from "./pages/PlanningPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/clients" element={<ClientPage />} />
          <Route path="/chambres" element={<ChambrePage />} />
          <Route path="/parametres" element={<ParametrePage />} />
          <Route path="/reservations" element={<ReservationPage />} />
          <Route path="/paiements" element={<PaiementPage />} />
          <Route path="/plannings" element={<PlanningPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
