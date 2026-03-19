import type { RouteObject } from "react-router";

import { Home as DashboardHome } from "./pages/home/home";

export const routes: RouteObject[] = [
    {
        index: true,
        element: <DashboardHome />
    }
]