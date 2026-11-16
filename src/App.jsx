import AdminLayout from "./layouts/AdminLayout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import DisponibilitePage from "./pages/DisponibilitePage";
import Login from "./pages/auth/Login";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/disponibilite" element={<DisponibilitePage />} />
        </Route>
		<Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
