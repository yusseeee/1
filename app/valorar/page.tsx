"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Star, Wrench, CheckCircle, ArrowLeft } from "lucide-react"

const taller = {
  id: 1,
  name: "Taller Elegance",
  specialty: "Ferrari & Lamborghini",
  location: "Madrid Centro",
  image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
}

const cita = {
  id: 1,
  servicio: "Mantenimiento Básico",
  fecha: "15 de Enero, 2024",
  vehiculo: "Ferrari 488 GTB",
  precio: "150€",
}

export default function ValorarPage() {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    comentario: "",
    recomendaria: true,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí se enviaría la valoración al backend
    setSubmitted(true)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isFormValid = () => {
    return rating > 0 && formData.nombre && formData.email && formData.comentario
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wrench className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">TalleresVIP Red</span>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-4xl font-bold text-foreground mb-4">¡Gracias por tu Valoración!</h1>
              <p className="text-xl text-muted-foreground">
                Tu reseña ha sido enviada y será publicada tras su revisión
              </p>
            </div>

            <Card className="text-left">
              <CardHeader>
                <CardTitle>Resumen de tu Valoración</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Taller:</span>
                  <span className="font-medium">{taller.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Servicio:</span>
                  <span className="font-medium">{cita.servicio}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Valoración:</span>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                    <span className="ml-2 font-medium">{rating}/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4 mt-8">
              <Button onClick={() => (window.location.href = "/")} className="flex-1">
                Volver al Inicio
              </Button>
              <Button variant="outline" onClick={() => (window.location.href = "/talleres")} className="flex-1">
                Buscar Más Talleres
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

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
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Valorar Servicio</h1>
            <p className="text-muted-foreground">Comparte tu experiencia para ayudar a otros clientes</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Tu Valoración</CardTitle>
                  <CardDescription>Califica tu experiencia con {taller.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Rating Stars */}
                    <div className="text-center">
                      <Label className="text-base font-medium mb-4 block">¿Cómo calificarías el servicio?</Label>
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className="focus:outline-none"
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(star)}
                          >
                            <Star
                              className={`h-8 w-8 transition-colors ${
                                star <= (hoverRating || rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300 hover:text-yellow-200"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {rating === 0 && "Selecciona una calificación"}
                        {rating === 1 && "Muy malo"}
                        {rating === 2 && "Malo"}
                        {rating === 3 && "Regular"}
                        {rating === 4 && "Bueno"}
                        {rating === 5 && "Excelente"}
                      </p>
                    </div>

                    {/* Personal Info */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nombre">Tu Nombre *</Label>
                        <Input
                          id="nombre"
                          value={formData.nombre}
                          onChange={(e) => handleInputChange("nombre", e.target.value)}
                          placeholder="José M."
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="tu@email.com"
                          required
                        />
                        <p className="text-xs text-muted-foreground mt-1">No será publicado, solo para verificación</p>
                      </div>
                    </div>

                    {/* Comment */}
                    <div>
                      <Label htmlFor="comentario">Tu Experiencia *</Label>
                      <Textarea
                        id="comentario"
                        value={formData.comentario}
                        onChange={(e) => handleInputChange("comentario", e.target.value)}
                        placeholder="Describe tu experiencia con el taller, la calidad del servicio, atención al cliente, etc."
                        rows={4}
                        required
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Mínimo 50 caracteres ({formData.comentario.length}/50)
                      </p>
                    </div>

                    {/* Recommendation */}
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="recomendaria"
                        checked={formData.recomendaria}
                        onChange={(e) => handleInputChange("recomendaria", e.target.checked)}
                        className="rounded"
                      />
                      <Label htmlFor="recomendaria">
                        Recomendaría este taller a otros propietarios de vehículos deportivos
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={!isFormValid() || formData.comentario.length < 50}
                    >
                      Enviar Valoración
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Service Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Detalles del Servicio</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video overflow-hidden rounded-lg">
                    <img
                      src={taller.image || "/placeholder.svg"}
                      alt={taller.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{taller.name}</h3>
                    <Badge variant="secondary" className="mt-1">
                      {taller.specialty}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-2">{taller.location}</p>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Servicio:</span>
                      <span className="font-medium">{cita.servicio}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span className="font-medium">{cita.fecha}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vehículo:</span>
                      <span className="font-medium">{cita.vehiculo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Precio:</span>
                      <span className="font-medium text-primary">{cita.precio}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Star className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-medium text-blue-900 mb-2">Tu Opinión Importa</h4>
                    <p className="text-sm text-blue-700">
                      Las valoraciones honestas ayudan a otros clientes a tomar mejores decisiones y a los talleres a
                      mejorar sus servicios.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
