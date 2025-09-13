"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Wrench, Upload, Shield, CheckCircle } from "lucide-react"

const especialidades = [
  "Ferrari & Lamborghini",
  "Porsche & BMW",
  "Audi & Mercedes",
  "McLaren & Aston Martin",
  "Tuning & Performance",
  "Restauración Clásicos",
  "Todas las marcas",
]

const ciudades = [
  "Madrid",
  "Barcelona",
  "Valencia",
  "Sevilla",
  "Bilbao",
  "Málaga",
  "Zaragoza",
  "Murcia",
  "Palma",
  "Las Palmas",
  "Otra",
]

export default function TallerRegistro() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Información básica
    nombreTaller: "",
    email: "",
    telefono: "",
    password: "",
    confirmPassword: "",

    // Información del taller
    especialidad: "",
    descripcion: "",
    direccion: "",
    ciudad: "",
    codigoPostal: "",
    website: "",

    // Servicios y precios
    servicios: [] as string[],
    horarios: {
      lunes: { abierto: true, inicio: "09:00", fin: "18:00" },
      martes: { abierto: true, inicio: "09:00", fin: "18:00" },
      miercoles: { abierto: true, inicio: "09:00", fin: "18:00" },
      jueves: { abierto: true, inicio: "09:00", fin: "18:00" },
      viernes: { abierto: true, inicio: "09:00", fin: "18:00" },
      sabado: { abierto: true, inicio: "09:00", fin: "14:00" },
      domingo: { abierto: false, inicio: "", fin: "" },
    },

    // Documentación y verificación
    licenciaComercial: null as File | null,
    seguroResponsabilidad: null as File | null,
    certificacionesTecnicas: [] as File[],
    experienciaAnos: "",
    clientesAtendidos: "",
    referenciasComerciales: "",

    // Términos
    aceptaTerminos: false,
    aceptaMarketing: false,
  })

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    window.location.href = "/taller/verificacion-pendiente"
  }

  const isStep1Valid = () => {
    return (
      formData.nombreTaller &&
      formData.email &&
      formData.telefono &&
      formData.password &&
      formData.password === formData.confirmPassword
    )
  }

  const isStep2Valid = () => {
    return formData.especialidad && formData.descripcion && formData.direccion && formData.ciudad
  }

  const isStep3Valid = () => {
    return (
      formData.licenciaComercial &&
      formData.seguroResponsabilidad &&
      formData.experienciaAnos &&
      formData.clientesAtendidos
    )
  }

  const isStep4Valid = () => {
    return formData.aceptaTerminos
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Wrench className="h-8 w-8 text-primary" />
              <a href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
                TalleresVIP Red
              </a>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">¿Crees que tu taller merece estar aquí?</h1>
            <p className="text-muted-foreground">Únete a la red de talleres especializados más exclusiva de España</p>

            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-800 dark:text-blue-200">Proceso de Verificación</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Solo los mejores talleres forman parte de nuestra red. Verificamos cada solicitud para garantizar la
                máxima calidad y confianza.
              </p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {step === 1 && "Información Básica"}
                {step === 2 && "Detalles del Taller"}
                {step === 3 && "Documentación y Verificación"}
                {step === 4 && "Configuración Final"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Completa los datos básicos de tu taller"}
                {step === 2 && "Cuéntanos sobre tu taller y especialidades"}
                {step === 3 && "Sube la documentación requerida para la verificación"}
                {step === 4 && "Configura horarios y finaliza el registro"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Información Básica */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="nombreTaller">Nombre del Taller *</Label>
                      <Input
                        id="nombreTaller"
                        value={formData.nombreTaller}
                        onChange={(e) => handleInputChange("nombreTaller", e.target.value)}
                        placeholder="Ej: Taller Elegance"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="info@tutaller.com"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="telefono">Teléfono *</Label>
                        <Input
                          id="telefono"
                          value={formData.telefono}
                          onChange={(e) => handleInputChange("telefono", e.target.value)}
                          placeholder="+34 91 123 4567"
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
                  </div>
                )}

                {/* Step 2: Detalles del Taller */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="especialidad">Especialidad *</Label>
                      <Select
                        value={formData.especialidad}
                        onValueChange={(value) => handleInputChange("especialidad", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona tu especialidad" />
                        </SelectTrigger>
                        <SelectContent>
                          {especialidades.map((esp) => (
                            <SelectItem key={esp} value={esp}>
                              {esp}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="descripcion">Descripción del Taller *</Label>
                      <Textarea
                        id="descripcion"
                        value={formData.descripcion}
                        onChange={(e) => handleInputChange("descripcion", e.target.value)}
                        placeholder="Describe tu taller, experiencia y servicios..."
                        rows={4}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="direccion">Dirección Completa *</Label>
                      <Input
                        id="direccion"
                        value={formData.direccion}
                        onChange={(e) => handleInputChange("direccion", e.target.value)}
                        placeholder="Calle, número, piso..."
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="ciudad">Ciudad *</Label>
                        <Select value={formData.ciudad} onValueChange={(value) => handleInputChange("ciudad", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona tu ciudad" />
                          </SelectTrigger>
                          <SelectContent>
                            {ciudades.map((ciudad) => (
                              <SelectItem key={ciudad} value={ciudad}>
                                {ciudad}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="codigoPostal">Código Postal</Label>
                        <Input
                          id="codigoPostal"
                          value={formData.codigoPostal}
                          onChange={(e) => handleInputChange("codigoPostal", e.target.value)}
                          placeholder="28001"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="website">Sitio Web (Opcional)</Label>
                      <Input
                        id="website"
                        value={formData.website}
                        onChange={(e) => handleInputChange("website", e.target.value)}
                        placeholder="www.tutaller.com"
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Documentación y Verificación */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-amber-600" />
                        <span className="font-semibold text-amber-800 dark:text-amber-200">
                          Documentación Requerida
                        </span>
                      </div>
                      <p className="text-sm text-amber-700 dark:text-amber-300">
                        Para garantizar la calidad de nuestros servicios, necesitamos verificar la documentación de tu
                        taller.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="licencia">Licencia Comercial *</Label>
                        <div className="mt-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                          <div className="text-center">
                            <Upload className="mx-auto h-8 w-8 text-gray-400" />
                            <div className="mt-2">
                              <label htmlFor="licencia-upload" className="cursor-pointer">
                                <span className="text-sm text-primary hover:underline">Subir licencia comercial</span>
                                <input
                                  id="licencia-upload"
                                  type="file"
                                  className="hidden"
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  onChange={(e) => handleFileUpload("licenciaComercial", e.target.files?.[0] || null)}
                                />
                              </label>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">PDF, JPG o PNG (máx. 5MB)</p>
                            {formData.licenciaComercial && (
                              <p className="text-sm text-green-600 mt-2">✓ {formData.licenciaComercial.name}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="seguro">Seguro de Responsabilidad Civil *</Label>
                        <div className="mt-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                          <div className="text-center">
                            <Upload className="mx-auto h-8 w-8 text-gray-400" />
                            <div className="mt-2">
                              <label htmlFor="seguro-upload" className="cursor-pointer">
                                <span className="text-sm text-primary hover:underline">Subir póliza de seguro</span>
                                <input
                                  id="seguro-upload"
                                  type="file"
                                  className="hidden"
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  onChange={(e) =>
                                    handleFileUpload("seguroResponsabilidad", e.target.files?.[0] || null)
                                  }
                                />
                              </label>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">PDF, JPG o PNG (máx. 5MB)</p>
                            {formData.seguroResponsabilidad && (
                              <p className="text-sm text-green-600 mt-2">✓ {formData.seguroResponsabilidad.name}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="experiencia">Años de Experiencia *</Label>
                          <Select
                            value={formData.experienciaAnos}
                            onValueChange={(value) => handleInputChange("experienciaAnos", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-3">1-3 años</SelectItem>
                              <SelectItem value="4-7">4-7 años</SelectItem>
                              <SelectItem value="8-15">8-15 años</SelectItem>
                              <SelectItem value="15+">Más de 15 años</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="clientes">Clientes Atendidos Mensualmente *</Label>
                          <Select
                            value={formData.clientesAtendidos}
                            onValueChange={(value) => handleInputChange("clientesAtendidos", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-20">1-20 clientes</SelectItem>
                              <SelectItem value="21-50">21-50 clientes</SelectItem>
                              <SelectItem value="51-100">51-100 clientes</SelectItem>
                              <SelectItem value="100+">Más de 100 clientes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="referencias">Referencias Comerciales (Opcional)</Label>
                        <Textarea
                          id="referencias"
                          value={formData.referenciasComerciales}
                          onChange={(e) => handleInputChange("referenciasComerciales", e.target.value)}
                          placeholder="Nombres de clientes o empresas que puedan dar referencias sobre tu trabajo..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Configuración Final */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <Label className="text-base font-medium">Horarios de Atención</Label>
                      <div className="space-y-3 mt-3">
                        {Object.entries(formData.horarios).map(([dia, horario]) => (
                          <div key={dia} className="flex items-center space-x-4">
                            <div className="w-20 text-sm capitalize">{dia}</div>
                            <Checkbox
                              checked={horario.abierto}
                              onCheckedChange={(checked) => {
                                const newHorarios = { ...formData.horarios }
                                newHorarios[dia as keyof typeof formData.horarios].abierto = checked as boolean
                                handleInputChange("horarios", newHorarios)
                              }}
                            />
                            {horario.abierto && (
                              <>
                                <Input
                                  type="time"
                                  value={horario.inicio}
                                  onChange={(e) => {
                                    const newHorarios = { ...formData.horarios }
                                    newHorarios[dia as keyof typeof formData.horarios].inicio = e.target.value
                                    handleInputChange("horarios", newHorarios)
                                  }}
                                  className="w-24"
                                />
                                <span>-</span>
                                <Input
                                  type="time"
                                  value={horario.fin}
                                  onChange={(e) => {
                                    const newHorarios = { ...formData.horarios }
                                    newHorarios[dia as keyof typeof formData.horarios].fin = e.target.value
                                    handleInputChange("horarios", newHorarios)
                                  }}
                                  className="w-24"
                                />
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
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
                          y el proceso de verificación *
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="marketing"
                          checked={formData.aceptaMarketing}
                          onCheckedChange={(checked) => handleInputChange("aceptaMarketing", checked)}
                        />
                        <Label htmlFor="marketing" className="text-sm">
                          Acepto recibir comunicaciones de marketing
                        </Label>
                      </div>
                    </div>

                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                        ¿Qué sigue después del registro?
                      </h4>
                      <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                        <li>• Revisión de documentación (1-3 días hábiles)</li>
                        <li>• Verificación de referencias y credenciales</li>
                        <li>• Evaluación de calidad de servicios</li>
                        <li>• Activación del perfil una vez aprobado</li>
                      </ul>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6">
                  {step > 1 && (
                    <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                      Anterior
                    </Button>
                  )}

                  {step < 4 ? (
                    <Button
                      type="button"
                      onClick={() => setStep(step + 1)}
                      disabled={
                        (step === 1 && !isStep1Valid()) ||
                        (step === 2 && !isStep2Valid()) ||
                        (step === 3 && !isStep3Valid())
                      }
                      className="ml-auto"
                    >
                      Siguiente
                    </Button>
                  ) : (
                    <Button type="submit" disabled={!isStep4Valid()} className="ml-auto">
                      Enviar Solicitud
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <a href="/taller/login" className="text-primary hover:underline">
                Inicia sesión aquí
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
