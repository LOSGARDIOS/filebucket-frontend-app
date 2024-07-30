import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "shared/ui/components/chadcn/ui/sonner";
import { ReactQueryProvider } from "shared/utils/query-client-provider/query-client.provider";
import { AuthProvider } from "shared/utils/supabase/session.context";
import { ThemeProvider } from "shared/utils/theme-provider/theme-provider";
import "./globals.css";
import NavigationBar from "./ui/NavigationBar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FileBucket",
  description: "Better reason for your files",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={(inter.className, "dark")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ReactQueryProvider>
            <AuthProvider>
              <NavigationBar />
              {children}
              <Toaster />
            </AuthProvider>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
