// src/app/layout.tsx

import "./globals.css";

import Header from "@/src/app/Main/home/Header";
import Sidebar from "@/src/app/Main/home/SideBar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="h-screen overflow-hidden bg-[#FAFAFA] text-gray-900">
          <Header />

          <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
            <Sidebar />

            <main className="flex-1 overflow-y-auto bg-[#FAFAFA]">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}