import "./globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CompareProvider } from "@/context/CompareContext";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import { Toaster } from "react-hot-toast";
import PageAnimatePresence from "@/app/Components/PageAnimatePresence";
import AIChatAssistant from "@/app/Components/AIChatAssistant";
import BackToTop from "@/app/Components/BackToTop";
import CompareDrawer from "@/app/Components/CompareDrawer";

export const metadata: Metadata = {
  title: "Gadget-Galaxy - Ultimate Gadget & Tech Store",
  description: "Explore and buy premium gadgets, smartphones, laptops, smart home devices, and tech accessories with ultimate AI-powered deals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <WishlistProvider>
              <CompareProvider>
                <div className="flex flex-col min-h-screen">
                  <Navbar />
                  <div className="flex-grow">
                    <PageAnimatePresence>
                      {children}
                    </PageAnimatePresence>
                  </div>
                  <Footer />
                  <AIChatAssistant />
                  <BackToTop />
                  <CompareDrawer />
                </div>
              </CompareProvider>
            </WishlistProvider>
          <Toaster 
            position="top-center" 
            toastOptions={{
              duration: 3500,
              style: {
                background: "#ffffff",
                color: "#222d27",
                borderRadius: "10px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                fontWeight: 600,
                border: "1px solid #e6ece8"
              },
              success: {
                iconTheme: {
                  primary: "#2e5a44",
                  secondary: "#ffffff",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#c85a32",
                    secondary: "#ffffff",
                  },
                },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
    );
  }