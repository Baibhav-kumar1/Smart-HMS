import type { Metadata } from "next";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import { AppShell } from "@/components/layout/AppShell";
import { AuthProvider } from "@/components/auth/AuthProvider";

export const metadata: Metadata = {
  title: "Smart HMS - Hospital Management System",
  description: "Next-Generation Intelligent Hospital Information & Management Platform",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          <AppShell user={user}>
            {children}
          </AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}

