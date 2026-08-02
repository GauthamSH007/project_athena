import type { Metadata } from "next";
import "./globals.css";
//import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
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
      <body className="min-h-full flex flex-col">
        <GameProvider>
          
            {children}

        </GameProvider>
        <Footer />
      </body>
    </html>
  );
}
