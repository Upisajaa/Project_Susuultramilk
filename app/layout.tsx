import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Correct import for App Router
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    weight: ["300", "400", "500", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Ultramilk Full Cream | Pure. Real.",
    description: "Experience the fullness of nature's finest dairy.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={outfit.variable}>
            <body className="antialiased bg-cream-50 text-dark-900">
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    );
}
