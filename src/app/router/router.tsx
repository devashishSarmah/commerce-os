import { createBrowserRouter } from 'react-router';
import { RootLayout } from '../layouts/root-layout';
import { DashboardLayout } from '../layouts/dashboard-layout';

import { routes as DashboardRoutes } from '@/features/dashboard/routes';

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                element: <DashboardLayout />,
                children: [
                    ...DashboardRoutes
                ]
            }
        ]
    }
]);