"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Wrench, CalendarIcon, Clock, MapPin, Star, CheckCircle, ArrowLeft } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

const talleres = [
  {
    id: 1,
    name: "Taller Elegance",
    rating: 4.9,
    reviews: 127,
    specialty: "Ferrari & Lamborghini",
    location: "Madrid Centro",
    phone: "+34 91 123 4567",
    email: "info@tallerelegance.com",
    image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
    services: [
      { name: "Mantenimiento Básico", duration: "2h", price: "150€" },
      { name: "Diagnóstico Completo", duration: "1h", price: "80€" },
      { name: "Reparación Motor", duration: "4h", price: "400€" },
      { name: "Cambio de Aceite", duration: "30min", price: "60€" },
    ],
    horarios: ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"],
  },
]

const marcasVehiculos = [
  "Ferrari",
  "Lamborghini",
  "Porsche",
  "McLaren",
  "Aston Martin",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Jaguar",
  "Lotus",
  "Maserati",
  "Otro",
]

export default function ReservarPage() {
  const [step, setStep] = useState(1)
  const [selectedTaller, setSelectedTaller] = useState(talleres[0])
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    marca: "",
    modelo: "",
    año: "",
    comentarios: "",
  })
  const [reservaConfirmada, setReservaConfirmada] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const confirmarReserva = () => {
    // Aquí se enviaría la reserva al backend
    setReservaConfirmada(true)
    setStep(4)
  }

  const isFormValid = () => {
    return (
      formData.nombre &&
      formData.email &&
      formData.telefono &&
      formData.marca &&
      formData.modelo &&
      selectedDate &&
      selectedTime &&
      selectedService
    )
  }

  if (reservaConfirmada) {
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
              <h1 className="text-4xl font-bold text-foreground mb-4">¡Reserva Confirmada!</h1>
              <p className="text-xl text-muted-foreground">Tu cita ha sido programada exitosamente</p>
            </div>

            <Card className="text-left">
              <CardHeader>
                <CardTitle>Detalles de tu Reserva</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Taller</Label>
                    <p className="font-medium">{selectedTaller.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Servicio</Label>
                    <p className="font-medium">{selectedService}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Fecha</Label>
                    <p className="font-medium">
                      {selectedDate && format(selectedDate, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Hora</Label>
                    <p className="font-medium">{selectedTime}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Vehículo</Label>
                    <p className="font-medium">
                      {formData.marca} {formData.modelo} ({formData.año})
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Cliente</Label>
                    <p className="font-medium">{formData.nombre}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground mb-2">
                    Recibirás una confirmación por email y WhatsApp con todos los detalles.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Número de reserva:</strong> #VIP{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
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
        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { num: 1, title: "Seleccionar Servicio" },
              { num: 2, title: "Elegir Fecha y Hora" },
              { num: 3, title: "Datos del Cliente" },
            ].map((stepItem, index) => (
              <div key={stepItem.num} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    step >= stepItem.num ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {stepItem.num}
                </div>
                <span className={`ml-2 text-sm ${step >= stepItem.num ? "text-foreground" : "text-muted-foreground"}`}>
                  {stepItem.title}
                </span>
                {index < 2 && <div className="w-8 h-px bg-border mx-4" />}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Step 1: Seleccionar Servicio */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground mb-2">Reservar Cita</h1>
                <p className="text-muted-foreground">Selecciona el servicio que necesitas</p>
              </div>

              {/* Taller Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <img
                      src={selectedTaller.image || "/placeholder.svg"}
                      alt={selectedTaller.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{selectedTaller.name}</CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{selectedTaller.rating}</span>
                          <span className="text-sm text-muted-foreground">({selectedTaller.reviews})</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="mt-1">
                        {selectedTaller.specialty}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground mt-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {selectedTaller.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Services */}
              <div className="grid md:grid-cols-2 gap-4">
                {selectedTaller.services.map((service, index) => (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all ${
                      selectedService === service.name ? "ring-2 ring-primary bg-primary/5" : "hover:shadow-md"
                    }`}
                    onClick={() => setSelectedService(service.name)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="outline">{service.price}</Badge>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        Duración: {service.duration}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              <div className="flex justify-end">
                <Button onClick={() => setStep(2)} disabled={!selectedService} className="px-8">
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Seleccionar Fecha y Hora */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground mb-2">Seleccionar Fecha y Hora</h1>
                <p className="text-muted-foreground">Elige cuándo quieres tu cita</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Calendar */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CalendarIcon className="h-5 w-5 mr-2" />
                      Seleccionar Fecha
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                      locale={es}
                      className="rounded-md border"
                    />
                  </CardContent>
                </Card>

                {/* Time Slots */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      Horarios Disponibles
                    </CardTitle>
                    <CardDescription>
                      {selectedDate
                        ? `Horarios para ${format(selectedDate, "EEEE, d 'de' MMMM", { locale: es })}`
                        : "Selecciona una fecha para ver horarios"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {selectedDate ? (
                      <div className="grid grid-cols-2 gap-2">
                        {selectedTaller.horarios.map((hora) => (
                          <Button
                            key={hora}
                            variant={selectedTime === hora ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedTime(hora)}
                            className="justify-center"
                          >
                            {hora}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-center py-8">
                        Selecciona una fecha para ver los horarios disponibles
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Anterior
                </Button>
                <Button onClick={() => setStep(3)} disabled={!selectedDate || !selectedTime} className="px-8">
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Datos del Cliente */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground mb-2">Datos del Cliente</h1>
                <p className="text-muted-foreground">Completa la información para confirmar tu reserva</p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Información Personal</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="nombre">Nombre Completo *</Label>
                          <Input
                            id="nombre"
                            value={formData.nombre}
                            onChange={(e) => handleInputChange("nombre", e.target.value)}
                            placeholder="Tu nombre completo"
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
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="telefono">Teléfono *</Label>
                        <Input
                          id="telefono"
                          value={formData.telefono}
                          onChange={(e) => handleInputChange("telefono", e.target.value)}
                          placeholder="+34 600 000 000"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Información del Vehículo</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="marca">Marca *</Label>
                          <Select value={formData.marca} onValueChange={(value) => handleInputChange("marca", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccionar marca" />
                            </SelectTrigger>
                            <SelectContent>
                              {marcasVehiculos.map((marca) => (
                                <SelectItem key={marca} value={marca}>
                                  {marca}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="modelo">Modelo *</Label>
                          <Input
                            id="modelo"
                            value={formData.modelo}
                            onChange={(e) => handleInputChange("modelo", e.target.value)}
                            placeholder="Ej: 911 Turbo"
                          />
                        </div>
                        <div>
                          <Label htmlFor="año">Año</Label>
                          <Input
                            id="año"
                            value={formData.año}
                            onChange={(e) => handleInputChange("año", e.target.value)}
                            placeholder="2020"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="comentarios">Comentarios Adicionales</Label>
                        <Textarea
                          id="comentarios"
                          value={formData.comentarios}
                          onChange={(e) => handleInputChange("comentarios", e.target.value)}
                          placeholder="Describe cualquier problema específico o solicitud especial..."
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Summary */}
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle>Resumen de Reserva</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Taller</Label>
                      <p className="font-medium">{selectedTaller.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Servicio</Label>
                      <p className="font-medium">{selectedService}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Fecha</Label>
                      <p className="font-medium">
                        {selectedDate && format(selectedDate, "d 'de' MMMM 'de' yyyy", { locale: es })}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Hora</Label>
                      <p className="font-medium">{selectedTime}</p>
                    </div>
                    {formData.marca && formData.modelo && (
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Vehículo</Label>
                        <p className="font-medium">
                          {formData.marca} {formData.modelo}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Anterior
                </Button>
                <Button onClick={confirmarReserva} disabled={!isFormValid()} className="px-8">
                  Confirmar Reserva
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
