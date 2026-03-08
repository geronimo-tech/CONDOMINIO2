'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import {
  Building2,
  Dumbbell,
  Waves,
  Users,
  Car,
  Gamepad2,
  Clock,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Plus
} from 'lucide-react'

interface Amenity {
  id: string
  name: string
  description: string
  icon: React.ElementType
  capacity: number
  available: boolean
  schedule: string
  rules: string[]
}

interface Reservation {
  id: string
  amenityId: string
  date: Date
  time: string
  status: 'confirmed' | 'pending' | 'cancelled'
}

const amenities: Amenity[] = [
  {
    id: 'gym',
    name: 'Gimnasio',
    description: 'Equipado con máquinas cardiovasculares y de peso',
    icon: Dumbbell,
    capacity: 15,
    available: true,
    schedule: '5:00 AM - 10:00 PM',
    rules: ['Uso de toalla obligatorio', 'Limpiar equipos después de usar', 'Máximo 2 horas por sesión']
  },
  {
    id: 'pool',
    name: 'Alberca',
    description: 'Alberca climatizada con carril de nado',
    icon: Waves,
    capacity: 25,
    available: true,
    schedule: '7:00 AM - 9:00 PM',
    rules: ['Ducharse antes de entrar', 'No alimentos ni bebidas', 'Niños acompañados de adultos']
  },
  {
    id: 'salon',
    name: 'Salón de Eventos',
    description: 'Espacio para fiestas y reuniones hasta 50 personas',
    icon: Users,
    capacity: 50,
    available: true,
    schedule: 'Bajo reservación',
    rules: ['Reservar con 5 días de anticipación', 'Dejar limpio al terminar', 'Terminar antes de las 11:00 PM']
  },
  {
    id: 'parking',
    name: 'Estacionamiento de Visitas',
    description: '10 lugares disponibles para visitantes',
    icon: Car,
    capacity: 10,
    available: true,
    schedule: '24 horas',
    rules: ['Máximo 8 horas por visita', 'Registrar placas en seguridad']
  },
  {
    id: 'games',
    name: 'Sala de Juegos',
    description: 'Mesa de billar, futbolito y ping pong',
    icon: Gamepad2,
    capacity: 10,
    available: false,
    schedule: '9:00 AM - 10:00 PM',
    rules: ['No alimentos ni bebidas', 'Cuidar el equipo']
  }
]

const timeSlots = [
  '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
  '19:00', '20:00', '21:00'
]

export default function AmenidadesPage() {
  const [selectedAmenity, setSelectedAmenity] = useState<Amenity | null>(null)
  const [showReserveDialog, setShowReserveDialog] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [reservations, setReservations] = useState<Reservation[]>([])

  const handleReserve = () => {
    if (!selectedAmenity || !selectedDate || !selectedTime) return

    const reservation: Reservation = {
      id: Date.now().toString(),
      amenityId: selectedAmenity.id,
      date: selectedDate,
      time: selectedTime,
      status: 'confirmed'
    }

    setReservations([...reservations, reservation])
    setShowReserveDialog(false)
    setSelectedTime('')
  }

  const getAmenityReservations = (amenityId: string) => {
    return reservations.filter(r => r.amenityId === amenityId)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(date)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Building2 className="h-6 w-6 text-primary" />
                Amenidades
              </h1>
              <p className="text-muted-foreground">
                Reserva y disfruta las instalaciones del condominio
              </p>
            </div>
          </div>

          {/* My Reservations */}
          {reservations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Mis Reservaciones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {reservations.map(reservation => {
                    const amenity = amenities.find(a => a.id === reservation.amenityId)
                    if (!amenity) return null
                    return (
                      <div
                        key={reservation.id}
                        className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl"
                      >
                        <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                          <amenity.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{amenity.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(reservation.date)} - {reservation.time}
                          </p>
                        </div>
                        <Badge className="bg-accent text-accent-foreground ml-auto">
                          Confirmado
                        </Badge>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Amenities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map(amenity => (
              <Card key={amenity.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <amenity.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge
                      className={amenity.available
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-destructive/10 text-destructive'
                      }
                    >
                      {amenity.available ? 'Disponible' : 'En mantenimiento'}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4">{amenity.name}</CardTitle>
                  <CardDescription>{amenity.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      Capacidad: {amenity.capacity}
                    </span>
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {amenity.schedule}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase">Reglas</p>
                    <ul className="space-y-1">
                      {amenity.rules.slice(0, 2).map((rule, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="h-3 w-3 mt-0.5 text-accent shrink-0" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Dialog open={showReserveDialog && selectedAmenity?.id === amenity.id} onOpenChange={(open) => {
                    setShowReserveDialog(open)
                    if (open) setSelectedAmenity(amenity)
                  }}>
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        disabled={!amenity.available}
                        onClick={() => setSelectedAmenity(amenity)}
                      >
                        <CalendarDays className="h-4 w-4 mr-2" />
                        Reservar
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Reservar {amenity.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-6 py-4">
                        <div className="space-y-2">
                          <Label>Selecciona una fecha</Label>
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            disabled={(date) => date < new Date()}
                            className="rounded-md border mx-auto"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Selecciona un horario</Label>
                          <Select value={selectedTime} onValueChange={setSelectedTime}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona hora" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeSlots.map(time => (
                                <SelectItem key={time} value={time}>
                                  {time} hrs
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowReserveDialog(false)}>
                          Cancelar
                        </Button>
                        <Button onClick={handleReserve} disabled={!selectedDate || !selectedTime}>
                          Confirmar Reserva
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
