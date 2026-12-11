import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Avatar from "../components/Avatar";
import Text from "../components/Text";
import {
  LayoutDashboard,
  Users,
  BedDouble,
  CalendarRange,
  BookmarkCheck,
  CreditCard,
} from "lucide-react";

const items = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: <LayoutDashboard className="w-5 h-5" />,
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
    path: "/plannings",
    icon: <CalendarRange className="w-5 h-5" />,
  },
  {
    id: "reservation",
    label: "Réservation",
    path: "/reservations",
    icon: <BookmarkCheck className="w-5 h-5" />,
  },
  {
    id: "paiement",
    label: "Paiement",
    path: "/paiements",
    icon: <CreditCard className="w-5 h-5" />,
  },
];

export default function AdminLayout() {
  const { pathname } = useLocation();
  const activeItem =
    items.find((it) => it.path === pathname)?.id ?? "dashboard";

  return (
    <div className="h-screen overflow-hidden flex bg-gris-clair">
      {/* Barre latérale */}
      <Sidebar
        className="bg-blanc border-r border-gris/30 shrink-0 h-full"
        title={
          <>
            <Text variant="h3" className="flex items-center gap-1">
              <Avatar size="md" src="/logo.png" /> Reserv-Hotel
            </Text>
            <Text className="text-[11px] text-gris">
              Gestion Hôtel et réservation
            </Text>
          </>
        }
        items={items}
        active={activeItem}
      />

      {/* Conteneur principal (Navbar + Pages) */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Navbar
          className="p-2 shrink-0 sticky border-b border-gris/30 top-0 z-10"
          right={
            <div className="flex items-center gap-4">
              {/* Section Profil */}
              <div className="flex items-center gap-3">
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
              </div>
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
