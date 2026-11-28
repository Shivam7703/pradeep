import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const poppins = Poppins({
  variable: "--font-prime",
  subsets: ["latin"],
  weight:["300","400","500","600","700","800","900"]
});

const montserrat =  Montserrat({
  variable: "--font-mont",
  subsets: ["latin"],
    weight:["300","400","500","600","700","800","900"]

});

export const metadata: Metadata = {
  metadataBase: new URL("https://careercoachpradeep.com/"), // domain lagne par yahan badal dena
  title: {
    default: "Career Coach Pradeep | MBBS, B.Tech & MBA Admission Guidance",
    template: "%s | Career Coach Pradeep",
  },
  description:
    "Expert career counselling and admission guidance for MBBS in India & abroad, B.Tech, BBA, B.Com and MBA. Get free 1-on-1 counselling from Career Coach Pradeep.",
  keywords: [
    "career counselling",
    "MBBS admission in India",
    "MBBS abroad",
    "B.Tech admission",
    "MBA admission",
    "NEET UG guidance",
    "Career Coach Pradeep",
  ],
  openGraph: {
    title: "Career Coach Pradeep | MBBS, B.Tech & MBA Admission Guidance",
    description:
      "Personalised career counselling and admission support for MBBS, B.Tech and MBA in India and abroad.",
    url: "/",
    siteName: "Pradeep Consultancy",
    locale: "en_IN",
    type: "website",
    // images: [{ url: "/og-image.png", width: 1200, height: 630 }], // OG image banao to uncomment karo
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Coach Pradeep | Admission Guidance",
    description:
      "Free career counselling for MBBS, B.Tech and MBA admissions in India and abroad.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><Header/>{children}<Footer/></body>
    </html>
  );
}
