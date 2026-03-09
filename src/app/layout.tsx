import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STAY PREMIUM VOUCHER - 宿泊前売券プラットフォーム",
  description:
    "日付指定なしの宿泊前売券で、もっと自由なホテルステイを。行けなくなっても売却可能。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
