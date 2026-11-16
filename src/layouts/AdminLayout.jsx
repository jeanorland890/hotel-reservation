import { useState } from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Avatar from "../components/Avatar";
import Text from "../components/Text";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  BedDouble,
  CalendarRange,
  BookmarkCheck,
  CreditCard,
  Settings,
  Bell,
  Hotel,
} from "lucide-react";

export default function AdminLayout() {
  const [a, setA] = useState("dash");
  const navigate = useNavigate();
  const items = [
    {
      id: "dashboard",
      label: "Dashboard",
      path: "/",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      id: "disponibilite",
      label: "Disponibilité",
      path: "/disponibilite",
      icon: <CalendarCheck className="w-5 h-5" />,
    },
    {
      id: "clients",
      label: "Clients",
      path: "/clients",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "chambres",
      label: "Chambres",
      path: "/chambres",
      icon: <BedDouble className="w-5 h-5" />,
    },
    {
      id: "planning",
      label: "Planning",
      path: "/planning",
      icon: <CalendarRange className="w-5 h-5" />,
    },
    {
      id: "reservation",
      label: "Réservation",
      path: "/reservation",
      icon: <BookmarkCheck className="w-5 h-5" />,
    },
    {
      id: "paiement",
      label: "Paiement",
      path: "/paiement",
      icon: <CreditCard className="w-5 h-5" />,
    },
    {
      id: "parametres",
      label: "Paramètres",
      path: "/parametres",
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  const handleLogout = () => {
    navigate("/auth/login");
  };

  return (
    <div className="h-screen overflow-hidden flex bg-gris-clair">
      {/* Barre latérale */}
      <Sidebar
        className="bg-blanc border-r border-gris-clair shrink-0 h-full"
        title={
          <>
            <Text variant="h2" className="flex items-center gap-1">
              <Hotel className="text-bleu" /> Majordom
            </Text>
            <Text className="text-[11px] text-gris">
              Gestion Hôtel et réservation
            </Text>
          </>
        }
        items={items}
        active={a}
        onSelect={setA}
        onLogout={handleLogout}
      />

      {/* Conteneur principal (Navbar + Pages) */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Navbar
          className="p-2 shrink-0 sticky top-0 z-10"
          right={
            <div className="flex items-center gap-4">
              {/* Bouton de notification */}
              <button
                type="button"
                className="p-2 rounded-lg text-marron bg-gris-clair hover:bg-blanc transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rouge rounded-full"></span>
              </button>

              {/* Séparateur vertical */}
              <div className="h-6 w-px bg-gris-clair" />

              {/* Section Profil */}
              <Link
                className="flex items-center gap-3 cursor-pointer"
                to="/parametres"
              >
                <Avatar size="sm" src="/avatar1.jpg" />

                <div className="flex flex-col text-left">
                  <Text
                    variant="body"
                    className="font-semibold text-sm text-gris-fonce"
                  >
                    Jean ZINSOU
                  </Text>
                  <Text className="text-[11px] text-gris">Admin</Text>
                </div>
              </Link>
            </div>
          }
        />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
