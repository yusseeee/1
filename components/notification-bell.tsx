"use client"

import { useState } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function NotificationBell() {
  const [notifications] = useState([
    {
      id: 1,
      title: "Recordatorio de Cita",
      message: "Tu cita es mañana a las 10:00 AM",
      time: "2h",
      read: false,
    },
    {
      id: 2,
      title: "Reserva Confirmada",
      message: "Tu reserva ha sido confirmada",
      time: "1d",
      read: false,
    },
    {
      id: 3,
      title: "Nueva Reseña",
      message: "El taller ha respondido a tu reseña",
      time: "2d",
      read: true,
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          Notificaciones
          <Badge variant="secondary">{unreadCount} nuevas</Badge>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.slice(0, 3).map((notification) => (
          <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-4">
            <div className="flex items-center justify-between w-full mb-1">
              <span
                className={`font-medium text-sm ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
              >
                {notification.title}
              </span>
              <span className="text-xs text-muted-foreground">{notification.time}</span>
            </div>
            <p className="text-xs text-muted-foreground">{notification.message}</p>
            {!notification.read && <div className="w-2 h-2 bg-primary rounded-full mt-1"></div>}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href="/notificaciones" className="w-full text-center">
            Ver todas las notificaciones
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
