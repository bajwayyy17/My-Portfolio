import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Musa Bajwa  | Portfolio",
  keywords: [
    "Musa Bajwa ",
    "Portfolio",
    "Web App Developer",
    "React X Next js Expert", 
     "Frontend Specialist", 
     "AI Athusiast",
     "Unit Testing", 
     "Problem Solver"
  ],
  authors: [{ name: "Musa Bajwa ", url: "https://github.com/musabajwa17" }],
  creator: "Musa Bajwa ",
  openGraph: {
    title: "Musa Bajwa | Portfolio",
    description:
      "Front End Web Developer specializing in Next.js, TypeScript, React.js and AI Automation.",
    url: "https://portfolio-react-two.vercel.app/",
    siteName: "Musa Bajwa Portfolio",
    images: [
      {
        url: "https://portfolio-react-two.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Musa Bajwa  Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  description: "Generated in next by Musa Bajwa ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
