import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "김은빈 · 프로덕트 디자이너",
  description: site.oneLiner,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <a className="skip" href="#main">본문으로 건너뛰기</a>
        <Nav />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
