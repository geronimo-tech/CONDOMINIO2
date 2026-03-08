'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/lib/store'
import {
  User,
  Phone,
  Mail,
  Home,
  Shield,
  Edit2,
  Save,
  X,
  AlertTriangle,
  QrCode,
  Bell,
  Key
} from 'lucide-react'

export default function PerfilPage() {
  const { currentUser, payments, guests } = useAppStore()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    emergencyName: currentUser?.emergencyContact?.name || '',
    emergencyPhone: currentUser?.emergencyContact?.phone || '',
    emergencyRelation: currentUser?.emergencyContact?.relationship || ''
  })

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const pendingPayments = payments.filter(p => p.status === 'pending')
  const activeGuests = guests.filter(g => g.status === 'active')

  const handleSave = () => {
    setIsEditing(false)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-foreground">Mi Perfil</h1>
              <p className="text-muted-foreground text-sm lg:text-base">Gestiona tu información personal</p>
            </div>
            <Button
              variant={isEditing ? "outline" : "default"}
              onClick={() => setIsEditing(!isEditing)}
              size="sm"
              className="w-full sm:w-auto"
            >
              {isEditing ? (
                <>
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </>
              ) : (
                <>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Editar
                </>
              )}
            </Button>
          </div>

          {/* Profile Card */}
          <Card>
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 lg:gap-6">
                <div className="relative">
                  <Avatar className="h-20 w-20 lg:h-24 lg:w-24 border-4 border-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl lg:text-2xl font-bold">
                      {currentUser ? getInitials(currentUser.name) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                  {currentUser?.isOwner && (
                    <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs">
                      Propietario
                    </Badge>
                  )}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-lg lg:text-xl font-bold text-foreground">{currentUser?.name || 'Usuario'}</h2>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 lg:gap-4 mt-2 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1">
                      <Home className="h-4 w-4" />
                      Lote {currentUser?.lote || '-'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-center p-3 bg-secondary rounded-xl">
                    <p className="text-xl lg:text-2xl font-bold text-foreground">{pendingPayments.length}</p>
                    <p className="text-xs text-muted-foreground">Pagos Pend.</p>
                  </div>
                  <div className="text-center p-3 bg-secondary rounded-xl">
                    <p className="text-xl lg:text-2xl font-bold text-foreground">{activeGuests.length}</p>
                    <p className="text-xs text-muted-foreground">Invitados</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="info" className="space-y-4 lg:space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="info" className="text-xs lg:text-sm">Información</TabsTrigger>
              <TabsTrigger value="emergency" className="text-xs lg:text-sm">Emergencia</TabsTrigger>
              <TabsTrigger value="security" className="text-xs lg:text-sm">Seguridad</TabsTrigger>
            </TabsList>

            <TabsContent value="info">
              <Card>
                <CardHeader className="pb-2 lg:pb-4">
                  <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
                    <User className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    Información Personal
                  </CardTitle>
                  <CardDescription className="text-xs lg:text-sm">
                    Datos de contacto y ubicación
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 lg:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm">Nombre Completo</Label>
                      {isEditing ? (
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm">{formData.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm">Correo Electrónico</Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm truncate">{formData.email}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm">Teléfono</Label>
                      {isEditing ? (
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm">{formData.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Ubicación</Label>
                      <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                        <Home className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground text-sm">
                          Lote {currentUser?.lote || '-'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex justify-end gap-2">
                      <Button onClick={handleSave} size="sm">
                        <Save className="h-4 w-4 mr-2" />
                        Guardar
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="emergency">
              <Card>
                <CardHeader className="pb-2 lg:pb-4">
                  <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
                    <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5 text-destructive" />
                    Contacto de Emergencia
                  </CardTitle>
                  <CardDescription className="text-xs lg:text-sm">
                    Persona a contactar en caso de emergencia
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 lg:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyName" className="text-sm">Nombre</Label>
                      {isEditing ? (
                        <Input
                          id="emergencyName"
                          value={formData.emergencyName}
                          onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm">{formData.emergencyName || '-'}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone" className="text-sm">Teléfono</Label>
                      {isEditing ? (
                        <Input
                          id="emergencyPhone"
                          value={formData.emergencyPhone}
                          onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm">{formData.emergencyPhone || '-'}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="emergencyRelation" className="text-sm">Relación</Label>
                      {isEditing ? (
                        <Input
                          id="emergencyRelation"
                          value={formData.emergencyRelation}
                          onChange={(e) => setFormData({ ...formData, emergencyRelation: e.target.value })}
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
                          <Shield className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground text-sm">{formData.emergencyRelation || '-'}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex justify-end gap-2">
                      <Button onClick={handleSave} size="sm">
                        <Save className="h-4 w-4 mr-2" />
                        Guardar
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card>
                <CardHeader className="pb-2 lg:pb-4">
                  <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
                    <Key className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    Seguridad de la Cuenta
                  </CardTitle>
                  <CardDescription className="text-xs lg:text-sm">
                    Configuración de acceso y notificaciones
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 lg:space-y-4">
                  <div className="flex items-center justify-between p-3 lg:p-4 bg-secondary rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 lg:h-10 lg:w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Key className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Cambiar Contraseña</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">Actualiza tu contraseña</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Cambiar</Button>
                  </div>

                  <div className="flex items-center justify-between p-3 lg:p-4 bg-secondary rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 lg:h-10 lg:w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Bell className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Notificaciones</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">Avisos y emergencias</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Configurar</Button>
                  </div>

                  <div className="flex items-center justify-between p-3 lg:p-4 bg-secondary rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 lg:h-10 lg:w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <QrCode className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Mi QR de Acceso</p>
                        <p className="text-xs text-muted-foreground hidden sm:block">Código para acceso rápido</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Ver QR</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
