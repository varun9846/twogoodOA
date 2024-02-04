import "@radix-ui/themes/styles.css";
import "./globals.css";
import "react-datepicker/dist/react-datepicker.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NavBar from "./navbar";
import AuthProvider from "./auth/provider";
import { Theme, ThemePanel } from "@radix-ui/themes";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import ReactQueryClientProvider from "./QueryClientProvider";
// import getApiAuthToken from '../util/getApiAuthTokenTest'
import TokenContext from "./state-management/contexts/TokenStore";
import UserContext from "./state-management/contexts/UserStore";

// **************** CONTEXT **************************

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WIFI",
  description: "SIMPRA Dashboard for public WIFI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReactQueryClientProvider>
          <TokenContext>
            <UserContext>
              <AuthProvider>
                <Theme
                  appearance="light"
                  accentColor="blue"
                  panelBackground="solid"
                >
                  <NavBar />
                  <main className="p-5">
                    {children}
                    <ReactQueryDevtools />
                  </main>
                </Theme>
              </AuthProvider>
            </UserContext>
          </TokenContext>
        </ReactQueryClientProvider>
      </body>
    </html>
  );
}
