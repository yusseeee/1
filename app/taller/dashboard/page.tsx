"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import {
  Wrench,
  CalendarIcon,
  Users,
  TrendingUp,
  Star,
  Clock,
  MapPin,
  Phone,
  Edit,
  Plus,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

const tallerData = {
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
  description: "Taller especializado en vehículos deportivos de alta gama con más de 20 años de experiencia.",
  image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
}

const citas = [
  {
    id: 1,
    cliente: "José M.",
    vehiculo: "Ferrari 488 GTB",
    servicio: "Mantenimiento Básico",
    fecha: "2024-01-15",
    hora: "10:00",
    estado: "confirmada",
    telefono: "+34 600 123 456",
    email: "jose@email.com",
    comentarios: "Revisión completa antes de viaje largo",
  },
  {
    id: 2,
    cliente: "Laura R.",
    vehiculo: "Lamborghini Huracán",
    servicio: "Diagnóstico Completo",
    fecha: "2024-01-15",
    hora: "14:00",
    estado: "pendiente",
    telefono: "+34 600 789 012",
    email: "laura@email.com",
    comentarios: "Ruido extraño en el motor",
  },
  {
    id: 3,
    cliente: "Carlos T.",
    vehiculo: "Ferrari F8 Tributo",
    servicio: "Cambio de Aceite",
    fecha: "2024-01-16",
    hora: "09:00",
    estado: "completada",
    telefono: "+34 600 345 678",
    email: "carlos@email.com",
    comentarios: "",
  },
]

const servicios = [
  { id: 1, name: "Mantenimiento Básico", duration: "2h", price: "150€", active: true },
  { id: 2, name: "Diagnóstico Completo", duration: "1h", price: "80€", active: true },
  { id: 3, name: "Reparación Motor", duration: "4h", price: "400€", active: true },
  { id: 4, name: "Cambio de Aceite", duration: "30min", price: "60€", active: true },
]

const estadisticas = {
  citasHoy: 3,
  citasSemana: 12,
  citasMes: 48,
  ingresosMes: "€2,840",
  clientesRecurrentes: 23,
  valoracionPromedio: 4.9,
}

export default function TallerDashboard() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [editingProfile, setEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState(tallerData)
  const [editingService, setEditingService] = useState<number | null>(null)

  const citasDelDia = citas.filter((cita) => cita.fecha === format(selectedDate, "yyyy-MM-dd"))

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "confirmada":
        return "bg-green-100 text-green-800"
      case "pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "completada":
        return "bg-blue-100 text-blue-800"
      case "cancelada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case "confirmada":
        return <CheckCircle className="h-4 w-4" />
      case "pendiente":
        return <AlertCircle className="h-4 w-4" />
      case "completada":
        return <CheckCircle className="h-4 w-4" />
      case "cancelada":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wrench className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">TalleresVIP Red</span>
            <Badge variant="secondary" className="ml-4">
              Panel de Taller
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Bienvenido, {tallerData.name}</span>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Ver Perfil Público
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard del Taller</h1>
          <p className="text-muted-foreground">Gestiona tu taller, citas y servicios desde un solo lugar</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="appointments">Citas</TabsTrigger>
            <TabsTrigger value="services">Servicios</TabsTrigger>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="analytics">Estadísticas</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Citas Hoy</CardTitle>
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.citasHoy}</div>
                  <p className="text-xs text-muted-foreground">+2 desde ayer</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Esta Semana</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.citasSemana}</div>
                  <p className="text-xs text-muted-foreground">+8% vs semana anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ingresos del Mes</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.ingresosMes}</div>
                  <p className="text-xs text-muted-foreground">+12% vs mes anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Valoración</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.valoracionPromedio}</div>
                  <p className="text-xs text-muted-foreground">Basado en {tallerData.reviews} reseñas</p>
                </CardContent>
              </Card>
            </div>

            {/* Today's Appointments */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Citas de Hoy</CardTitle>
                    <CardDescription>
                      {format(selectedDate, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {citasDelDia.length > 0 ? (
                      <div className="space-y-4">
                        {citasDelDia.map((cita) => (
                          <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">{cita.hora}</div>
                                <div className="text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3 inline mr-1" />
                                  2h
                                </div>
                              </div>
                              <div>
                                <div className="font-medium">{cita.cliente}</div>
                                <div className="text-sm text-muted-foreground">{cita.vehiculo}</div>
                                <div className="text-sm text-primary">{cita.servicio}</div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className={getEstadoColor(cita.estado)}>
                                {getEstadoIcon(cita.estado)}
                                <span className="ml-1 capitalize">{cita.estado}</span>
                              </Badge>
                              <Button variant="outline" size="sm">
                                Ver Detalles
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">No hay citas programadas para hoy</div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Calendario</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    locale={es}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestión de Citas</h2>
                <p className="text-muted-foreground">Administra todas las citas de tu taller</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Cita
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Todas las Citas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {citas.map((cita) => (
                    <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">{format(new Date(cita.fecha), "dd/MM")}</div>
                          <div className="text-lg font-bold">{cita.hora}</div>
                        </div>
                        <div>
                          <div className="font-medium">{cita.cliente}</div>
                          <div className="text-sm text-muted-foreground">{cita.vehiculo}</div>
                          <div className="text-sm text-primary">{cita.servicio}</div>
                          <div className="flex items-center text-xs text-muted-foreground mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {cita.telefono}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getEstadoColor(cita.estado)}>
                          {getEstadoIcon(cita.estado)}
                          <span className="ml-1 capitalize">{cita.estado}</span>
                        </Badge>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestión de Servicios</h2>
                <p className="text-muted-foreground">Configura los servicios que ofreces</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Servicio
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {servicios.map((servicio) => (
                <Card key={servicio.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{servicio.name}</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Badge variant={servicio.active ? "default" : "secondary"}>
                          {servicio.active ? "Activo" : "Inactivo"}
                        </Badge>
                        <Button variant="outline" size="sm" onClick={() => setEditingService(servicio.id)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duración:</span>
                        <span className="font-medium">{servicio.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Precio:</span>
                        <span className="font-medium text-primary">{servicio.price}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Perfil del Taller</h2>
                <p className="text-muted-foreground">Actualiza la información de tu taller</p>
              </div>
              <Button onClick={() => setEditingProfile(!editingProfile)}>
                <Edit className="h-4 w-4 mr-2" />
                {editingProfile ? "Cancelar" : "Editar Perfil"}
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Información General</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nombre del Taller</Label>
                        <Input
                          id="name"
                          value={profileData.name}
                          disabled={!editingProfile}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="specialty">Especialidad</Label>
                        <Input
                          id="specialty"
                          value={profileData.specialty}
                          disabled={!editingProfile}
                          onChange={(e) => setProfileData({ ...profileData, specialty: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description">Descripción</Label>
                      <Textarea
                        id="description"
                        value={profileData.description}
                        disabled={!editingProfile}
                        onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          disabled={!editingProfile}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          value={profileData.email}
                          disabled={!editingProfile}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Dirección</Label>
                      <Input
                        id="address"
                        value={profileData.address}
                        disabled={!editingProfile}
                        onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      />
                    </div>

                    {editingProfile && (
                      <div className="flex space-x-2">
                        <Button>Guardar Cambios</Button>
                        <Button variant="outline" onClick={() => setEditingProfile(false)}>
                          Cancelar
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <Card className="h-fit">
                <CardHeader>
                  <CardTitle>Vista Previa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="aspect-video overflow-hidden rounded-lg">
                      <img
                        src={profileData.image || "/placeholder.svg"}
                        alt={profileData.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{profileData.name}</h3>
                      <div className="flex items-center space-x-1 mb-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{profileData.rating}</span>
                        <span className="text-sm text-muted-foreground">({profileData.reviews})</span>
                      </div>
                      <Badge variant="secondary">{profileData.specialty}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground mt-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {profileData.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Estadísticas del Negocio</h2>
              <p className="text-muted-foreground">Analiza el rendimiento de tu taller</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Citas por Mes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{estadisticas.citasMes}</div>
                  <p className="text-sm text-muted-foreground">+15% vs mes anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Clientes Recurrentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{estadisticas.clientesRecurrentes}</div>
                  <p className="text-sm text-muted-foreground">48% del total de clientes</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ingresos Mensuales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{estadisticas.ingresosMes}</div>
                  <p className="text-sm text-muted-foreground">Promedio por cita: €59</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Servicios Más Solicitados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {servicios.map((servicio, index) => (
                    <div key={servicio.id} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{servicio.name}</div>
                        <div className="text-sm text-muted-foreground">{servicio.price}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{Math.floor(Math.random() * 20) + 5} citas</div>
                        <div className="text-sm text-muted-foreground">Este mes</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
