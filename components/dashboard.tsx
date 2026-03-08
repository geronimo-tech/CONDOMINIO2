'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAppStore } from '@/lib/store'
import {
  Bell,
  Calendar,
  CreditCard,
  MessageCircle,
  Vote,
  AlertTriangle,
  ChevronRight,
  Users,
  QrCode,
  Clock,
  TrendingUp,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short'
  }).format(date)
}

const formatTime = (date: Date) => {
  return new Intl.DateTimeFormat('es-MX', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(amount)
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export function Dashboard() {
  const { 
    currentUser, 
    announcements, 
    chatMessages, 
    polls, 
    payments, 
    residents,
    getUnreadAnnouncementCount,
    getUnreadChatCount
  } = useAppStore()
  
  const pendingPayments = payments.filter(p => p.status === 'pending')
  const totalPending = pendingPayments.reduce((acc, p) => acc + p.amount, 0)
  const activePolls = polls.filter(p => p.status === 'active')
  const recentAnnouncements = announcements.slice(0, 3)
  const recentMessages = chatMessages.slice(-3)

  // Events data
  const events = [
    {
      id: '1',
      title: 'Fiesta de Primavera',
      date: new Date('2026-03-21'),
      time: '16:00',
      location: 'Área Común',
      attendees: ['1', '2', '3', '4'],
    },
    {
      id: '2',
      title: 'Asamblea General',
      date: new Date('2026-03-15'),
      time: '18:00',
      location: 'Área Común',
      attendees: ['1', '3', '5'],
    },
    {
      id: '3',
      title: 'Torneo de Dominó',
      date: new Date('2026-03-12'),
      time: '17:00',
      location: 'Palapa',
      attendees: ['2', '5', '6'],
    },
  ]

  const upcomingEvents = events.filter(e => e.date >= new Date()).slice(0, 3)
  const unreadAnnouncements = getUnreadAnnouncementCount()
  const unreadChat = getUnreadChatCount()

  const getAnnouncementTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-destructive text-destructive-foreground'
      case 'security': return 'bg-accent text-accent-foreground'
      case 'maintenance': return 'bg-warning text-warning-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const getAnnouncementTypeLabel = (type: string) => {
    switch (type) {
      case 'urgent': return 'Urgente'
      case 'security': return 'Seguridad'
      case 'maintenance': return 'Mantenimiento'
      default: return 'General'
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-foreground">
            Hola, {currentUser?.name.split(' ')[0] || 'Usuario'}
          </h1>
          <p className="text-muted-foreground text-sm lg:text-base">
            Bienvenido a tu comunidad residencial
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild size="sm" className="lg:size-default">
            <Link href="/invitados">
              <QrCode className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Invitar</span>
            </Link>
          </Button>
          <Button variant="outline" asChild size="sm" className="lg:size-default">
            <Link href="/emergencias">
              <AlertTriangle className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">SOS</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-3 lg:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium">Pagos Pendientes</p>
                <p className="text-lg lg:text-xl font-bold text-foreground">{formatCurrency(totalPending)}</p>
              </div>
              <div className="h-9 w-9 lg:h-10 lg:w-10 bg-primary/10 rounded-full flex items-center justify-center">
                <CreditCard className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent">
          <CardContent className="p-3 lg:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium">Votaciones Activas</p>
                <p className="text-lg lg:text-xl font-bold text-foreground">{activePolls.length}</p>
              </div>
              <div className="h-9 w-9 lg:h-10 lg:w-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Vote className="h-4 w-4 lg:h-5 lg:w-5 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-4">
          <CardContent className="p-3 lg:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium">Eventos Próximos</p>
                <p className="text-lg lg:text-xl font-bold text-foreground">{upcomingEvents.length}</p>
              </div>
              <div className="h-9 w-9 lg:h-10 lg:w-10 bg-chart-4/10 rounded-full flex items-center justify-center">
                <Calendar className="h-4 w-4 lg:h-5 lg:w-5 text-chart-4" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-2">
          <CardContent className="p-3 lg:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium">Mensajes Nuevos</p>
                <p className="text-lg lg:text-xl font-bold text-foreground">{unreadChat}</p>
              </div>
              <div className="h-9 w-9 lg:h-10 lg:w-10 bg-chart-2/10 rounded-full flex items-center justify-center">
                <MessageCircle className="h-4 w-4 lg:h-5 lg:w-5 text-chart-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Announcements */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base lg:text-lg font-semibold flex items-center gap-2">
              <Bell className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              Avisos Recientes
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/avisos">
                Ver todos
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            {recentAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="p-3 lg:p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge className={getAnnouncementTypeColor(announcement.type)}>
                        {getAnnouncementTypeLabel(announcement.type)}
                      </Badge>
                      {announcement.isPinned && (
                        <Badge variant="outline" className="text-xs">
                          Fijado
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-medium text-foreground text-sm lg:text-base">{announcement.title}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground line-clamp-2 mt-1">
                      {announcement.content}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(announcement.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base lg:text-lg font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              Próximos Eventos
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/eventos">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex flex-col items-center justify-center w-11 h-11 lg:w-12 lg:h-12 bg-primary text-primary-foreground rounded-xl">
                  <span className="text-xs font-medium uppercase">
                    {new Intl.DateTimeFormat('es-MX', { month: 'short' }).format(event.date)}
                  </span>
                  <span className="text-base lg:text-lg font-bold leading-none">
                    {event.date.getDate()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm truncate">{event.title}</h4>
                  <p className="text-xs text-muted-foreground">{event.time} - {event.location}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {event.attendees.length} asistentes
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Recent Chat */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base lg:text-lg font-semibold flex items-center gap-2">
              <MessageCircle className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              Chat Vecinal
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/chat">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentMessages.map((message) => (
              <div key={message.id} className="flex items-start gap-3">
                <Avatar className="h-7 w-7 lg:h-8 lg:w-8">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                    {message.senderName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs lg:text-sm font-medium text-foreground">{message.senderName}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs lg:text-sm text-muted-foreground line-clamp-2">{message.content}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active Polls */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base lg:text-lg font-semibold flex items-center gap-2">
              <Vote className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              Votaciones
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/votaciones">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {activePolls.length > 0 ? (
              activePolls.map((poll) => {
                const totalVotes = poll.options.reduce((acc, opt) => acc + opt.votes, 0)
                return (
                  <div key={poll.id} className="p-3 lg:p-4 rounded-xl bg-secondary/50">
                    <h4 className="font-medium text-foreground text-sm">{poll.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{poll.description}</p>
                    <div className="mt-3 space-y-2">
                      {poll.options.slice(0, 2).map((option) => {
                        const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0
                        return (
                          <div key={option.id}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-muted-foreground">{option.text}</span>
                              <span className="text-foreground font-medium">{Math.round(percentage)}%</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Cierra el {formatDate(poll.endsAt)}</span>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                <Vote className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No hay votaciones activas</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Summary */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base lg:text-lg font-semibold flex items-center gap-2">
              <CreditCard className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
              Estado de Cuenta
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/pagos">
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4">
            {payments.slice(0, 3).map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "h-7 w-7 lg:h-8 lg:w-8 rounded-full flex items-center justify-center",
                    payment.status === 'paid' ? "bg-accent/10" : "bg-destructive/10"
                  )}>
                    {payment.status === 'paid' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 lg:h-4 lg:w-4 text-accent" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 lg:h-4 lg:w-4 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs lg:text-sm font-medium text-foreground">{payment.month}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-24 lg:max-w-32">{payment.concept}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs lg:text-sm font-semibold text-foreground">{formatCurrency(payment.amount)}</p>
                  <Badge
                    variant={payment.status === 'paid' ? 'secondary' : 'destructive'}
                    className="text-xs"
                  >
                    {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
