"use client";
import "jsvectormap/dist/css/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import "./css/satoshi.css";
import "./css/style.css";
import React, { useEffect, useState } from "react";
import Loader from "./components/common/Loader";
import "./globals.css";

import AuthProvider from "./auth/provider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import ReactQueryClientProvider from "./QueryClientProvider";
import TokenContext from "./state-management/contexts/TokenStore";
import UserContext from "./state-management/contexts/UserStore";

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

  return (
    <html lang="en">
      <body suppressHydrationWarning={true} >
        <ReactQueryClientProvider>
          <TokenContext>
            <UserContext>
              <AuthProvider>
                <main>
                  <div className="dark:bg-boxdark-2 dark:text-bodydark">
                    {loading ? <Loader /> : children}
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
