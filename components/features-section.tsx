import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Clock, Users, FileCheck, BarChart3, Mail } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Segurança e Conformidade",
    description: "Proteção de dados conforme LGPD, auditoria completa e controle de acesso baseado em roles.",
    badge: "Seguro",
  },
  {
    icon: Users,
    title: "Gestão de Usuários",
    description: "Múltiplos perfis com permissões específicas: estudantes, avaliadores, coordenadores e admins.",
    badge: "Multi-role",
  },
  {
    icon: FileCheck,
    title: "Avaliações Inteligentes",
    description: "Sistema de critérios versionados, atribuição automática de avaliadores e cálculo de notas.",
    badge: "Automatizado",
  },
  {
    icon: Clock,
    title: "Fluxo Otimizado",
    description: "Processo completo desde submissão até resultado final, com notificações automáticas.",
    badge: "Eficiente",
  },
  {
    icon: BarChart3,
    title: "Analytics Avançado",
    description: "Relatórios detalhados, estatísticas de desempenho e insights para coordenadores.",
    badge: "Insights",
  },
  {
    icon: Mail,
    title: "Notificações",
    description: "Sistema completo de emails automáticos para todas as etapas do processo.",
    badge: "Automático",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Tudo que você precisa para <span className="text-primary">avaliar com excelência</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma plataforma completa que simplifica todo o processo de avaliação acadêmica, desde a submissão até os
            resultados finais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
