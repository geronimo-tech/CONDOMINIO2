'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppStore } from '@/lib/store'
import type { Guest } from '@/lib/types'
import {
  QrCode,
  Plus,
  User,
  Phone,
  Car,
  Share2,
  Copy,
  Trash2
} from 'lucide-react'

export default function InvitadosPage() {
  const { currentUser, guests, addGuest, updateGuestStatus } = useAppStore()
  const [showDialog, setShowDialog] = useState(false)
  const [guestList, setGuestList] = useState<Guest[]>(guests)
  const [newGuest, setNewGuest] = useState({
    name: '',
    phone: '',
    vehiclePlate: '',
    accessType: 'single'
  })
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null)

  const activeGuests = guestList.filter(g => g.status === 'active')
  const usedGuests = guestList.filter(g => g.status === 'used')
  const expiredGuests = guestList.filter(g => g.status === 'expired')

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-accent text-accent-foreground'
      case 'used': return 'bg-secondary text-secondary-foreground'
      case 'expired': return 'bg-destructive/10 text-destructive'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Activo'
      case 'used': return 'Usado'
      case 'expired': return 'Expirado'
      default: return status
    }
  }

  const getAccessTypeLabel = (type: string) => {
    switch (type) {
      case 'single': return 'Único'
      case 'multiple': return 'Múltiple'
      case 'temporary': return 'Temporal'
      default: return type
    }
  }

  const handleCreateGuest = () => {
    if (!currentUser) return
    
    const guest: Guest = {
      id: Date.now().toString(),
      name: newGuest.name,
      phone: newGuest.phone || undefined,
      vehiclePlate: newGuest.vehiclePlate || undefined,
      hostLote: currentUser.lote,
      hostName: currentUser.name,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + (newGuest.accessType === 'single' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000)),
      qrCode: `GUEST-${Date.now()}-${currentUser.lote}`,
      accessType: newGuest.accessType as 'single' | 'multiple' | 'temporary',
      status: 'active'
    }
    addGuest(guest)
    setGuestList([guest, ...guestList])
    setNewGuest({ name: '', phone: '', vehiclePlate: '', accessType: 'single' })
    setShowDialog(false)
    setSelectedGuest(guest)
  }

  const handleDeleteGuest = (id: string) => {
    setGuestList(guestList.filter(g => g.id !== id))
    if (selectedGuest?.id === id) {
      setSelectedGuest(null)
    }
  }

  const handleShare = async (guest: Guest) => {
    const shareData = {
      title: 'Invitación de Acceso',
      text: `Hola ${guest.name}, te comparto tu código de acceso para el condominio. Válido hasta ${formatDate(guest.validUntil)}`,
      url: `https://micondominio.app/access/${guest.qrCode}`
    }
    
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        // User cancelled or error
      }
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
            {/* Left Column - Guest List */}
            <div className="lg:col-span-2 space-y-4 lg:space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-xl lg:text-2xl font-bold text-foreground flex items-center gap-2">
                    <QrCode className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                    Invitados
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    Genera códigos QR para tus visitas
                  </p>
                </div>
                <Dialog open={showDialog} onOpenChange={setShowDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full sm:w-auto">
                      <Plus className="h-4 w-4 mr-2" />
                      Nuevo Invitado
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Registrar Nuevo Invitado</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="guest-name">Nombre del Invitado</Label>
                        <Input
                          id="guest-name"
                          placeholder="Nombre completo"
                          value={newGuest.name}
                          onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guest-phone">Teléfono (opcional)</Label>
                        <Input
                          id="guest-phone"
                          placeholder="+52 55 1234 5678"
                          value={newGuest.phone}
                          onChange={(e) => setNewGuest({ ...newGuest, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guest-vehicle">Placa del Vehículo (opcional)</Label>
                        <Input
                          id="guest-vehicle"
                          placeholder="ABC-123"
                          value={newGuest.vehiclePlate}
                          onChange={(e) => setNewGuest({ ...newGuest, vehiclePlate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tipo de Acceso</Label>
                        <Select
                          value={newGuest.accessType}
                          onValueChange={(value) => setNewGuest({ ...newGuest, accessType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="single">Único (24 horas)</SelectItem>
                            <SelectItem value="multiple">Múltiple (7 días)</SelectItem>
                            <SelectItem value="temporary">Temporal (1 mes)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowDialog(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleCreateGuest} disabled={!newGuest.name}>
                        <QrCode className="h-4 w-4 mr-2" />
                        Generar QR
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 lg:gap-4">
                <Card>
                  <CardContent className="p-3 lg:p-4 text-center">
                    <div className="text-xl lg:text-2xl font-bold text-accent">{activeGuests.length}</div>
                    <div className="text-xs text-muted-foreground">Activos</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3 lg:p-4 text-center">
                    <div className="text-xl lg:text-2xl font-bold text-foreground">{usedGuests.length}</div>
                    <div className="text-xs text-muted-foreground">Usados</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-3 lg:p-4 text-center">
                    <div className="text-xl lg:text-2xl font-bold text-muted-foreground">{expiredGuests.length}</div>
                    <div className="text-xs text-muted-foreground">Expirados</div>
                  </CardContent>
                </Card>
              </div>

              {/* Guest List */}
              <div className="space-y-3 lg:space-y-4">
                <h2 className="font-semibold text-foreground text-sm lg:text-base">Invitados Recientes</h2>
                {guestList.length > 0 ? (
                  guestList.map((guest) => (
                    <Card
                      key={guest.id}
                      className={`cursor-pointer transition-all ${selectedGuest?.id === guest.id
                          ? 'ring-2 ring-primary'
                          : 'hover:shadow-md'
                        }`}
                      onClick={() => setSelectedGuest(guest)}
                    >
                      <CardContent className="p-3 lg:p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="h-10 w-10 lg:h-12 lg:w-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                              <User className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-semibold text-foreground text-sm lg:text-base truncate">{guest.name}</h3>
                              <div className="flex items-center gap-2 lg:gap-3 text-xs lg:text-sm text-muted-foreground">
                                {guest.phone && (
                                  <span className="flex items-center gap-1 truncate">
                                    <Phone className="h-3 w-3 shrink-0" />
                                    <span className="hidden sm:inline">{guest.phone}</span>
                                  </span>
                                )}
                                {guest.vehiclePlate && (
                                  <span className="flex items-center gap-1">
                                    <Car className="h-3 w-3 shrink-0" />
                                    {guest.vehiclePlate}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
                            <div className="text-right hidden sm:block">
                              <Badge className={getStatusColor(guest.status)}>
                                {getStatusLabel(guest.status)}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                {getAccessTypeLabel(guest.accessType)}
                              </p>
                            </div>
                            <Badge className={`${getStatusColor(guest.status)} sm:hidden`}>
                              {getStatusLabel(guest.status)}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:bg-destructive/10 h-8 w-8"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeleteGuest(guest.id)
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <QrCode className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-medium text-foreground">Sin invitados</h3>
                    <p className="text-muted-foreground text-sm">
                      Crea tu primer código de acceso
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - QR Preview */}
            <div className="space-y-4 lg:space-y-6">
              <Card className="lg:sticky lg:top-8">
                <CardHeader className="pb-2">
                  <CardTitle className="text-center text-base lg:text-lg">Código QR</CardTitle>
                  <CardDescription className="text-center text-xs lg:text-sm">
                    {selectedGuest ? 'Comparte este código' : 'Selecciona un invitado'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 lg:space-y-6">
                  {selectedGuest ? (
                    <>
                      {/* QR Code Display */}
                      <div className="aspect-square bg-secondary rounded-2xl flex items-center justify-center p-6 lg:p-8">
                        <div className="w-full h-full bg-foreground rounded-xl flex items-center justify-center">
                          <QrCode className="h-24 w-24 lg:h-32 lg:w-32 text-background" />
                        </div>
                      </div>

                      {/* Guest Info */}
                      <div className="space-y-2 lg:space-y-3 text-sm">
                        <div className="flex items-center justify-between py-2 border-b">
                          <span className="text-muted-foreground">Invitado</span>
                          <span className="font-medium text-foreground truncate ml-2">{selectedGuest.name}</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b">
                          <span className="text-muted-foreground">Tipo</span>
                          <span className="font-medium text-foreground">
                            {getAccessTypeLabel(selectedGuest.accessType)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b">
                          <span className="text-muted-foreground">Válido hasta</span>
                          <span className="font-medium text-foreground text-xs lg:text-sm">
                            {formatDate(selectedGuest.validUntil)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                          <span className="text-muted-foreground">Estado</span>
                          <Badge className={getStatusColor(selectedGuest.status)}>
                            {getStatusLabel(selectedGuest.status)}
                          </Badge>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button className="flex-1" onClick={() => handleShare(selectedGuest)}>
                          <Share2 className="h-4 w-4 mr-2" />
                          Compartir
                        </Button>
                        <Button variant="outline" size="icon">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="aspect-square bg-secondary/50 rounded-2xl flex flex-col items-center justify-center text-muted-foreground">
                      <QrCode className="h-12 w-12 lg:h-16 lg:w-16 mb-4 opacity-30" />
                      <p className="text-sm">Selecciona un invitado</p>
                      <p className="text-xs">para ver su código QR</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
