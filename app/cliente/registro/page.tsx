"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Wrench, User, Car } from "lucide-react"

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

export default function ClienteRegistro() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Información personal
    nombre: "",
    apellidos: "",
    email: "",
    telefono: "",
    password: "",
    confirmPassword: "",

    // Información del vehículo (opcional)
    tieneCoche: false,
    marca: "",
    modelo: "",
    año: "",
    matricula: "",

    // Términos
    aceptaTerminos: false,
    aceptaMarketing: false,
  })

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de registro
    window.location.href = "/cliente/dashboard"
  }

  const isStep1Valid = () => {
    return (
      formData.nombre &&
      formData.apellidos &&
      formData.email &&
      formData.telefono &&
      formData.password &&
      formData.password === formData.confirmPassword
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Wrench className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">TalleresVIP Red</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Crear Cuenta</h1>
            <p className="text-muted-foreground">Únete a la comunidad de propietarios de vehículos deportivos</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            {[
              { num: 1, title: "Información Personal" },
              { num: 2, title: "Tu Vehículo" },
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
                {index < 1 && <div className="w-8 h-px bg-border mx-4" />}
              </div>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {step === 1 ? <User className="h-5 w-5 mr-2" /> : <Car className="h-5 w-5 mr-2" />}
                {step === 1 && "Información Personal"}
                {step === 2 && "Tu Vehículo (Opcional)"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Completa tus datos personales"}
                {step === 2 && "Agrega información de tu vehículo para una mejor experiencia"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Información Personal */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nombre">Nombre *</Label>
                        <Input
                          id="nombre"
                          value={formData.nombre}
                          onChange={(e) => handleInputChange("nombre", e.target.value)}
                          placeholder="José"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="apellidos">Apellidos *</Label>
                        <Input
                          id="apellidos"
                          value={formData.apellidos}
                          onChange={(e) => handleInputChange("apellidos", e.target.value)}
                          placeholder="García López"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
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
                      </div>
                      <div>
                        <Label htmlFor="telefono">Teléfono *</Label>
                        <Input
                          id="telefono"
                          value={formData.telefono}
                          onChange={(e) => handleInputChange("telefono", e.target.value)}
                          placeholder="+34 600 000 000"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="password">Contraseña *</Label>
                        <Input
                          id="password"
                          type="password"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          placeholder="Mínimo 8 caracteres"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">Confirmar Contraseña *</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          placeholder="Repite la contraseña"
                          required
                        />
                      </div>
                    </div>

                    {formData.password !== formData.confirmPassword && formData.confirmPassword && (
                      <p className="text-sm text-red-600">Las contraseñas no coinciden</p>
                    )}
                  </div>
                )}

                {/* Step 2: Información del Vehículo */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="tieneCoche"
                        checked={formData.tieneCoche}
                        onCheckedChange={(checked) => handleInputChange("tieneCoche", checked)}
                      />
                      <Label htmlFor="tieneCoche">Quiero agregar información de mi vehículo ahora</Label>
                    </div>

                    {formData.tieneCoche && (
                      <>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="marca">Marca</Label>
                            <Select value={formData.marca} onValueChange={(value) => handleInputChange("marca", value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona la marca" />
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
                            <Label htmlFor="modelo">Modelo</Label>
                            <Input
                              id="modelo"
                              value={formData.modelo}
                              onChange={(e) => handleInputChange("modelo", e.target.value)}
                              placeholder="Ej: 488 GTB"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="año">Año</Label>
                            <Input
                              id="año"
                              value={formData.año}
                              onChange={(e) => handleInputChange("año", e.target.value)}
                              placeholder="2020"
                            />
                          </div>
                          <div>
                            <Label htmlFor="matricula">Matrícula</Label>
                            <Input
                              id="matricula"
                              value={formData.matricula}
                              onChange={(e) => handleInputChange("matricula", e.target.value)}
                              placeholder="1234 ABC"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="space-y-4 pt-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="terminos"
                          checked={formData.aceptaTerminos}
                          onCheckedChange={(checked) => handleInputChange("aceptaTerminos", checked)}
                        />
                        <Label htmlFor="terminos" className="text-sm">
                          Acepto los{" "}
                          <a href="#" className="text-primary hover:underline">
                            términos y condiciones
                          </a>{" "}
                          *
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="marketing"
                          checked={formData.aceptaMarketing}
                          onCheckedChange={(checked) => handleInputChange("aceptaMarketing", checked)}
                        />
                        <Label htmlFor="marketing" className="text-sm">
                          Acepto recibir ofertas y novedades por email
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                      Anterior
                    </Button>
                  )}

                  {step < 2 ? (
                    <Button
                      type="button"
                      onClick={() => setStep(step + 1)}
                      disabled={!isStep1Valid()}
                      className="ml-auto"
                    >
                      Siguiente
                    </Button>
                  ) : (
                    <Button type="submit" disabled={!formData.aceptaTerminos} className="ml-auto">
                      Crear Cuenta
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <a href="/cliente/login" className="text-primary hover:underline">
                Inicia sesión aquí
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
