import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import type { SiteData } from "./site-data";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-noto-serif-kr",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const filePath = path.join(process.cwd(), "public", "data.json");
    const raw = await readFile(filePath, "utf-8");
    const data = JSON.parse(raw) as SiteData;
    return {
      title: data.site.campaignTitle,
      description: data.site.headerDescription,
    };
  } catch {
    return {
      title: "안내 페이지",
      description: "안내 정보를 확인할 수 있습니다.",
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${notoSerifKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
