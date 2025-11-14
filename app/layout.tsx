import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Sistema de Avaliação Acadêmica",
  description: "Plataforma para gestão de eventos acadêmicos e avaliações",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        <Suspense>{children}</Suspense>
      </body>
    </html>
  )
}
