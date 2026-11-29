import type { Metadata } from "next";
import { IBM_Plex_Sans, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "@/app/globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Barra Niasse — Product Designer | Référent Digital",
  description:
    "Portfolio de Barra Niasse, Product Designer et Référent Digital.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${ibmPlexSans.variable} ${inter.variable}`}>
      <body className="font-texte antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
