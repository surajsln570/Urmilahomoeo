import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Curative",
    description: "Homoeopathic clinic — treatments, appointments and patient care.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={cn("font-sans", geist.variable)}>
            <body className="antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}