'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { emergencyContacts } from '@/lib/mock-data'
import { useAppStore } from '@/lib/store'
import {
  AlertTriangle,
  Phone,
  Shield,
  Building2,
  Flame,
  Heart,
  Siren,
  Clock,
  MapPin,
  Send,
  Activity,
  Wrench,
  AlertOctagon,
  PhoneCall
} from 'lucide-react'

const emergencyTypes = [
  { id: 'medical', label: 'Emergencia Médica', icon: Heart, color: 'bg-destructive text-destructive-foreground' },
  { id: 'fire', label: 'Incendio', icon: Flame, color: 'bg-chart-5 text-chart-5-foreground' },
  { id: 'security', label: 'Seguridad', icon: Shield, color: 'bg-accent text-accent-foreground' },
  { id: 'maintenance', label: 'Mantenimiento Urgente', icon: Wrench, color: 'bg-warning text-warning-foreground' },
]

interface EmergencyReport {
  id: string
  type: string
  description: string
  status: 'reported' | 'responding' | 'resolved'
  timestamp: Date
}

export default function EmergenciasPage() {
  const { currentUser } = useAppStore()
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [description, setDescription] = useState('')
  const [reports, setReports] = useState<EmergencyReport[]>([])
  const [calling, setCalling] = useState<string | null>(null)

  const handleReport = () => {
    if (!selectedType) return

    const report: EmergencyReport = {
      id: Date.now().toString(),
      type: selectedType,
      description,
      status: 'reported',
      timestamp: new Date()
    }
    setReports([report, ...reports])
    setShowReportDialog(false)
    setSelectedType(null)
    setDescription('')
  }

  const handleCall = (number: string, name: string) => {
    setCalling(name)
    // Use tel: protocol to initiate call on mobile devices
    window.location.href = `tel:${number.replace(/\s/g, '')}`
    setTimeout(() => setCalling(null), 2000)
  }

  const getEmergencyIcon = (type: string) => {
    const emergency = emergencyTypes.find(e => e.id === type)
    return emergency?.icon || AlertTriangle
  }

  const getEmergencyLabel = (type: string) => {
    const emergency = emergencyTypes.find(e => e.id === type)
    return emergency?.label || type
  }

  const getEmergencyColor = (type: string) => {
    const emergency = emergencyTypes.find(e => e.id === type)
    return emergency?.color || 'bg-secondary text-secondary-foreground'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported': return 'bg-destructive text-destructive-foreground'
      case 'responding': return 'bg-warning text-warning-foreground'
      case 'resolved': return 'bg-accent text-accent-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'reported': return 'Reportado'
      case 'responding': return 'En atención'
      case 'resolved': return 'Resuelto'
      default: return status
    }
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const getContactIcon = (name: string) => {
    if (name.includes('911') || name.includes('Emergencias')) return Siren
    if (name.includes('Seguridad') || name.includes('Caseta')) return Shield
    if (name.includes('Administración')) return Building2
    if (name.includes('Bomberos')) return Flame
    if (name.includes('Cruz')) return Heart
    return Phone
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-destructive" />
                Emergencias
              </h1>
              <p className="text-muted-foreground">
                Contactos de emergencia y reportes
              </p>
            </div>
          </div>

          {/* Quick SOS Button */}
          <Card className="bg-destructive/10 border-destructive/20">
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 lg:h-16 lg:w-16 bg-destructive rounded-full flex items-center justify-center animate-pulse">
                    <Siren className="h-7 w-7 lg:h-8 lg:w-8 text-destructive-foreground" />
                  </div>
                  <div>
                    <h2 className="text-lg lg:text-xl font-bold text-foreground">Alerta de Emergencia</h2>
                    <p className="text-sm text-muted-foreground">
                      Presiona para alertar a seguridad inmediatamente
                    </p>
                  </div>
                </div>
                <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-destructive hover:bg-destructive/90 text-base lg:text-lg px-6 lg:px-8 w-full sm:w-auto">
                      <AlertOctagon className="h-5 w-5 mr-2" />
                      SOS
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        Reportar Emergencia
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                      <div className="space-y-3">
                        <Label>Tipo de Emergencia</Label>
                        <div className="grid grid-cols-2 gap-3">
                          {emergencyTypes.map((type) => (
                            <button
                              key={type.id}
                              onClick={() => setSelectedType(type.id)}
                              className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${selectedType === type.id
                                  ? 'border-primary bg-primary/5'
                                  : 'border-border hover:border-primary/50'
                                }`}
                            >
                              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${type.color}`}>
                                <type.icon className="h-5 w-5" />
                              </div>
                              <span className="text-sm font-medium text-foreground text-center">
                                {type.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Descripción (opcional)</Label>
                        <Textarea
                          id="description"
                          placeholder="Describe brevemente la situación..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          rows={3}
                        />
                      </div>

                      <div className="flex items-center gap-2 p-3 bg-secondary rounded-xl">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Ubicación: Lote {currentUser?.lote || '-'}
                        </span>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowReportDialog(false)}>
                        Cancelar
                      </Button>
                      <Button
                        onClick={handleReport}
                        disabled={!selectedType}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Enviar Alerta
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Contactos de Emergencia
              </CardTitle>
              <CardDescription>
                Toca para llamar directamente
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                {emergencyContacts.map((contact, index) => {
                  const Icon = getContactIcon(contact.name)
                  const isCallActive = calling === contact.name
                  return (
                    <button
                      key={index}
                      onClick={() => handleCall(contact.number, contact.name)}
                      className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors text-left w-full active:scale-98"
                    >
                      <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        {isCallActive ? (
                          <PhoneCall className="h-6 w-6 text-accent animate-pulse" />
                        ) : (
                          <Icon className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground">{contact.name}</h3>
                        <p className="text-lg font-bold text-primary">{contact.number}</p>
                      </div>
                      <div className="h-10 w-10 bg-accent rounded-full flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-accent-foreground" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Mis Reportes
              </CardTitle>
              <CardDescription>
                Historial de reportes de emergencia
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reports.length > 0 ? (
                <div className="space-y-4">
                  {reports.map((report) => {
                    const Icon = getEmergencyIcon(report.type)
                    return (
                      <div
                        key={report.id}
                        className="flex items-start gap-4 p-4 bg-secondary/50 rounded-xl"
                      >
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${getEmergencyColor(report.type)}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-foreground">
                              {getEmergencyLabel(report.type)}
                            </h3>
                            <Badge className={getStatusColor(report.status)}>
                              {getStatusLabel(report.status)}
                            </Badge>
                          </div>
                          {report.description && (
                            <p className="text-sm text-muted-foreground mb-2">
                              {report.description}
                            </p>
                          )}
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{formatTime(report.timestamp)}</span>
                            <MapPin className="h-3 w-3 ml-2" />
                            <span>Lote {currentUser?.lote || '-'}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Activity className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p>No hay reportes recientes</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Safety Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Consejos de Seguridad
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <h4 className="font-medium text-foreground mb-2">En caso de incendio</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Mantén la calma y evacúa inmediatamente</li>
                    <li>No uses elevadores si los hay</li>
                    <li>Cierra puertas tras de ti</li>
                  </ul>
                </div>
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <h4 className="font-medium text-foreground mb-2">En caso de sismo</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Ubícate en zonas seguras</li>
                    <li>Aléjate de ventanas y objetos que puedan caer</li>
                    <li>Evacúa cuando cese el movimiento</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
