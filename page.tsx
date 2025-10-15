import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Palette, Globe, Share2, CheckCircle2 } from "lucide-react"

export default function ServicosPage() {
  const services = [
    {
      icon: Palette,
      title: "Identidade Visual que Vende",
      description: "Construa uma marca memorável que seus clientes reconhecem instantaneamente e confiam de verdade.",
      features: [
        "Logotipo profissional que destaca seu negócio",
        "Paleta de cores estratégica para sua marca",
        "Tipografia que comunica sua personalidade",
        "Manual completo de identidade visual",
        "Aplicações prontas para usar em qualquer material",
        "Arquivos otimizados para digital e impresso",
      ],
    },
    {
      icon: Globe,
      title: "Site que Trabalha por Você 24/7",
      description:
        "Tenha um site moderno que converte visitantes em clientes enquanto você foca no que realmente importa.",
      features: [
        "Design responsivo perfeito em qualquer dispositivo",
        "Interface intuitiva que guia o cliente até a compra",
        "Otimização para aparecer no Google (SEO)",
        "Integração completa com redes sociais",
        "Formulários que capturam leads qualificados",
        "Carregamento ultrarrápido que mantém visitantes",
      ],
    },
    {
      icon: Share2,
      title: "Presença Digital que Engaja",
      description: "Conquiste mais seguidores e transforme curtidas em vendas com design que para o scroll.",
      features: [
        "Posts e stories que geram engajamento real",
        "Banners profissionais para suas campanhas",
        "Templates editáveis para agilizar seu dia a dia",
        "Identidade visual consistente em todas as plataformas",
        "Formatos otimizados para cada rede social",
        "Artes estratégicas para anúncios que convertem",
      ],
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/.jpg?height=800&width=1920&query=abstract purple geometric shapes technology background"
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-balance">
                Soluções que <span className="text-primary">Geram Resultados</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
                Cada serviço foi pensado para fazer seu negócio crescer e se destacar da concorrência.
              </p>
            </div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto space-y-32">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="bg-card p-10 rounded-lg border border-border">
                      <service.icon className="w-16 h-16 text-primary mb-6" strokeWidth={1.5} />
                      <h2 className="text-3xl md:text-4xl font-bold mb-6">{service.title}</h2>
                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{service.description}</p>
                      <Button asChild className="bg-primary hover:bg-primary/90 h-12 px-8">
                        <Link href="/contato">Quero Meu Orçamento Gratuito</Link>
                      </Button>
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <ul className="space-y-4">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-4">
                          <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-lg leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-balance">Vamos Impulsionar Seu Negócio Juntos?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Solicite seu orçamento gratuito e descubra como podemos transformar sua presença digital.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-12">
                  <Link href="/contato">Quero Meu Orçamento Gratuito</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 h-12 border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                >
                  <a href="https://wa.me/5561991107925" target="_blank" rel="noopener noreferrer">
                    Começar uma Conversa
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
