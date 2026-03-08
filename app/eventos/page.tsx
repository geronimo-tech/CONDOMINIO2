'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { events, currentUser } from '@/lib/mock-data'
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
  ChevronLeft,
  ChevronRight,
  PartyPopper,
  Users2,
  Wrench,
  Trophy,
  CheckCircle2
} from 'lucide-react'

export default function EventosPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState<'list' | 'calendar'>('list')

  const currentMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = currentMonth.getDay()

  const upcomingEvents = events
    .filter(e => e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'social': return <PartyPopper className="h-5 w-5" />
      case 'meeting': return <Users2 className="h-5 w-5" />
      case 'maintenance': return <Wrench className="h-5 w-5" />
      case 'sports': return <Trophy className="h-5 w-5" />
      default: return <Calendar className="h-5 w-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'social': return 'bg-chart-4 text-chart-4-foreground'
      case 'meeting': return 'bg-primary text-primary-foreground'
      case 'maintenance': return 'bg-warning text-warning-foreground'
      case 'sports': return 'bg-accent text-accent-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'social': return 'Social'
      case 'meeting': return 'Reunión'
      case 'maintenance': return 'Mantenimiento'
      case 'sports': return 'Deportivo'
      default: return 'Evento'
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(date)
  }

  const isUserAttending = (eventId: string) => {
    const event = events.find(e => e.id === eventId)
    return event?.attendees.includes(currentUser.id)
  }

  const getEventsForDay = (day: number) => {
    return events.filter(e => {
      const eventDate = new Date(e.date)
      return eventDate.getDate() === day &&
        eventDate.getMonth() === selectedDate.getMonth() &&
        eventDate.getFullYear() === selectedDate.getFullYear()
    })
  }

  const navigateMonth = (direction: number) => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + direction, 1))
  }

  const monthName = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' }).format(selectedDate)
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Eventos
              </h1>
              <p className="text-muted-foreground">
                Actividades y reuniones de la comunidad
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={view === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setView('list')}
              >
                Lista
              </Button>
              <Button
                variant={view === 'calendar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setView('calendar')}
              >
                Calendario
              </Button>
            </div>
          </div>

          {view === 'calendar' ? (
            /* Calendar View */
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <Button variant="ghost" size="icon" onClick={() => navigateMonth(-1)}>
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <h2 className="text-xl font-semibold capitalize">{monthName}</h2>
                  <Button variant="ghost" size="icon" onClick={() => navigateMonth(1)}>
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {weekDays.map(day => (
                    <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square" />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1
                    const dayEvents = getEventsForDay(day)
                    const isToday = new Date().getDate() === day &&
                      new Date().getMonth() === selectedDate.getMonth() &&
                      new Date().getFullYear() === selectedDate.getFullYear()

                    return (
                      <div
                        key={day}
                        className={`aspect-square p-1 rounded-lg border ${isToday ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-secondary'
                          } transition-colors`}
                      >
                        <div className={`text-sm font-medium ${isToday ? 'text-primary' : 'text-foreground'}`}>
                          {day}
                        </div>
                        <div className="flex flex-wrap gap-0.5 mt-1">
                          {dayEvents.slice(0, 2).map(event => (
                            <div
                              key={event.id}
                              className={`w-2 h-2 rounded-full ${getCategoryColor(event.category).split(' ')[0]}`}
                              title={event.title}
                            />
                          ))}
                          {dayEvents.length > 2 && (
                            <span className="text-xs text-muted-foreground">+{dayEvents.length - 2}</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            /* List View */
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Date Badge */}
                      <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-2xl shrink-0">
                        <span className="text-xs font-medium uppercase">
                          {new Intl.DateTimeFormat('es-MX', { month: 'short' }).format(event.date)}
                        </span>
                        <span className="text-2xl font-bold leading-none">
                          {event.date.getDate()}
                        </span>
                      </div>

                      {/* Event Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getCategoryColor(event.category)}>
                            {getCategoryIcon(event.category)}
                            <span className="ml-1">{getCategoryLabel(event.category)}</span>
                          </Badge>
                          {isUserAttending(event.id) && (
                            <Badge variant="outline" className="text-accent border-accent">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Asistirás
                            </Badge>
                          )}
                        </div>

                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {event.title}
                        </h3>

                        <p className="text-muted-foreground text-sm mb-4">
                          {event.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {event.attendees.length}
                            {event.maxCapacity && ` / ${event.maxCapacity}`} asistentes
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex sm:flex-col gap-2 sm:justify-center">
                        {isUserAttending(event.id) ? (
                          <Button variant="outline" size="sm">
                            Cancelar
                          </Button>
                        ) : (
                          <Button size="sm">
                            <Plus className="h-4 w-4 mr-1" />
                            Asistir
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          Detalles
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {upcomingEvents.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium text-foreground">No hay eventos próximos</h3>
                  <p className="text-muted-foreground">
                    Los próximos eventos aparecerán aquí
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
