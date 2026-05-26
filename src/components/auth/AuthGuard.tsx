'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/utils/supabaseClient';
import DesktopSidebar from '@/components/layout/DesktopSidebar';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      const isAuthRoute = pathname === '/login' || pathname === '/register';

      if (!session && !isAuthRoute) {
        // Redirigir al login si no hay sesión y está en una ruta protegida
        router.replace('/login');
      } else if (session && isAuthRoute) {
        // Redirigir al inicio si ya hay sesión y trata de ir al login o registro
        router.replace('/');
      } else {
        setIsLoading(false);
      }
    };

    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const isAuthRoute = pathname === '/login' || pathname === '/register';
        
        if (event === 'SIGNED_OUT' && !isAuthRoute) {
          router.replace('/login');
        } else if (event === 'SIGNED_IN' && isAuthRoute) {
          router.replace('/');
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [pathname, router]);

  // Mientras verificamos la sesión, no renderizamos nada (o podríamos poner un spinner)
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }

  const isAuthRoute = pathname === '/login' || pathname === '/register';

  if (isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen w-full">
      <DesktopSidebar />
      <div className="flex-1 md:ml-64 flex flex-col relative min-h-screen">
        {children}
      </div>
    </div>
  );
}
