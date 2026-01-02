import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio Dashboard",
  description: "Next-gen analytics dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <div style={{
            marginLeft: 'calc(var(--nav-width) + 2vh)',
            width: 'calc(100% - var(--nav-width) - 2vh)',
            padding: '2vh 2vh 2vh 0'
          }}>
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
