import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "H H Travels - Best Taxi Service in Ahmedabad | 24x7 Cab Service",
  description: "H H Travels offers the best taxi service in Ahmedabad. 24x7 local, airport and outstation cab service starting at Rs 9/km. Call +91 9898354560.",
  keywords: "taxi service ahmedabad, cab service ahmedabad, airport taxi ahmedabad, outstation cab ahmedabad",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}