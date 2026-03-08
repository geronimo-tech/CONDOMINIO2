'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { recentAccessLogs, currentUser } from '@/lib/mock-data'
import type { AccessLog } from '@/lib/types'
import {
  DoorOpen,
  Search,
  ArrowRight,
  ArrowLeft,
  User,
  Package,
  Truck,
  Wrench,
  Calendar,
  Clock,
  Filter,
  Download
} from 'lucide-react'

// Extended mock data for demonstration
const extendedAccessLogs: AccessLog[] = [
  ...recentAccessLogs,
  {
    id: '4',
    type: 'entry',
    personType: 'service',
    name: 'Gas Natural - Lectura',
    unit: '401',
    timestamp: new Date('2026-03-06T10:00:00'),
    registeredBy: 'Seguridad'
  },
  {
    id: '5',
    type: 'entry',
    personType: 'resident',
    name: 'Carlos Mendoza',
    unit: '401',
    timestamp: new Date('2026-03-06T19:30:00'),
    registeredBy: 'QR Auto'
  },
  {
    id: '6',
    type: 'exit',
    personType: 'delivery',
    name: 'Amazon - Paquete #8723',
    unit: '302',
    timestamp: new Date('2026-03-06T14:15:00'),
    registeredBy: 'Seguridad'
  }
]

export default function AccesosPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string | null>(null)

  const filteredLogs = extendedAccessLogs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.unit?.includes(searchQuery)
    const matchesFilter = !filterType || log.personType === filterType
    return matchesSearch && matchesFilter
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

  const todayLogs = filteredLogs.filter(log => {
    const today = new Date()
    return log.timestamp.toDateString() === today.toDateString()
  })

  const myLogs = filteredLogs.filter(log => log.unit === currentUser.unit)

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short'
    }).format(date)
  }

  const getPersonTypeIcon = (type: string) => {
    switch (type) {
      case 'resident': return User
      case 'guest': return User
      case 'delivery': return Package
      case 'service': return Wrench
      default: return User
    }
  }

  const getPersonTypeLabel = (type: string) => {
    switch (type) {
      case 'resident': return 'Residente'
      case 'guest': return 'Visitante'
      case 'delivery': return 'Paquetería'
      case 'service': return 'Servicio'
      default: return type
    }
  }

  const getPersonTypeColor = (type: string) => {
    switch (type) {
      case 'resident': return 'bg-primary text-primary-foreground'
      case 'guest': return 'bg-accent text-accent-foreground'
      case 'delivery': return 'bg-chart-4 text-chart-4-foreground'
      case 'service': return 'bg-warning text-warning-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const stats = {
    entries: filteredLogs.filter(l => l.type === 'entry').length,
    exits: filteredLogs.filter(l => l.type === 'exit').length,
    deliveries: filteredLogs.filter(l => l.personType === 'delivery').length,
    visitors: filteredLogs.filter(l => l.personType === 'guest').length
  }

  const AccessLogCard = ({ log }: { log: AccessLog }) => {
    const Icon = getPersonTypeIcon(log.personType)
    return (
      <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors">
        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${getPersonTypeColor(log.personType)}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-foreground truncate">{log.name}</h3>
            <Badge variant="outline" className="text-xs shrink-0">
              {getPersonTypeLabel(log.personType)}
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {log.unit && <span>Depto. {log.unit}</span>}
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(log.timestamp)}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(log.timestamp)}
            </span>
          </div>
        </div>
        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${log.type === 'entry' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
          }`}>
          {log.type === 'entry' ? (
            <ArrowRight className="h-4 w-4" />
          ) : (
            <ArrowLeft className="h-4 w-4" />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <DoorOpen className="h-6 w-6 text-primary" />
                Control de Accesos
              </h1>
              <p className="text-muted-foreground">
                Historial de entradas y salidas
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <ArrowRight className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.entries}</p>
                    <p className="text-xs text-muted-foreground">Entradas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-muted rounded-xl flex items-center justify-center">
                    <ArrowLeft className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.exits}</p>
                    <p className="text-xs text-muted-foreground">Salidas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-chart-4/10 rounded-xl flex items-center justify-center">
                    <Package className="h-5 w-5 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.deliveries}</p>
                    <p className="text-xs text-muted-foreground">Paqueterías</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.visitors}</p>
                    <p className="text-xs text-muted-foreground">Visitantes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o departamento..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={filterType === null ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType(null)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Todos
              </Button>
              <Button
                variant={filterType === 'resident' ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType('resident')}
              >
                Residentes
              </Button>
              <Button
                variant={filterType === 'guest' ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType('guest')}
              >
                Visitantes
              </Button>
              <Button
                variant={filterType === 'delivery' ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType('delivery')}
              >
                Paquetería
              </Button>
            </div>
          </div>

          {/* Access Logs */}
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">
                Todos ({filteredLogs.length})
              </TabsTrigger>
              <TabsTrigger value="today">
                Hoy ({todayLogs.length})
              </TabsTrigger>
              <TabsTrigger value="mine">
                Mi Depto ({myLogs.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <Card>
                <CardContent className="p-4 space-y-3">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <AccessLogCard key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <DoorOpen className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-medium text-foreground">Sin registros</h3>
                      <p className="text-muted-foreground">
                        No se encontraron accesos con los filtros seleccionados
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="today" className="mt-6">
              <Card>
                <CardContent className="p-4 space-y-3">
                  {todayLogs.length > 0 ? (
                    todayLogs.map((log) => (
                      <AccessLogCard key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-medium text-foreground">Sin accesos hoy</h3>
                      <p className="text-muted-foreground">
                        No hay registros de acceso para el día de hoy
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="mine" className="mt-6">
              <Card>
                <CardContent className="p-4 space-y-3">
                  {myLogs.length > 0 ? (
                    myLogs.map((log) => (
                      <AccessLogCard key={log.id} log={log} />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <User className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-medium text-foreground">Sin accesos</h3>
                      <p className="text-muted-foreground">
                        No hay registros de acceso para tu departamento
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
