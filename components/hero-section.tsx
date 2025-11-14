import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Users, FileText, BarChart3 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Gestão acadêmica <span className="text-primary">inteligente</span> e{" "}
                <span className="text-primary">eficiente</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Plataforma completa para gerenciar eventos acadêmicos, submissões de trabalhos e processos de avaliação
                com transparência e agilidade.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base">
                Começar agora
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-base bg-transparent">
                Ver demonstração
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span className="text-sm text-muted-foreground">Gratuito para começar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span className="text-sm text-muted-foreground">Suporte completo</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Múltiplos Perfis</h3>
                  <p className="text-sm text-muted-foreground">
                    Estudantes, avaliadores, coordenadores e administradores
                  </p>
                </div>
              </Card>

              <Card className="p-6 space-y-4 mt-8">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h3 className="font-semibold">Submissões</h3>
                  <p className="text-sm text-muted-foreground">Envio e gestão de trabalhos acadêmicos</p>
                </div>
              </Card>

              <Card className="p-6 space-y-4 -mt-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h3 className="font-semibold">Avaliações</h3>
                  <p className="text-sm text-muted-foreground">Sistema completo de notas e critérios</p>
                </div>
              </Card>

              <Card className="p-6 space-y-4 mt-4">
                <div className="w-12 h-12 bg-chart-5/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-chart-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Relatórios</h3>
                  <p className="text-sm text-muted-foreground">Analytics e insights detalhados</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
