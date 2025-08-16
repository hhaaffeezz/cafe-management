"use client";

import "./globals.css";
import Providers from "./providers";
import RouteProgress from "@/components/layoutcomponent/RouteProgress";
import Sidebar from "@/components/layoutcomponent/sidebar"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <RouteProgress />
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 bg-white">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
