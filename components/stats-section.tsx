import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    number: "10,000+",
    label: "Trabalhos Avaliados",
    description: "Submissões processadas com sucesso",
  },
  {
    number: "500+",
    label: "Avaliadores Ativos",
    description: "Professores e especialistas cadastrados",
  },
  {
    number: "50+",
    label: "Instituições",
    description: "Universidades e centros de pesquisa",
  },
  {
    number: "99.9%",
    label: "Disponibilidade",
    description: "Uptime garantido para seus eventos",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Números que <span className="text-primary">comprovam nossa excelência</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Milhares de instituições já confiam em nossa plataforma para gerenciar seus processos de avaliação
            acadêmica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-8 hover:shadow-lg transition-all duration-300">
              <CardContent className="space-y-4 p-0">
                <div className="text-4xl lg:text-5xl font-bold text-primary">{stat.number}</div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
