import { Outlet } from "react-router";

export function DashboardLayout() {
  return (
    <div className="flex">
      <aside>Sidebar</aside>

      <div className="flex-1">
        <header>Dashboard Header</header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}