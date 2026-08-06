import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Power Volta | Stay Charged", description: "Premium power banks with Cash on Delivery in Nepal." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
