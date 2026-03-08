'use client'

import { useState, useEffect } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/lib/store'
import {
  Bell,
  Search,
  Pin,
  Calendar,
  AlertTriangle,
  Shield,
  Wrench,
  Info,
  ChevronRight
} from 'lucide-react'

export default function AvisosPage() {
  const { announcements, markAnnouncementRead, markAllAnnouncementsRead, readAnnouncementIds } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  // Mark all as read when viewing the page
  useEffect(() => {
    markAllAnnouncementsRead()
  }, [markAllAnnouncementsRead])

  const filterAnnouncements = () => {
    let filtered = announcements

    if (searchQuery) {
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (activeTab !== 'all') {
      filtered = filtered.filter(a => a.type === activeTab)
    }

    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return b.createdAt.getTime() - a.createdAt.getTime()
    })
  }

  const filteredAnnouncements = filterAnnouncements()

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return <AlertTriangle className="h-5 w-5" />
      case 'security': return <Shield className="h-5 w-5" />
      case 'maintenance': return <Wrench className="h-5 w-5" />
      default: return <Info className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-destructive text-destructive-foreground border-destructive'
      case 'security': return 'bg-accent text-accent-foreground border-accent'
      case 'maintenance': return 'bg-warning text-warning-foreground border-warning'
      default: return 'bg-secondary text-secondary-foreground border-secondary'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'urgent': return 'Urgente'
      case 'security': return 'Seguridad'
      case 'maintenance': return 'Mantenimiento'
      default: return 'General'
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date)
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
                <Bell className="h-6 w-6 text-primary" />
                Avisos
              </h1>
              <p className="text-muted-foreground">
                Mantente informado de las novedades del condominio
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar avisos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="urgent">Urgentes</TabsTrigger>
              <TabsTrigger value="security">Seguridad</TabsTrigger>
              <TabsTrigger value="maintenance">Mant.</TabsTrigger>
              <TabsTrigger value="general">General</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6 space-y-4">
              {filteredAnnouncements.length > 0 ? (
                filteredAnnouncements.map((announcement) => (
                  <Card
                    key={announcement.id}
                    className={`border-l-4 ${announcement.isPinned ? 'border-l-primary' : 'border-l-transparent'} hover:shadow-md transition-shadow`}
                  >
                    <CardContent className="p-4 lg:p-6">
                      <div className="flex items-start gap-3 lg:gap-4">
                        <div className={`p-2 lg:p-3 rounded-xl ${getTypeColor(announcement.type)} shrink-0`}>
                          {getTypeIcon(announcement.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge className={getTypeColor(announcement.type)}>
                              {getTypeLabel(announcement.type)}
                            </Badge>
                            {announcement.isPinned && (
                              <Badge variant="outline" className="text-xs flex items-center gap-1">
                                <Pin className="h-3 w-3" />
                                Fijado
                              </Badge>
                            )}
                          </div>
                          <h3 className="text-base lg:text-lg font-semibold text-foreground mb-2">
                            {announcement.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                            {announcement.content}
                          </p>
                          <div className="flex items-center gap-4 mt-4 text-xs lg:text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 lg:h-4 lg:w-4" />
                              {formatDate(announcement.createdAt)}
                            </span>
                            <span>Por: {announcement.author}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium text-foreground">No hay avisos</h3>
                  <p className="text-muted-foreground">
                    No se encontraron avisos con los filtros seleccionados
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
