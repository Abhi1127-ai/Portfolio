import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";

export const metadata = {
  title: "Abhishek Kumar | Portfolio",
  description: "Backend Java Developer portfolio",
};

export default async function RootLayout({ children }) {
  const profile = await db.getProfile();

  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar name={profile.name} />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer profile={profile} />
      </body>
    </html>
  );
}
