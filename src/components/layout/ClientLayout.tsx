"use client";

import Header from "./Header";
import Footer from "./Footer";
import Toast from "@/components/ui/Toast";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <Toast />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
