import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'TU Sport | Fuel Your Mind and Body at TU Berlin',
  description: 'Join TU Berlin\'s premier university gym. Offering cutting-edge equipment, diverse classes, and flexible membership options for students and staff. Achieve your fitness goals and connect with our vibrant community.',
  keywords: ["TU Berlin gym, university fitness, student gym, staff fitness, fitness classes Berlin, gym membership, strength training, cardio, yoga, HIIT, spin, personal training, campus gym"],
  openGraph: {
    "title": "TU Sport | Fuel Your Mind and Body at TU Berlin",
    "description": "Join TU Berlin's premier university gym. Offering cutting-edge equipment, diverse classes, and flexible membership options for students and staff.",
    "url": "https://www.tusport.berlin",
    "siteName": "TU Sport",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/full-shot-fit-women-running-together_23-2149386048.jpg",
        "alt": "Students exercising in a modern university gym"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "TU Sport | Fuel Your Mind and Body at TU Berlin",
    "description": "Join TU Berlin's premier university gym. Offering cutting-edge equipment, diverse classes, and flexible membership options for students and staff.",
    "images": [
      "http://img.b2bpic.net/free-photo/full-shot-fit-women-running-together_23-2149386048.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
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
