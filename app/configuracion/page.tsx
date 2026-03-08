'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Settings,
  Bell,
  Shield,
  Smartphone,
  Moon,
  Sun,
  Globe,
  Mail,
  MessageCircle,
  AlertTriangle,
  Calendar,
  CreditCard,
  LogOut,
  Trash2,
  HelpCircle,
  FileText
} from 'lucide-react'

export default function ConfiguracionPage() {
  const [notifications, setNotifications] = useState({
    announcements: true,
    events: true,
    chat: true,
    payments: true,
    emergencies: true,
    push: true,
    email: false
  })

  const [preferences, setPreferences] = useState({
    theme: 'system',
    language: 'es'
  })

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Settings className="h-6 w-6 text-primary" />
              Configuración
            </h1>
            <p className="text-muted-foreground">
              Personaliza tu experiencia en la aplicación
            </p>
          </div>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Notificaciones
              </CardTitle>
              <CardDescription>
                Configura qué notificaciones deseas recibir
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Bell className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <Label htmlFor="announcements" className="font-medium">Avisos</Label>
                      <p className="text-sm text-muted-foreground">Avisos de la administración</p>
                    </div>
                  </div>
                  <Switch
                    id="announcements"
                    checked={notifications.announcements}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, announcements: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <Label htmlFor="events" className="font-medium">Eventos</Label>
                      <p className="text-sm text-muted-foreground">Recordatorios de eventos</p>
                    </div>
                  </div>
                  <Switch
                    id="events"
                    checked={notifications.events}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, events: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MessageCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <Label htmlFor="chat" className="font-medium">Mensajes</Label>
                      <p className="text-sm text-muted-foreground">Mensajes del chat vecinal</p>
                    </div>
                  </div>
                  <Switch
                    id="chat"
                    checked={notifications.chat}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, chat: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <Label htmlFor="payments" className="font-medium">Pagos</Label>
                      <p className="text-sm text-muted-foreground">Recordatorios de pago</p>
                    </div>
                  </div>
                  <Switch
                    id="payments"
                    checked={notifications.payments}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, payments: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-destructive/10 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    </div>
                    <div>
                      <Label htmlFor="emergencies" className="font-medium">Emergencias</Label>
                      <p className="text-sm text-muted-foreground">Alertas de emergencia (recomendado)</p>
                    </div>
                  </div>
                  <Switch
                    id="emergencies"
                    checked={notifications.emergencies}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emergencies: checked })}
                  />
                </div>
              </div>

              <div className="border-t pt-6 space-y-4">
                <h4 className="font-medium text-foreground">Canales de notificación</h4>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <Label htmlFor="push" className="font-medium">Notificaciones Push</Label>
                      <p className="text-sm text-muted-foreground">En tu dispositivo</p>
                    </div>
                  </div>
                  <Switch
                    id="push"
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <Label htmlFor="email" className="font-medium">Correo Electrónico</Label>
                      <p className="text-sm text-muted-foreground">Resumen diario</p>
                    </div>
                  </div>
                  <Switch
                    id="email"
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Preferencias
              </CardTitle>
              <CardDescription>
                Personaliza la apariencia de la aplicación
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Sun className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <Label className="font-medium">Tema</Label>
                    <p className="text-sm text-muted-foreground">Apariencia de la aplicación</p>
                  </div>
                </div>
                <Select
                  value={preferences.theme}
                  onValueChange={(value) => setPreferences({ ...preferences, theme: value })}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Claro</SelectItem>
                    <SelectItem value="dark">Oscuro</SelectItem>
                    <SelectItem value="system">Sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Globe className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <Label className="font-medium">Idioma</Label>
                    <p className="text-sm text-muted-foreground">Idioma de la interfaz</p>
                  </div>
                </div>
                <Select
                  value={preferences.language}
                  onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Seguridad
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                <Shield className="h-4 w-4 mr-3" />
                Cambiar contraseña
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Smartphone className="h-4 w-4 mr-3" />
                Dispositivos conectados
              </Button>
            </CardContent>
          </Card>

          {/* Help & Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                Ayuda y Soporte
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                <HelpCircle className="h-4 w-4 mr-3" />
                Centro de ayuda
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-3" />
                Términos y condiciones
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="h-4 w-4 mr-3" />
                Política de privacidad
              </Button>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Zona de Peligro
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive">
                <LogOut className="h-4 w-4 mr-3" />
                Cerrar sesión
              </Button>
              <Button variant="outline" className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive">
                <Trash2 className="h-4 w-4 mr-3" />
                Eliminar mi cuenta
              </Button>
            </CardContent>
          </Card>

          {/* Version */}
          <div className="text-center text-sm text-muted-foreground py-4">
            <p>MiCondominio v1.0.0</p>
            <p>Residencial Las Palmas</p>
          </div>
        </div>
      </main>
    </div>
  )
}
