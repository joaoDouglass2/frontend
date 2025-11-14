import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
      <div className="text-center space-y-8 p-8">
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-full">
            <GraduationCap className="h-16 w-16 text-primary" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-balance">Sistema de Avaliação Acadêmica</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-md mx-auto">
            Gerencie eventos, submissões e avaliações de forma simples
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/auth/login">Entrar</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/auth/register">Cadastrar</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
