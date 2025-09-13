"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Calendar, Star, Users, Clock, CheckCircle, AlertTriangle, Wrench } from "lucide-react"

export default function TallerNotificationsPage() {
  const [notifications] = useState([
    {
      id: 1,
      type: "booking",
      title: "Nueva Reserva",
      message: "José M. ha reservado una cita para su Ferrari 488 GTB",
      time: "Hace 30 min",
      read: false,
      icon: Calendar,
      color: "text-green-500",
    },
    {
      id: 2,
      type: "review",
      title: "Nueva Reseña",
      message: "Laura R. ha dejado una reseña de 5 estrellas",
      time: "Hace 2 horas",
      read: false,
      icon: Star,
      color: "text-yellow-500",
    },
    {
      id: 3,
      type: "cancellation",
      title: "Cita Cancelada",
      message: "Carlos T. ha cancelado su cita del viernes",
      time: "Hace 1 día",
      read: true,
      icon: AlertTriangle,
      color: "text-red-500",
    },
    {
      id: 4,
      type: "reminder",
      title: "Recordatorio",
      message: "Tienes 3 citas programadas para mañana",
      time: "Hace 1 día",
      read: true,
      icon: Clock,
      color: "text-blue-500",
    },
  ])

  const stats = [
    {
      title: "Citas Hoy",
      value: "8",
      icon: Calendar,
      color: "text-blue-500",
    },
    {
      title: "Nuevas Reservas",
      value: "12",
      icon: Users,
      color: "text-green-500",
    },
    {
      title: "Reseñas Pendientes",
      value: "3",
      icon: Star,
      color: "text-yellow-500",
    },
    {
      title: "Servicios Completados",
      value: "45",
      icon: CheckCircle,
      color: "text-purple-500",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wrench className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">TalleresVIP Red</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/taller/dashboard" className="text-foreground hover:text-primary transition-colors">
              Dashboard
            </a>
            <a href="/taller/citas" className="text-foreground hover:text-primary transition-colors">
              Citas
            </a>
            <a href="/taller/perfil" className="text-foreground hover:text-primary transition-colors">
              Perfil
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Centro de Notificaciones</h1>
            <p className="text-muted-foreground">Gestiona las notificaciones de tu taller</p>
          </div>
          <Badge variant="secondary" className="flex items-center space-x-1">
            <Bell className="h-4 w-4" />
            <span>2 sin leer</span>
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
            <TabsTrigger value="alerts">Alertas del Sistema</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-4">
            {notifications.map((notification) => {
              const IconComponent = notification.icon
              return (
                <Card
                  key={notification.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    !notification.read ? "border-primary/50 bg-primary/5" : ""
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-2 rounded-full bg-muted ${notification.color}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3
                            className={`font-semibold ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                          >
                            {notification.title}
                          </h3>
                          <span className="text-sm text-muted-foreground">{notification.time}</span>
                        </div>
                        <p className="text-muted-foreground">{notification.message}</p>
                        {!notification.read && <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Alertas del Sistema</CardTitle>
                <CardDescription>Configuraciones y alertas importantes para tu taller</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <div>
                      <h4 className="font-medium text-yellow-800">Perfil Incompleto</h4>
                      <p className="text-sm text-yellow-600">Completa tu perfil para aparecer en más búsquedas</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Completar
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-blue-600" />
                    <div>
                      <h4 className="font-medium text-blue-800">Nuevas Funciones</h4>
                      <p className="text-sm text-blue-600">Descubre las nuevas herramientas de gestión</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <h4 className="font-medium text-green-800">Verificación Completa</h4>
                      <p className="text-sm text-green-600">Tu taller está completamente verificado</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Verificado
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
