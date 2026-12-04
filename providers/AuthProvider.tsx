'use client';

import { useEffect, useState } from 'react';

import { apiFetch } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { usePathname } from 'next/navigation';
import DashboardSkeleton from '@/components/layout/dashboard-skeleton';

type Props = {
    children: React.ReactNode;
};

const publicRoutes = ['/login', '/signup'];

export default function AuthProvider({ children }: Props) {
    const pathname = usePathname();

    // const { setUser, logout } = useAuthStore();
    const setUser = useAuthStore((state) => state.setUser);
    const logout = useAuthStore((state) => state.logout);

    const [isLoading, setIsLoading] = useState(true);

    const isPublicRoute = publicRoutes.includes(pathname);

    useEffect(() => {
        if (isPublicRoute) return;

        const getCurrentUser = async () => {
            try {
                const user = await apiFetch('/auth/me');
                setUser(user);
            } catch {
                logout();
            } finally {
                setIsLoading(false);
            }
        };

        getCurrentUser();
    }, [pathname, isPublicRoute, setUser, logout]);

    if (isPublicRoute) return children;

    if (isLoading) {
        return <DashboardSkeleton />;
    }

    return children;
}
