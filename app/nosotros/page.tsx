import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wrench, Users, Target, Heart } from "lucide-react"

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wrench className="h-8 w-8 text-primary" />
            <a href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
              TalleresVIP Red
            </a>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="/talleres" className="text-foreground hover:text-primary transition-colors">
              Talleres
            </a>
            {/* Updated enlace de contacto para dirigir a la nueva página */}
            <a href="/contacto" className="text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
            <a href="/nosotros" className="text-primary font-medium">
              Sobre Nosotros
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">Quiénes somos</h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-muted-foreground leading-relaxed">
              Somos <span className="font-semibold text-primary">Talleres VIP Red</span>, una plataforma creada para
              conectar a propietarios de coches deportivos y de lujo con talleres especializados de confianza.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Nuestra Historia</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              La idea nació de nuestra experiencia directa en el sector:
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Mecánica</h3>
                </div>
                <CardContent className="p-0">
                  <p className="text-muted-foreground leading-relaxed">
                    Mi hermano, con años de trayectoria como mecánico de competición y en talleres especializados,
                    conoce al detalle cómo cuidar un deportivo y entiende lo que los clientes buscan.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Gestión y atención al cliente</h3>
                </div>
                <CardContent className="p-0">
                  <p className="text-muted-foreground leading-relaxed">
                    Yo me encargo de la administración, la organización y la parte digital, asegurando que cada cliente
                    y cada taller tenga una experiencia fluida y profesional.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-muted rounded-lg p-8 mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
                Juntos decidimos crear un espacio donde los amantes de los coches puedan:
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-foreground font-medium">Encontrar talleres especializados fácilmente</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wrench className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-foreground font-medium">Reservar citas de manera rápida y segura</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-foreground font-medium">Recibir un servicio de calidad garantizada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">Nuestra Visión</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Nuestra visión es clara: convertirnos en la red de referencia para el cuidado de vehículos de alta gama,
              ofreciendo confianza, transparencia y excelencia en cada paso.
            </p>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8">
              <p className="text-lg text-foreground font-medium italic">
                "Confía en nosotros para cuidar lo que más te apasiona: tu coche."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">¿Listo para encontrar tu taller ideal?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Únete a miles de propietarios que ya confían en nuestra red de talleres especializados
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/talleres">
                <Button size="lg" className="px-8 py-4 text-lg">
                  Buscar Talleres
                </Button>
              </a>
              <a href="/taller/registro">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg bg-transparent">
                  Soy Taller
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="h-6 w-6 text-primary" />
                <a href="/" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                  TalleresVIP Red
                </a>
              </div>
              <p className="text-muted-foreground">
                Conectando propietarios de vehículos deportivos con talleres especializados y confiables.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Enlaces Útiles</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Cómo funciona
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Precios
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Soporte
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Contacto</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>+34 900 123 456</li>
                <li>info@talleresvipred.com</li>
                <li>Madrid, España</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Síguenos</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Facebook
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 TalleresVIP Red. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
