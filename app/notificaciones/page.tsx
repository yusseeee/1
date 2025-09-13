"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Calendar, Star, Wrench, CheckCircle, AlertCircle, Settings } from "lucide-react"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "reminder",
      title: "Recordatorio de Cita",
      message: "Tu cita en Taller Elegance es mañana a las 10:00 AM",
      time: "Hace 2 horas",
      read: false,
      icon: Calendar,
      color: "text-blue-500",
    },
    {
      id: 2,
      type: "confirmation",
      title: "Reserva Confirmada",
      message: "Tu reserva #12345 ha sido confirmada por SpeedGarage",
      time: "Hace 1 día",
      read: false,
      icon: CheckCircle,
      color: "text-green-500",
    },
    {
      id: 3,
      type: "review",
      title: "Nueva Reseña",
      message: "MotorSport Pro ha respondido a tu reseña",
      time: "Hace 2 días",
      read: true,
      icon: Star,
      color: "text-yellow-500",
    },
    {
      id: 4,
      type: "maintenance",
      title: "Mantenimiento Preventivo",
      message: "Es hora del mantenimiento de tu Ferrari 488 GTB",
      time: "Hace 3 días",
      read: true,
      icon: Wrench,
      color: "text-orange-500",
    },
    {
      id: 5,
      type: "alert",
      title: "Cambio de Horario",
      message: "Taller Performance ha modificado el horario de tu cita",
      time: "Hace 1 semana",
      read: true,
      icon: AlertCircle,
      color: "text-red-500",
    },
  ])

  const [settings, setSettings] = useState({
    emailReminders: true,
    smsReminders: false,
    pushNotifications: true,
    maintenanceAlerts: true,
    reviewNotifications: true,
    promotionalEmails: false,
  })

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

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
            <a href="/" className="text-foreground hover:text-primary transition-colors">
              Inicio
            </a>
            <a href="/talleres" className="text-foreground hover:text-primary transition-colors">
              Talleres
            </a>
            <a href="/cliente/dashboard" className="text-foreground hover:text-primary transition-colors">
              Mi Cuenta
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Centro de Notificaciones</h1>
            <p className="text-muted-foreground">Gestiona tus notificaciones y recordatorios</p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Bell className="h-4 w-4" />
              <span>{unreadCount} sin leer</span>
            </Badge>
            <Button onClick={markAllAsRead} variant="outline">
              Marcar todas como leídas
            </Button>
          </div>
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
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
                  onClick={() => markAsRead(notification.id)}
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

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Preferencias de Notificación</span>
                </CardTitle>
                <CardDescription>Configura cómo y cuándo quieres recibir notificaciones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Recordatorios por Email</h4>
                    <p className="text-sm text-muted-foreground">
                      Recibe recordatorios de citas por correo electrónico
                    </p>
                  </div>
                  <Switch
                    checked={settings.emailReminders}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, emailReminders: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Recordatorios por SMS</h4>
                    <p className="text-sm text-muted-foreground">Recibe recordatorios de citas por mensaje de texto</p>
                  </div>
                  <Switch
                    checked={settings.smsReminders}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, smsReminders: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificaciones Push</h4>
                    <p className="text-sm text-muted-foreground">Recibe notificaciones instantáneas en tu navegador</p>
                  </div>
                  <Switch
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, pushNotifications: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Alertas de Mantenimiento</h4>
                    <p className="text-sm text-muted-foreground">
                      Recordatorios automáticos basados en el kilometraje y tiempo
                    </p>
                  </div>
                  <Switch
                    checked={settings.maintenanceAlerts}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, maintenanceAlerts: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notificaciones de Reseñas</h4>
                    <p className="text-sm text-muted-foreground">Cuando los talleres respondan a tus reseñas</p>
                  </div>
                  <Switch
                    checked={settings.reviewNotifications}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, reviewNotifications: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Emails Promocionales</h4>
                    <p className="text-sm text-muted-foreground">Ofertas especiales y promociones de talleres</p>
                  </div>
                  <Switch
                    checked={settings.promotionalEmails}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, promotionalEmails: checked }))}
                  />
                </div>

                <div className="pt-4 border-t">
                  <Button className="w-full">Guardar Configuración</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recordatorios de Mantenimiento</CardTitle>
                <CardDescription>
                  Configura recordatorios automáticos para el mantenimiento de tus vehículos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cambio de Aceite</label>
                    <select className="w-full p-2 border border-border rounded-md bg-background">
                      <option>Cada 10,000 km</option>
                      <option>Cada 15,000 km</option>
                      <option>Cada 6 meses</option>
                      <option>Cada 12 meses</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Revisión General</label>
                    <select className="w-full p-2 border border-border rounded-md bg-background">
                      <option>Cada 20,000 km</option>
                      <option>Cada 30,000 km</option>
                      <option>Cada 12 meses</option>
                      <option>Cada 24 meses</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cambio de Neumáticos</label>
                    <select className="w-full p-2 border border-border rounded-md bg-background">
                      <option>Cada 40,000 km</option>
                      <option>Cada 60,000 km</option>
                      <option>Cada 2 años</option>
                      <option>Cada 3 años</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ITV</label>
                    <select className="w-full p-2 border border-border rounded-md bg-background">
                      <option>30 días antes</option>
                      <option>60 días antes</option>
                      <option>90 días antes</option>
                    </select>
                  </div>
                </div>
                <Button className="w-full mt-4">Actualizar Recordatorios</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
