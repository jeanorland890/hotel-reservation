import { Outlet } from "react-router-dom";
export default function AuthLayout() {
  return (
    <div className="h-screen overflow-hidden flex items-center justify-center bg-gris-clair">
      <Outlet />
    </div>
  );
}
