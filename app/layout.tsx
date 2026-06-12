import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: `${site.role} crafting tactile, future-facing interfaces where motion, light and clarity do the heavy lifting.`,
  viewport: "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover",
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Prevent all zoom gestures
              document.addEventListener('gesturestart', (e) => e.preventDefault());
              document.addEventListener('touchmove', (e) => {
                if (e.touches.length > 1) e.preventDefault();
              }, { passive: false });
              
              // Prevent keyboard zoom shortcuts
              document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '0')) {
                  e.preventDefault();
                }
              });
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
