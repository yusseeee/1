"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import {
  Wrench,
  Car,
  CalendarIcon,
  Star,
  Clock,
  Edit,
  Plus,
  Eye,
  CheckCircle,
  AlertCircle,
  FileText,
  Settings,
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

const clienteData = {
  id: 1,
  nombre: "José Miguel Rodríguez",
  email: "jose.rodriguez@email.com",
  telefono: "+34 600 123 456",
  fechaRegistro: "2023-06-15",
  avatar: "/placeholder.svg?height=100&width=100",
}

const vehiculos = [
  {
    id: 1,
    marca: "Ferrari",
    modelo: "488 GTB",
    año: 2020,
    color: "Rojo Corsa",
    matricula: "1234 ABC",
    imagen: "/ferrari-488-gtb-red.jpg",
    proximoMantenimiento: "2024-03-15",
  },
  {
    id: 2,
    marca: "Porsche",
    modelo: "911 Turbo S",
    año: 2022,
    color: "Negro Jet",
    matricula: "5678 DEF",
    imagen: "/porsche-911-turbo-s-black.jpg",
    proximoMantenimiento: "2024-04-20",
  },
]

const historialServicios = [
  {
    id: 1,
    fecha: "2024-01-15",
    taller: "Taller Elegance",
    servicio: "Mantenimiento Básico",
    vehiculo: "Ferrari 488 GTB",
    estado: "completado",
    precio: "150€",
    valorado: true,
    valoracion: 5,
    proximaCita: null,
    factura: "FAC-2024-001",
  },
  {
    id: 2,
    fecha: "2024-01-10",
    taller: "SpeedGarage",
    servicio: "Diagnóstico Completo",
    vehiculo: "Porsche 911 Turbo S",
    estado: "completado",
    precio: "80€",
    valorado: false,
    valoracion: null,
    proximaCita: null,
    factura: "FAC-2024-002",
  },
  {
    id: 3,
    fecha: "2024-02-20",
    taller: "Taller Elegance",
    servicio: "Cambio de Aceite",
    vehiculo: "Ferrari 488 GTB",
    estado: "programado",
    precio: "60€",
    valorado: false,
    valoracion: null,
    proximaCita: "2024-02-20 10:00",
    factura: null,
  },
]

const estadisticas = {
  totalServicios: 15,
  totalGastado: "2,340€",
  tallerFavorito: "Taller Elegance",
  vehiculoMasServido: "Ferrari 488 GTB",
  proximasCitas: 2,
  valoracionesPendientes: 1,
}

export default function ClienteDashboard() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [editingProfile, setEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState(clienteData)

  const serviciosCompletados = historialServicios.filter((s) => s.estado === "completado")
  const serviciosProgramados = historialServicios.filter((s) => s.estado === "programado")
  const valoracionesPendientes = serviciosCompletados.filter((s) => !s.valorado)

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "completado":
        return "bg-green-100 text-green-800"
      case "programado":
        return "bg-blue-100 text-blue-800"
      case "cancelado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case "completado":
        return <CheckCircle className="h-4 w-4" />
      case "programado":
        return <Clock className="h-4 w-4" />
      case "cancelado":
        return <AlertCircle className="h-4 w-4" />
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
              Mi Cuenta
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Bienvenido, {clienteData.nombre.split(" ")[0]}</span>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Configuración
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Mi Dashboard</h1>
          <p className="text-muted-foreground">Gestiona tus vehículos, citas y servicios</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="vehicles">Mis Vehículos</TabsTrigger>
            <TabsTrigger value="appointments">Citas</TabsTrigger>
            <TabsTrigger value="history">Historial</TabsTrigger>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Próximas Citas</CardTitle>
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.proximasCitas}</div>
                  <p className="text-xs text-muted-foreground">En los próximos 30 días</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Servicios</CardTitle>
                  <Wrench className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.totalServicios}</div>
                  <p className="text-xs text-muted-foreground">Servicios completados</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Gastado</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.totalGastado}</div>
                  <p className="text-xs text-muted-foreground">En servicios este año</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Valoraciones</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{estadisticas.valoracionesPendientes}</div>
                  <p className="text-xs text-muted-foreground">Pendientes de valorar</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Actividad Reciente</CardTitle>
                    <CardDescription>Tus últimos servicios y citas</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {historialServicios.slice(0, 3).map((servicio) => (
                        <div key={servicio.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-sm font-medium">{format(new Date(servicio.fecha), "dd/MM")}</div>
                              <div className="text-xs text-muted-foreground">
                                {format(new Date(servicio.fecha), "yyyy")}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium">{servicio.servicio}</div>
                              <div className="text-sm text-muted-foreground">{servicio.vehiculo}</div>
                              <div className="text-sm text-primary">{servicio.taller}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getEstadoColor(servicio.estado)}>
                              {getEstadoIcon(servicio.estado)}
                              <span className="ml-1 capitalize">{servicio.estado}</span>
                            </Badge>
                            <span className="font-medium text-primary">{servicio.precio}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Acciones Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start">
                      <Plus className="h-4 w-4 mr-2" />
                      Reservar Nueva Cita
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Car className="h-4 w-4 mr-2" />
                      Agregar Vehículo
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Star className="h-4 w-4 mr-2" />
                      Valorar Servicio
                    </Button>
                  </CardContent>
                </Card>

                {valoracionesPendientes.length > 0 && (
                  <Card className="bg-yellow-50 border-yellow-200">
                    <CardHeader>
                      <CardTitle className="text-yellow-800">Valoraciones Pendientes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-yellow-700 mb-3">
                        Tienes {valoracionesPendientes.length} servicio(s) pendiente(s) de valorar
                      </p>
                      <Button size="sm" className="w-full">
                        Valorar Ahora
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Vehicles Tab */}
          <TabsContent value="vehicles" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Mis Vehículos</h2>
                <p className="text-muted-foreground">Gestiona la información de tus vehículos</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Vehículo
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {vehiculos.map((vehiculo) => (
                <Card key={vehiculo.id}>
                  <CardHeader>
                    <div className="aspect-video overflow-hidden rounded-lg mb-4">
                      <img
                        src={vehiculo.imagen || "/placeholder.svg"}
                        alt={`${vehiculo.marca} ${vehiculo.modelo}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">
                        {vehiculo.marca} {vehiculo.modelo}
                      </CardTitle>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Año:</span>
                        <div className="font-medium">{vehiculo.año}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Color:</span>
                        <div className="font-medium">{vehiculo.color}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Matrícula:</span>
                        <div className="font-medium">{vehiculo.matricula}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Próximo Mantenimiento:</span>
                        <div className="font-medium text-primary">
                          {format(new Date(vehiculo.proximoMantenimiento), "dd/MM/yyyy")}
                        </div>
                      </div>
                    </div>
                    <Button className="w-full" size="sm">
                      Reservar Mantenimiento
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Mis Citas</h2>
                <p className="text-muted-foreground">Gestiona tus citas programadas</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Cita
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Citas Programadas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {serviciosProgramados.length > 0 ? (
                      <div className="space-y-4">
                        {serviciosProgramados.map((cita) => (
                          <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="text-center">
                                <div className="text-lg font-bold">{format(new Date(cita.fecha), "dd")}</div>
                                <div className="text-sm text-muted-foreground">
                                  {format(new Date(cita.fecha), "MMM", { locale: es })}
                                </div>
                              </div>
                              <div>
                                <div className="font-medium">{cita.servicio}</div>
                                <div className="text-sm text-muted-foreground">{cita.vehiculo}</div>
                                <div className="text-sm text-primary">{cita.taller}</div>
                                {cita.proximaCita && (
                                  <div className="text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3 inline mr-1" />
                                    {cita.proximaCita.split(" ")[1]}
                                  </div>
                                )}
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
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">No tienes citas programadas</div>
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

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Historial de Servicios</h2>
              <p className="text-muted-foreground">Todos tus servicios completados</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Servicios Completados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviciosCompletados.map((servicio) => (
                    <div key={servicio.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-sm font-medium">{format(new Date(servicio.fecha), "dd/MM/yyyy")}</div>
                        </div>
                        <div>
                          <div className="font-medium">{servicio.servicio}</div>
                          <div className="text-sm text-muted-foreground">{servicio.vehiculo}</div>
                          <div className="text-sm text-primary">{servicio.taller}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-medium text-primary">{servicio.precio}</div>
                          {servicio.factura && <div className="text-xs text-muted-foreground">{servicio.factura}</div>}
                        </div>
                        {servicio.valorado ? (
                          <div className="flex items-center space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= (servicio.valoracion || 0)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        ) : (
                          <Button variant="outline" size="sm">
                            <Star className="h-4 w-4 mr-1" />
                            Valorar
                          </Button>
                        )}
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Mi Perfil</h2>
                <p className="text-muted-foreground">Actualiza tu información personal</p>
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
                    <CardTitle>Información Personal</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-4 mb-6">
                      <img
                        src={profileData.avatar || "/placeholder.svg"}
                        alt="Avatar"
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      {editingProfile && (
                        <Button variant="outline" size="sm">
                          Cambiar Foto
                        </Button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nombre">Nombre Completo</Label>
                        <Input
                          id="nombre"
                          value={profileData.nombre}
                          disabled={!editingProfile}
                          onChange={(e) => setProfileData({ ...profileData, nombre: e.target.value })}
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
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input
                        id="telefono"
                        value={profileData.telefono}
                        disabled={!editingProfile}
                        onChange={(e) => setProfileData({ ...profileData, telefono: e.target.value })}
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
                  <CardTitle>Estadísticas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Miembro desde:</span>
                    <div className="font-medium">
                      {format(new Date(profileData.fechaRegistro), "MMMM yyyy", { locale: es })}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Taller favorito:</span>
                    <div className="font-medium">{estadisticas.tallerFavorito}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Vehículo más servido:</span>
                    <div className="font-medium">{estadisticas.vehiculoMasServido}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Total servicios:</span>
                    <div className="font-medium">{estadisticas.totalServicios}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
