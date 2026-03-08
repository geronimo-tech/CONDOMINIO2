'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { useAppStore } from '@/lib/store'
import type { User, Announcement } from '@/lib/types'
import {
  ShieldCheck,
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Home,
  Phone,
  Mail,
  Bell,
  Vote,
  CreditCard,
  MoreVertical,
  UserPlus,
  Megaphone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

export default function AdminPage() {
  const { 
    residents, 
    addResident, 
    updateResident, 
    deleteResident,
    announcements,
    addAnnouncement,
    payments,
    isAdmin
  } = useAppStore()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddResident, setShowAddResident] = useState(false)
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false)
  const [editingResident, setEditingResident] = useState<User | null>(null)
  
  // New resident form
  const [newResident, setNewResident] = useState({
    name: '',
    email: '',
    phone: '',
    lote: '',
    role: 'resident' as User['role'],
    isOwner: true
  })

  // New announcement form
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    type: 'general' as Announcement['type'],
    isPinned: false
  })

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen bg-background">
        <AppSidebar />
        <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8 flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-8 text-center">
              <AlertCircle className="h-12 w-12 mx-auto text-destructive mb-4" />
              <h2 className="text-xl font-bold text-foreground mb-2">Acceso Denegado</h2>
              <p className="text-muted-foreground">
                No tienes permisos de administrador para acceder a esta sección.
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const filteredResidents = residents.filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.lote.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddResident = () => {
    const resident: User = {
      id: Date.now().toString(),
      ...newResident
    }
    addResident(resident)
    setNewResident({
      name: '',
      email: '',
      phone: '',
      lote: '',
      role: 'resident',
      isOwner: true
    })
    setShowAddResident(false)
  }

  const handleUpdateResident = () => {
    if (editingResident) {
      updateResident(editingResident.id, editingResident)
      setEditingResident(null)
    }
  }

  const handleAddAnnouncement = () => {
    const announcement: Announcement = {
      id: Date.now().toString(),
      ...newAnnouncement,
      createdAt: new Date(),
      author: 'Administración'
    }
    addAnnouncement(announcement)
    setNewAnnouncement({
      title: '',
      content: '',
      type: 'general',
      isPinned: false
    })
    setShowAddAnnouncement(false)
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const pendingPaymentsCount = payments.filter(p => p.status === 'pending').length
  const paidPaymentsCount = payments.filter(p => p.status === 'paid').length

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                Panel de Administración
              </h1>
              <p className="text-muted-foreground">
                Gestiona residentes, avisos y pagos
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{residents.length}</p>
                    <p className="text-xs text-muted-foreground">Residentes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Bell className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{announcements.length}</p>
                    <p className="text-xs text-muted-foreground">Avisos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-warning/10 rounded-xl flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{pendingPaymentsCount}</p>
                    <p className="text-xs text-muted-foreground">Pagos Pendientes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-chart-2/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-chart-2" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{paidPaymentsCount}</p>
                    <p className="text-xs text-muted-foreground">Pagos Recibidos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Tabs */}
          <Tabs defaultValue="residents">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="residents">Residentes</TabsTrigger>
              <TabsTrigger value="announcements">Avisos</TabsTrigger>
              <TabsTrigger value="payments">Pagos</TabsTrigger>
            </TabsList>

            {/* Residents Tab */}
            <TabsContent value="residents" className="mt-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre, lote o email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Dialog open={showAddResident} onOpenChange={setShowAddResident}>
                  <DialogTrigger asChild>
                    <Button>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Agregar Residente
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Agregar Nuevo Residente</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Nombre Completo</Label>
                        <Input
                          value={newResident.name}
                          onChange={(e) => setNewResident({ ...newResident, name: e.target.value })}
                          placeholder="Juan Pérez"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Lote / Casa</Label>
                          <Input
                            value={newResident.lote}
                            onChange={(e) => setNewResident({ ...newResident, lote: e.target.value })}
                            placeholder="15"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Rol</Label>
                          <Select
                            value={newResident.role}
                            onValueChange={(value: User['role']) => setNewResident({ ...newResident, role: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="resident">Residente</SelectItem>
                              <SelectItem value="admin">Administrador</SelectItem>
                              <SelectItem value="security">Seguridad</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={newResident.email}
                          onChange={(e) => setNewResident({ ...newResident, email: e.target.value })}
                          placeholder="juan@email.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Teléfono</Label>
                        <Input
                          value={newResident.phone}
                          onChange={(e) => setNewResident({ ...newResident, phone: e.target.value })}
                          placeholder="+52 55 1234 5678"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={newResident.isOwner}
                          onCheckedChange={(checked) => setNewResident({ ...newResident, isOwner: checked })}
                        />
                        <Label>Es propietario</Label>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowAddResident(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleAddResident} disabled={!newResident.name || !newResident.lote}>
                        Agregar
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Residents List */}
              <div className="grid gap-4">
                {filteredResidents.map((resident) => (
                  <Card key={resident.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {getInitials(resident.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-foreground">{resident.name}</h3>
                            <Badge variant={resident.role === 'admin' ? 'default' : 'secondary'}>
                              {resident.role === 'admin' ? 'Admin' : resident.role === 'security' ? 'Seguridad' : 'Residente'}
                            </Badge>
                            {resident.isOwner && (
                              <Badge variant="outline">Propietario</Badge>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-4 mt-1 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Home className="h-3 w-3" />
                              Lote {resident.lote}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {resident.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {resident.email}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Dialog open={editingResident?.id === resident.id} onOpenChange={(open) => !open && setEditingResident(null)}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setEditingResident(resident)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Editar Residente</DialogTitle>
                              </DialogHeader>
                              {editingResident && (
                                <div className="space-y-4 py-4">
                                  <div className="space-y-2">
                                    <Label>Nombre Completo</Label>
                                    <Input
                                      value={editingResident.name}
                                      onChange={(e) => setEditingResident({ ...editingResident, name: e.target.value })}
                                    />
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label>Lote / Casa</Label>
                                      <Input
                                        value={editingResident.lote}
                                        onChange={(e) => setEditingResident({ ...editingResident, lote: e.target.value })}
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label>Rol</Label>
                                      <Select
                                        value={editingResident.role}
                                        onValueChange={(value: User['role']) => setEditingResident({ ...editingResident, role: value })}
                                      >
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="resident">Residente</SelectItem>
                                          <SelectItem value="admin">Administrador</SelectItem>
                                          <SelectItem value="security">Seguridad</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input
                                      type="email"
                                      value={editingResident.email}
                                      onChange={(e) => setEditingResident({ ...editingResident, email: e.target.value })}
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Teléfono</Label>
                                    <Input
                                      value={editingResident.phone}
                                      onChange={(e) => setEditingResident({ ...editingResident, phone: e.target.value })}
                                    />
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Switch
                                      checked={editingResident.isOwner}
                                      onCheckedChange={(checked) => setEditingResident({ ...editingResident, isOwner: checked })}
                                    />
                                    <Label>Es propietario</Label>
                                  </div>
                                </div>
                              )}
                              <DialogFooter>
                                <Button variant="outline" onClick={() => setEditingResident(null)}>
                                  Cancelar
                                </Button>
                                <Button onClick={handleUpdateResident}>
                                  Guardar
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="outline"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => deleteResident(resident.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Announcements Tab */}
            <TabsContent value="announcements" className="mt-6 space-y-4">
              <div className="flex justify-end">
                <Dialog open={showAddAnnouncement} onOpenChange={setShowAddAnnouncement}>
                  <DialogTrigger asChild>
                    <Button>
                      <Megaphone className="h-4 w-4 mr-2" />
                      Crear Aviso
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Crear Nuevo Aviso</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Título</Label>
                        <Input
                          value={newAnnouncement.title}
                          onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                          placeholder="Título del aviso"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tipo</Label>
                        <Select
                          value={newAnnouncement.type}
                          onValueChange={(value: Announcement['type']) => setNewAnnouncement({ ...newAnnouncement, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General</SelectItem>
                            <SelectItem value="maintenance">Mantenimiento</SelectItem>
                            <SelectItem value="security">Seguridad</SelectItem>
                            <SelectItem value="urgent">Urgente</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Contenido</Label>
                        <Textarea
                          value={newAnnouncement.content}
                          onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                          placeholder="Escribe el contenido del aviso..."
                          rows={4}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={newAnnouncement.isPinned}
                          onCheckedChange={(checked) => setNewAnnouncement({ ...newAnnouncement, isPinned: checked })}
                        />
                        <Label>Fijar en la parte superior</Label>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowAddAnnouncement(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleAddAnnouncement} disabled={!newAnnouncement.title || !newAnnouncement.content}>
                        Publicar
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <Card key={announcement.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={
                              announcement.type === 'urgent' ? 'destructive' :
                              announcement.type === 'security' ? 'default' :
                              announcement.type === 'maintenance' ? 'secondary' :
                              'outline'
                            }>
                              {announcement.type === 'urgent' ? 'Urgente' :
                               announcement.type === 'security' ? 'Seguridad' :
                               announcement.type === 'maintenance' ? 'Mantenimiento' :
                               'General'}
                            </Badge>
                            {announcement.isPinned && (
                              <Badge variant="outline">Fijado</Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-foreground">{announcement.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{announcement.content}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(announcement.createdAt)}
                          </p>
                        </div>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="payments" className="mt-6 space-y-4">
              <div className="space-y-4">
                {payments.map((payment) => (
                  <Card key={payment.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            payment.status === 'paid' ? 'bg-chart-2/10' : 'bg-warning/10'
                          }`}>
                            {payment.status === 'paid' ? (
                              <CheckCircle2 className="h-5 w-5 text-chart-2" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-warning" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{payment.concept}</h3>
                            <p className="text-sm text-muted-foreground">
                              {payment.month} {payment.year}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-foreground">
                            ${payment.amount.toLocaleString('es-MX')}
                          </p>
                          <Badge variant={payment.status === 'paid' ? 'secondary' : 'destructive'}>
                            {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
