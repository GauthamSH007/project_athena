import type { Metadata } from "next";
import "./globals.css";
//import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SpaceWarp from "@/components/SpaceWarp";
import { GameProvider } from "@/lib/gamecontext";

export const metadata: Metadata = {
  title: "Project Athena",
  description: "Ghost Protocol digital escape room",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full">
        <SpaceWarp />
        <div className="relative z-10 flex min-h-full flex-col">
          <GameProvider>
            {children}
          </GameProvider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
