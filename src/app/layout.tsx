import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import "./cinematic.css";
import "./experience-assets.css";
const displayFont = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const bodyFont = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
export const metadata: Metadata = { title: "Mukesh — Software Engineer & Product Thinker", description: "A cinematic portfolio by Mukesh: software developer, product builder, CSE student, and Invenzo AI Solutions team member." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={`${displayFont.variable} ${bodyFont.variable}`}><ThemeProvider>{children}</ThemeProvider></body></html>; }
