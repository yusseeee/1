"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Wrench, ArrowLeft, ThumbsUp, MessageCircle, Filter } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

const taller = {
  id: 1,
  name: "Taller Elegance",
  rating: 4.9,
  reviews: 127,
  specialty: "Ferrari & Lamborghini",
  location: "Madrid Centro",
  image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
}

const resenas = [
  {
    id: 1,
    cliente: "José M.",
    rating: 5,
    fecha: "2024-01-10",
    servicio: "Mantenimiento Básico",
    vehiculo: "Ferrari 488 GTB",
    comentario:
      "Excelente servicio. El equipo es muy profesional y conoce perfectamente los vehículos Ferrari. El trabajo fue impecable y entregaron el coche en el tiempo prometido. Definitivamente volveré para futuros mantenimientos.",
    recomendaria: true,
    util: 12,
    respuestaTaller: {
      fecha: "2024-01-11",
      mensaje:
        "Muchas gracias José por tu confianza. Nos alegra saber que quedaste satisfecho con nuestro servicio. Esperamos verte pronto para el próximo mantenimiento de tu Ferrari.",
    },
  },
  {
    id: 2,
    cliente: "Laura R.",
    rating: 5,
    fecha: "2024-01-08",
    servicio: "Diagnóstico Completo",
    vehiculo: "Lamborghini Huracán",
    comentario:
      "Increíble atención al detalle. Detectaron un problema que otros talleres no habían visto. El diagnóstico fue muy completo y me explicaron todo paso a paso. Precios justos para la calidad del servicio.",
    recomendaria: true,
    util: 8,
    respuestaTaller: {
      fecha: "2024-01-09",
      mensaje:
        "Gracias Laura. Nuestro objetivo es siempre brindar el mejor servicio y diagnóstico preciso. Nos complace haber resuelto el problema de tu Lamborghini.",
    },
  },
  {
    id: 3,
    cliente: "Carlos T.",
    rating: 4,
    fecha: "2024-01-05",
    servicio: "Reparación Motor",
    vehiculo: "Ferrari F8 Tributo",
    comentario:
      "Buen servicio en general. La reparación se realizó correctamente aunque tardaron un poco más de lo estimado inicialmente. El resultado final fue satisfactorio y el coche funciona perfectamente.",
    recomendaria: true,
    util: 5,
    respuestaTaller: null,
  },
  {
    id: 4,
    cliente: "Miguel A.",
    rating: 5,
    fecha: "2024-01-03",
    servicio: "Cambio de Aceite",
    vehiculo: "Lamborghini Aventador",
    comentario:
      "Servicio rápido y eficiente. Utilizan aceites de la mejor calidad y el personal es muy amable. Las instalaciones están impecables y se nota que cuidan cada detalle.",
    recomendaria: true,
    util: 15,
    respuestaTaller: {
      fecha: "2024-01-04",
      mensaje:
        "Muchas gracias Miguel. Nos esforzamos por mantener los más altos estándares de calidad en todos nuestros servicios.",
    },
  },
  {
    id: 5,
    cliente: "Ana S.",
    rating: 3,
    fecha: "2024-01-01",
    servicio: "Mantenimiento Básico",
    vehiculo: "Ferrari 812 Superfast",
    comentario:
      "El servicio estuvo bien pero esperaba un poco más de comunicación durante el proceso. El trabajo técnico fue correcto pero me hubiera gustado más información sobre lo que estaban haciendo.",
    recomendaria: false,
    util: 3,
    respuestaTaller: {
      fecha: "2024-01-02",
      mensaje:
        "Gracias por tu feedback Ana. Tomamos nota de tus comentarios para mejorar nuestra comunicación con los clientes durante el servicio.",
    },
  },
]

export default function ResenasPage() {
  const [filtroRating, setFiltroRating] = useState("all")
  const [ordenar, setOrdenar] = useState("recientes")
  const [filtroServicio, setFiltroServicio] = useState("all")

  const servicios = [...new Set(resenas.map((r) => r.servicio))]

  const resenasFiltradas = resenas
    .filter((resena) => {
      const matchesRating = filtroRating === "all" || resena.rating.toString() === filtroRating
      const matchesServicio = filtroServicio === "all" || resena.servicio === filtroServicio
      return matchesRating && matchesServicio
    })
    .sort((a, b) => {
      switch (ordenar) {
        case "recientes":
          return new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
        case "antiguos":
          return new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
        case "rating-alto":
          return b.rating - a.rating
        case "rating-bajo":
          return a.rating - b.rating
        case "utiles":
          return b.util - a.util
        default:
          return 0
      }
    })

  const promedioRating = resenas.reduce((acc, resena) => acc + resena.rating, 0) / resenas.length
  const distribucionRatings = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: resenas.filter((r) => r.rating === rating).length,
    percentage: (resenas.filter((r) => r.rating === rating).length / resenas.length) * 100,
  }))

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
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={taller.image || "/placeholder.svg"}
              alt={taller.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold text-foreground">{taller.name}</h1>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary">{taller.specialty}</Badge>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{taller.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Rating Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Valoraciones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-foreground">{promedioRating.toFixed(1)}</div>
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-5 w-5 ${
                          star <= Math.round(promedioRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Basado en {resenas.length} reseñas</p>
                </div>

                <div className="space-y-2">
                  {distribucionRatings.map(({ rating, count, percentage }) => (
                    <div key={rating} className="flex items-center space-x-2 text-sm">
                      <span className="w-8">{rating}</span>
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                      </div>
                      <span className="w-8 text-muted-foreground">{count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Calificación</label>
                  <Select value={filtroRating} onValueChange={setFiltroRating}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      <SelectItem value="5">5 estrellas</SelectItem>
                      <SelectItem value="4">4 estrellas</SelectItem>
                      <SelectItem value="3">3 estrellas</SelectItem>
                      <SelectItem value="2">2 estrellas</SelectItem>
                      <SelectItem value="1">1 estrella</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Servicio</label>
                  <Select value={filtroServicio} onValueChange={setFiltroServicio}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los servicios</SelectItem>
                      {servicios.map((servicio) => (
                        <SelectItem key={servicio} value={servicio}>
                          {servicio}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Ordenar por</label>
                  <Select value={ordenar} onValueChange={setOrdenar}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recientes">Más recientes</SelectItem>
                      <SelectItem value="antiguos">Más antiguos</SelectItem>
                      <SelectItem value="rating-alto">Mayor calificación</SelectItem>
                      <SelectItem value="rating-bajo">Menor calificación</SelectItem>
                      <SelectItem value="utiles">Más útiles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Reseñas ({resenasFiltradas.length})</h2>
              <Button>
                <Star className="h-4 w-4 mr-2" />
                Escribir Reseña
              </Button>
            </div>

            <div className="space-y-6">
              {resenasFiltradas.map((resena) => (
                <Card key={resena.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium">{resena.cliente}</span>
                          <Badge variant="outline" className="text-xs">
                            {resena.servicio}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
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
                          <span className="text-sm text-muted-foreground">
                            {format(new Date(resena.fecha), "d 'de' MMMM, yyyy", { locale: es })}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">Vehículo: {resena.vehiculo}</p>
                      </div>
                      {resena.recomendaria && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Recomendado
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground leading-relaxed">{resena.comentario}</p>

                    {resena.respuestaTaller && (
                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <MessageCircle className="h-4 w-4 text-primary" />
                          <span className="font-medium text-primary">Respuesta del taller</span>
                          <span className="text-sm text-muted-foreground">
                            {format(new Date(resena.respuestaTaller.fecha), "d 'de' MMMM, yyyy", { locale: es })}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{resena.respuestaTaller.mensaje}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t">
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        Útil ({resena.util})
                      </Button>
                      <span className="text-xs text-muted-foreground">¿Te resultó útil esta reseña?</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {resenasFiltradas.length === 0 && (
              <div className="text-center py-12">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-medium text-foreground mb-2">No hay reseñas</h3>
                <p className="text-muted-foreground mb-4">
                  No se encontraron reseñas que coincidan con los filtros seleccionados
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFiltroRating("all")
                    setFiltroServicio("all")
                  }}
                >
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
