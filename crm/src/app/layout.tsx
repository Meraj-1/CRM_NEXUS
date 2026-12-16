import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";
import { CRMProvider } from "@/context/CRMContext";
import { MainLayout } from "@/components/layout/MainLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexus CRM | Modern Multi-Tenant Sales & CRM SaaS",
  description: "Enterprise grade Customer Relationship Management & Sales Automation Suite with Light/Dark mode support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CRMProvider>
            <MainLayout>{children}</MainLayout>
          </CRMProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
