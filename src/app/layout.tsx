import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "中文 API 开发者体验助手",
  description:
    "面向中文开发者的 API 文档问答、代码示例生成和反馈分类 MVP 演示。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
