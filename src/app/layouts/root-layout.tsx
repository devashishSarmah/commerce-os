import { Outlet } from "react-router";

export function RootLayout() {
  return (
    <div>
      <header>Topbar</header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}