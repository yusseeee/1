import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Wrench,
  Shield,
  Clock,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Car,
  Users,
  Award,
} from "lucide-react"

export default function HomePage() {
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
            <a href="#inicio" className="text-foreground hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="/talleres" className="text-foreground hover:text-primary transition-colors">
              Talleres
            </a>
            <a href="/contacto" className="text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
            <a href="/nosotros" className="text-foreground hover:text-primary transition-colors">
              Sobre Nosotros
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/luxury-sports-car-in-professional-garage-workshop-.jpg')`,
            filter: "blur(1px)", // Reduciendo blur de 2px a 1px para menos desenfoque
          }}
        >
          <div className="absolute inset-0 bg-black/60" />{" "}
          {/* Reduciendo opacidad del overlay para mantener visibilidad del coche */}
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance drop-shadow-2xl">
            {" "}
            {/* Aumentando sombra del texto para mayor contraste */}
            Conecta tu Vehículo Deportivo con los Mejores Talleres
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-pretty drop-shadow-xl">
            {" "}
            {/* Aumentando sombra del subtítulo */}
            Los mejores talleres deportivos a un clic. Reserva fácil, rápida y segura.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/talleres">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg drop-shadow-lg"
              >
                {" "}
                {/* Agregando sombra al botón principal */}
                Buscar Talleres
              </Button>
            </a>
            <a href="/taller/registro">
              <Button
                size="lg"
                variant="outline"
                className="bg-white border-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-semibold drop-shadow-lg" // Agregando sombra al botón secundario
              >
                Soy Taller
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-muted-foreground mb-6">
              En nuestra red de talleres encontrarás especialistas en vehículos de alta gama y deportivos.
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
              <div className="text-2xl font-bold text-muted-foreground">PORSCHE</div>
              <div className="text-2xl font-bold text-muted-foreground">BMW</div>
              <div className="text-2xl font-bold text-muted-foreground">AUDI</div>
              <div className="text-2xl font-bold text-muted-foreground">FERRARI</div>
              <div className="text-2xl font-bold text-muted-foreground">LAMBORGHINI</div>
              <div className="text-2xl font-bold text-muted-foreground">MCLAREN</div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Car className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground">+150</div>
              <div className="text-muted-foreground">Talleres Certificados</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground">+5,000</div>
              <div className="text-muted-foreground">Clientes Satisfechos</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground">4.9</div>
              <div className="text-muted-foreground">Valoración Promedio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Servicios Destacados</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ofrecemos una plataforma completa para conectar propietarios con talleres especializados
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Mantenimiento Especializado</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Talleres especializados en vehículos deportivos con técnicos certificados y equipos de última
                  generación
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Talleres Recomendados</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Los talleres más recomendados por nuestra comunidad de propietarios de vehículos deportivos
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Reservas Fáciles</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Sistema de reservas online simple y seguro. Programa tu cita en minutos desde cualquier dispositivo
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Workshops */}
      <section id="talleres" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Talleres Destacados</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubre los talleres mejor valorados por nuestra comunidad
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Taller Elegance",
                rating: 4.9,
                reviews: 127,
                specialty: "Ferrari & Lamborghini",
                location: "Madrid Centro",
                image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
              },
              {
                name: "SpeedGarage",
                rating: 4.8,
                reviews: 89,
                specialty: "Porsche & BMW",
                location: "Barcelona",
                image: "/modern-car-garage-porsche-bmw.jpg",
              },
              {
                name: "MotorSport Pro",
                rating: 4.9,
                reviews: 156,
                specialty: "Tuning & Performance",
                location: "Valencia",
                image: "/performance-car-tuning-workshop.jpg",
              },
              {
                name: "Taller Performance",
                rating: 4.7,
                reviews: 94,
                specialty: "Audi & Mercedes",
                location: "Sevilla",
                image: "/audi-mercedes-specialist-garage.jpg",
              },
              {
                name: "Highland Service",
                rating: 4.8,
                reviews: 112,
                specialty: "McLaren & Aston Martin",
                location: "Bilbao",
                image: "/mclaren-aston-martin-service-center.jpg",
              },
              {
                name: "Taller Performance Plus",
                rating: 4.9,
                reviews: 203,
                specialty: "Restauración Clásicos",
                location: "Málaga",
                image: "/classic-sports-car-restoration-workshop.jpg",
              },
            ].map((workshop, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={workshop.image || "/placeholder.svg"}
                    alt={workshop.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{workshop.name}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{workshop.rating}</span>
                      <span className="text-sm text-muted-foreground">({workshop.reviews})</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{workshop.specialty}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      {workshop.location}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <a href="/talleres">
                    <Button className="w-full">Ver Detalles</Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Testimonios de Clientes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Lo que dicen nuestros clientes sobre su experiencia
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "José M.",
                car: "Ferrari 488 GTB",
                rating: 5,
                comment:
                  "Excelente servicio. Encontré el taller perfecto para mi Ferrari. El proceso de reserva fue muy sencillo y el trabajo impecable.",
              },
              {
                name: "Laura R.",
                car: "Porsche 911 Turbo",
                rating: 5,
                comment:
                  "La plataforma me ayudó a conectar con un taller especializado en Porsche. Muy profesionales y con precios transparentes.",
              },
              {
                name: "Carlos T.",
                car: "McLaren 720S",
                rating: 5,
                comment:
                  "Increíble experiencia. Los talleres están verificados y la calidad del servicio es excepcional. Totalmente recomendado.",
              },
            ].map((testimonial, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.car}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-4">Suscríbete a nuestro boletín</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Recibe las últimas noticias sobre mantenimiento de vehículos deportivos y ofertas exclusivas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button className="px-8">Suscribirse</Button>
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
                <li className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  +34 900 123 456
                </li>
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  info@talleresvipred.com
                </li>
                <li className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Madrid, España
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Síguenos</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Twitter className="h-5 w-5" />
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
