"use client";
import "jsvectormap/dist/css/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import "./css/satoshi.css";
import "./css/style.css";
import React, { useEffect, useState } from "react";
import Loader from "./_unRouted/components/common/Loader";
import "./globals.css";

import AuthProvider from "./(auth)/provider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import ReactQueryClientProvider from "./QueryClientProvider";
import TokenContext from "./_unRouted/state-management/contexts/TokenStore";
import UserContext from "./_unRouted/state-management/contexts/UserStore";

import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import useColorMode, {ColorModeContext} from '@/app/_unRouted/hooks/useColorMode';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const [colorModeHistory, setColorMode] = useColorMode();
  const [mode, setMode] = React.useState<any>(colorModeHistory);
  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: (m) => {
        setMode(m);
      },
    }),
    [],
  );
  
  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode],
  );

  return (
    <html lang="en">
      <body suppressHydrationWarning={true} >
        <ReactQueryClientProvider>
          <TokenContext>
            <UserContext>
              <AuthProvider>
                <main>
                  <div className="dark:bg-boxdark-2 dark:text-bodydark">
                    {loading && <Loader />}
                    {!loading && (
                      <ColorModeContext.Provider value={colorMode}>
                        <ThemeProvider theme={theme}>
                          <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
                        </ThemeProvider>
                      </ColorModeContext.Provider>
                    )}
                  </div>
                  <ReactQueryDevtools />
                </main>                
              </AuthProvider>
            </UserContext>
          </TokenContext>
        </ReactQueryClientProvider>
      </body>
    </html>
  );
}
