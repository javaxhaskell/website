import type { Metadata } from "next";
import { SoundProvider } from "@/lib/sound";
import { ToastProvider } from "@/lib/toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arham Shuaib · Galaxy Portfolio",
  description:
    "An interactive galaxy of projects: AI, startups, quant, and full-stack engineering.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Arham Shuaib · Galaxy Portfolio",
    description:
      "Explore an interactive universe of projects by Arham Shuaib: Warwick CS, AI builder, startup engineer.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SoundProvider>
          <ToastProvider>{children}</ToastProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
