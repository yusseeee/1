"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Star, MapPin, Phone, Filter, Search, Wrench } from "lucide-react"

const talleres = [
  {
    id: 1,
    name: "Taller Elegance",
    rating: 4.9,
    reviews: 127,
    specialty: "Ferrari & Lamborghini",
    location: "Madrid Centro",
    city: "Madrid",
    phone: "+34 91 123 4567",
    email: "info@tallerelegance.com",
    image: "/luxury-car-workshop-ferrari-lamborghini.jpg",
    services: ["Mantenimiento", "Reparación", "Diagnóstico"],
    brands: ["Ferrari", "Lamborghini"],
    priceRange: "€€€€",
  },
  {
    id: 2,
    name: "SpeedGarage",
    rating: 4.8,
    reviews: 89,
    specialty: "Porsche & BMW",
    location: "Barcelona",
    city: "Barcelona",
    phone: "+34 93 234 5678",
    email: "contacto@speedgarage.com",
    image: "/modern-car-garage-porsche-bmw.jpg",
    services: ["Mantenimiento", "Tuning", "Reparación"],
    brands: ["Porsche", "BMW"],
    priceRange: "€€€",
  },
  {
    id: 3,
    name: "MotorSport Pro",
    rating: 4.9,
    reviews: 156,
    specialty: "Tuning & Performance",
    location: "Valencia",
    city: "Valencia",
    phone: "+34 96 345 6789",
    email: "info@motorsportpro.com",
    image: "/performance-car-tuning-workshop.jpg",
    services: ["Tuning", "Performance", "Modificaciones"],
    brands: ["Todas las marcas"],
    priceRange: "€€€€",
  },
  {
    id: 4,
    name: "Taller Performance",
    rating: 4.7,
    reviews: 94,
    specialty: "Audi & Mercedes",
    location: "Sevilla",
    city: "Sevilla",
    phone: "+34 95 456 7890",
    email: "info@tallerperformance.com",
    image: "/audi-mercedes-specialist-garage.jpg",
    services: ["Mantenimiento", "Reparación", "Diagnóstico"],
    brands: ["Audi", "Mercedes-Benz"],
    priceRange: "€€€",
  },
  {
    id: 5,
    name: "Highland Service",
    rating: 4.8,
    reviews: 112,
    specialty: "McLaren & Aston Martin",
    location: "Bilbao",
    city: "Bilbao",
    phone: "+34 94 567 8901",
    email: "contacto@highlandservice.com",
    image: "/mclaren-aston-martin-service-center.jpg",
    services: ["Mantenimiento", "Reparación", "Restauración"],
    brands: ["McLaren", "Aston Martin"],
    priceRange: "€€€€",
  },
  {
    id: 6,
    name: "Taller Performance Plus",
    rating: 4.9,
    reviews: 203,
    specialty: "Restauración Clásicos",
    location: "Málaga",
    city: "Málaga",
    phone: "+34 95 678 9012",
    email: "info@performanceplus.com",
    image: "/classic-sports-car-restoration-workshop.jpg",
    services: ["Restauración", "Mantenimiento", "Modificaciones"],
    brands: ["Clásicos deportivos"],
    priceRange: "€€€€",
  },
]

export default function TalleresPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCity, setSelectedCity] = useState("all")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [selectedService, setSelectedService] = useState("all")
  const [minRating, setMinRating] = useState([0])
  const [showFilters, setShowFilters] = useState(false)

  const cities = [...new Set(talleres.map((t) => t.city))]
  const brands = [...new Set(talleres.flatMap((t) => t.brands))]
  const services = [...new Set(talleres.flatMap((t) => t.services))]

  const filteredTalleres = talleres.filter((taller) => {
    const matchesSearch =
      taller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      taller.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCity = selectedCity === "all" || taller.city === selectedCity
    const matchesBrand =
      selectedBrand === "all" || taller.brands.includes(selectedBrand) || taller.brands.includes("Todas las marcas")
    const matchesService = selectedService === "all" || taller.services.includes(selectedService)
    const matchesRating = taller.rating >= minRating[0]

    return matchesSearch && matchesCity && matchesBrand && matchesService && matchesRating
  })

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
            <a href="/talleres" className="text-primary font-medium">
              Talleres
            </a>
            <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
              Contacto
            </a>
            <a href="#nosotros" className="text-foreground hover:text-primary transition-colors">
              Sobre Nosotros
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Encuentra tu Taller Ideal</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Busca entre los mejores talleres especializados en vehículos deportivos
          </p>

          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar talleres por nombre o especialidad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:w-auto w-full">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Ciudad</label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todas las ciudades" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las ciudades</SelectItem>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Marca</label>
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todas las marcas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las marcas</SelectItem>
                      {brands.map((brand) => (
                        <SelectItem key={brand} value={brand}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Servicio</label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Todos los servicios" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los servicios</SelectItem>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Valoración mínima: {minRating[0].toFixed(1)}
                  </label>
                  <Slider value={minRating} onValueChange={setMinRating} max={5} min={0} step={0.1} className="mt-2" />
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCity("all")
                    setSelectedBrand("all")
                    setSelectedService("all")
                    setMinRating([0])
                  }}
                >
                  Limpiar filtros
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Mostrando {filteredTalleres.length} de {talleres.length} talleres
          </p>
        </div>

        {/* Talleres Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTalleres.map((taller) => (
            <Card key={taller.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={taller.image || "/placeholder.svg"}
                  alt={taller.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{taller.name}</CardTitle>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{taller.rating}</span>
                    <span className="text-sm text-muted-foreground">({taller.reviews})</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{taller.specialty}</Badge>
                  <span className="text-sm font-medium text-primary">{taller.priceRange}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  {taller.location}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Servicios:</p>
                  <div className="flex flex-wrap gap-1">
                    {taller.services.map((service) => (
                      <Badge key={service} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 mr-2" />
                  {taller.phone}
                </div>
                <div className="flex gap-2">
                  <a href="/reservar" className="flex-1">
                    <Button className="w-full" size="sm">
                      Reservar Cita
                    </Button>
                  </a>
                  <a href={`/talleres/${taller.id}`}>
                    <Button variant="outline" size="sm">
                      Ver Detalles
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTalleres.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground mb-4">
              No se encontraron talleres que coincidan con tus criterios
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCity("all")
                setSelectedBrand("all")
                setSelectedService("all")
                setMinRating([0])
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
