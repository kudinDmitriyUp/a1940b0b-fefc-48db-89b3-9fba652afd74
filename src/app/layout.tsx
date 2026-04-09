import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'Lilu Flowers | Hand-Curated Floral Arrangements',
  description: 'Experience the freshest hand-curated floral arrangements at Lilu Flowers. Beautiful bouquets for all occasions.',
  openGraph: {
    "title": "Lilu Flowers | Hand-Curated Floral Arrangements",
    "description": "Fresh and beautiful bouquets for all occasions.",
    "siteName": "Lilu"
  },
};

const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
