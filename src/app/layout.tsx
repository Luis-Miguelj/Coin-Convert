import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Coin Convert",
  description: "Conversor de moedas com histórico",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={"antialiased"}>{children}</body>
    </html>
  )
}
