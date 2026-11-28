import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sayly — Speaking Practice",
  description: "Luyện nói tiếng Anh tự tin với các chủ đề thực tế",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
