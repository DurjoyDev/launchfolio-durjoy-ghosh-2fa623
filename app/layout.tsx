import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const font = Space_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Durjoy Ghosh | Software Engineer",
  description: "Hi, I'm Durjoy Ghosh, a Software Engineer specializing in full-stack development. I craft performant web applications using React.js, Next.js, and Node.js,",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
