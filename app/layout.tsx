import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freelancer Tax Autopilot — Automated Quarterly Tax Payments",
  description: "Automatically set aside and pay quarterly estimated taxes based on your freelance income. Connect your bank, relax, and never miss a tax deadline again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5b637988-aa2a-4f44-845f-fdd933197647"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
