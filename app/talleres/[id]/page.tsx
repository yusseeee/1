"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Phone, Mail, Clock, Wrench, ArrowLeft, Calendar, MessageSquare } from "lucide-react"

const taller = {
  id: 1,
  name: "Taller Elegance",
  rating: 4.9,
  reviews: 127,
  specialty: "Ferrari & Lamborghini",
  location: "Madrid Centro",
  address: "Calle Gran Vía 123, 28013 Madrid",
  phone: "+34 91 123 4567",
  email: "info@tallerelegance.com",
  website: "www.tallerelegance.com",
  image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
  description:
    "Taller especializado en vehículos deportivos de alta gama con más de 20 años de experiencia. Nuestro equipo de técnicos certificados utiliza equipos de última generación para garantizar el mejor servicio.",
  services: [
    {
      name: "Mantenimiento Básico",
      duration: "2h",
      price: "150€",
      description: "Revisión completa, cambio de aceite y filtros",
    },
    {
      name: "Diagnóstico Completo",
      duration: "1h",
      price: "80€",
      description: "Análisis exhaustivo con equipos de diagnóstico avanzados",
    },
    {
      name: "Reparación Motor",
      duration: "4h",
      price: "400€",
      description: "Reparaciones especializadas del sistema motor",
    },
    { name: "Cambio de Aceite", duration: "30min", price: "60€", description: "Cambio de aceite premium y filtro" },
  ],
  horarios: {
    "Lunes a Viernes": "9:00 - 18:00",
    Sábados: "9:00 - 14:00",
    Domingos: "Cerrado",
  },
  galeria: [
    "/luxury-car-workshop-ferrari-lamborghini.jpg",
    "/modern-car-garage-porsche-bmw.jpg",
    "/performance-car-tuning-workshop.jpg",
  ],
  resenasRecientes: [
    {
      cliente: "José M.",
      rating: 5,
      comentario: "Excelente servicio. El equipo es muy profesional y conoce perfectamente los vehículos Ferrari.",
      fecha: "Hace 2 días",
    },
    {
      cliente: "Laura R.",
      rating: 5,
      comentario: "Increíble atención al detalle. Detectaron un problema que otros talleres no habían visto.",
      fecha: "Hace 1 semana",
    },
    {
      cliente: "Carlos T.",
      rating: 4,
      comentario: "Buen servicio en general. La reparación se realizó correctamente.",
      fecha: "Hace 2 semanas",
    },
  ],
}

export default function TallerDetailPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wrench className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">TalleresVIP Red</span>
          </div>
          <Button variant="ghost" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Taller Header */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="aspect-video overflow-hidden rounded-lg mb-6">
              <img src={taller.image || "/placeholder.svg"} alt={taller.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{taller.name}</h1>
                <div className="flex items-center space-x-4 mb-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg font-medium">{taller.rating}</span>
                    <span className="text-muted-foreground">({taller.reviews} reseñas)</span>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {taller.specialty}
                  </Badge>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  {taller.address}
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">{taller.description}</p>
          </div>

          {/* Contact Card */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{taller.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{taller.email}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-3 text-muted-foreground" />
                <span>{taller.location}</span>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Horarios de Atención</h4>
                {Object.entries(taller.horarios).map(([dia, horario]) => (
                  <div key={dia} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{dia}:</span>
                    <span>{horario}</span>
                  </div>
                ))}
              </div>

              <a href="/reservar" className="block">
                <Button className="w-full" size="lg">
                  <Calendar className="h-4 w-4 mr-2" />
                  Reservar Cita
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Services */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">Servicios Disponibles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {taller.services.map((service, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <Badge variant="outline" className="text-lg font-bold">
                      {service.price}
                    </Badge>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Duración: {service.duration}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-foreground">Reseñas de Clientes</h2>
            <a href={`/talleres/${taller.id}/resenas`}>
              <Button variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Ver Todas las Reseñas
              </Button>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {taller.resenasRecientes.map((resena, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{resena.cliente}</span>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= resena.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{resena.fecha}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic">"{resena.comentario}"</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <a href={`/talleres/${taller.id}/resenas`}>
              <Button>Ver Todas las {taller.reviews} Reseñas</Button>
            </a>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">Galería</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {taller.galeria.map((imagen, index) => (
              <div key={index} className="aspect-video overflow-hidden rounded-lg">
                <img
                  src={imagen || "/placeholder.svg"}
                  alt={`${taller.name} - Imagen ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="text-center py-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">¿Listo para reservar tu cita?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nuestro equipo de expertos está listo para cuidar tu vehículo deportivo con la máxima profesionalidad y
              atención al detalle.
            </p>
            <div className="flex gap-4 justify-center">
              <a href="/reservar">
                <Button size="lg" className="px-8">
                  <Calendar className="h-5 w-5 mr-2" />
                  Reservar Ahora
                </Button>
              </a>
              <a href="/valorar">
                <Button variant="outline" size="lg" className="px-8 bg-transparent">
                  <Star className="h-5 w-5 mr-2" />
                  Escribir Reseña
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
