"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Shield, CheckCircle, Mail, Phone } from "lucide-react"

export default function VerificacionPendiente() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-4 bg-amber-100 dark:bg-amber-900/20 rounded-full">
                <Clock className="h-12 w-12 text-amber-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Solicitud Enviada</h1>
            <p className="text-muted-foreground">Tu solicitud está siendo revisada por nuestro equipo</p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Proceso de Verificación</span>
              </CardTitle>
              <CardDescription>
                Estamos revisando tu documentación para garantizar la calidad de nuestros servicios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Solicitud Recibida</h4>
                    <p className="text-sm text-muted-foreground">Hemos recibido tu solicitud y documentación</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-amber-100 dark:bg-amber-900/20 rounded-full flex items-center justify-center mt-0.5">
                    <Clock className="h-4 w-4 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Revisión en Proceso</h4>
                    <p className="text-sm text-muted-foreground">
                      Nuestro equipo está verificando tu documentación y credenciales (1-3 días hábiles)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-muted-foreground">Activación del Perfil</h4>
                    <p className="text-sm text-muted-foreground">
                      Una vez aprobado, activaremos tu perfil y podrás comenzar a recibir clientes
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>¿Qué estamos verificando?</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Licencia comercial y documentación legal</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Seguro de responsabilidad civil vigente</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Experiencia y credenciales técnicas</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Referencias comerciales (si se proporcionaron)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Calidad de instalaciones y equipamiento</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>¿Necesitas ayuda?</CardTitle>
              <CardDescription>Si tienes preguntas sobre el proceso de verificación, contáctanos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <Mail className="h-4 w-4" />
                  <span>soporte@talleresvipred.com</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <Phone className="h-4 w-4" />
                  <span>+34 91 123 4567</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Button onClick={() => (window.location.href = "/")}>Volver al Inicio</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
