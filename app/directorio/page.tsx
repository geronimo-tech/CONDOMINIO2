'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/lib/store'
import {
  Search,
  Phone,
  MessageCircle,
  Users,
  Home,
  PhoneCall
} from 'lucide-react'

export default function DirectorioPage() {
  const { residents } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [calling, setCalling] = useState<string | null>(null)

  const filteredResidents = residents.filter(resident => {
    const matchesSearch = resident.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resident.lote.includes(searchQuery)
    return matchesSearch
  })

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-primary text-primary-foreground'
      case 'security': return 'bg-accent text-accent-foreground'
      default: return 'bg-secondary text-secondary-foreground'
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Admin'
      case 'security': return 'Seguridad'
      default: return 'Residente'
    }
  }

  const handleCall = (phone: string, name: string) => {
    setCalling(name)
    window.location.href = `tel:${phone.replace(/\s/g, '')}`
    setTimeout(() => setCalling(null), 2000)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-6xl mx-auto space-y-4 lg:space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-foreground flex items-center gap-2">
                <Users className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                Directorio
              </h1>
              <p className="text-muted-foreground text-sm">
                {filteredResidents.length} vecinos registrados
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o lote..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Residents Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
            {filteredResidents.map((resident) => (
              <Card key={resident.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 lg:p-5">
                  <div className="flex items-start gap-3 lg:gap-4">
                    <Avatar className="h-12 w-12 lg:h-14 lg:w-14 border-2 border-primary shrink-0">
                      <AvatarFallback className="bg-primary text-primary-foreground font-medium text-sm lg:text-base">
                        {getInitials(resident.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-semibold text-foreground text-sm lg:text-base truncate">
                          {resident.name}
                        </h3>
                        {resident.isOwner && (
                          <Badge variant="outline" className="text-xs shrink-0">
                            Propietario
                          </Badge>
                        )}
                      </div>
                      <Badge className={`${getRoleColor(resident.role)} text-xs mb-2`}>
                        {getRoleLabel(resident.role)}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Home className="h-3.5 w-3.5" />
                        <span>Lote {resident.lote}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleCall(resident.phone, resident.name)}
                    >
                      {calling === resident.name ? (
                        <PhoneCall className="h-4 w-4 mr-2 animate-pulse text-accent" />
                      ) : (
                        <Phone className="h-4 w-4 mr-2" />
                      )}
                      Llamar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Mensaje
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredResidents.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-foreground">No se encontraron vecinos</h3>
              <p className="text-muted-foreground">Intenta con otros términos de búsqueda</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
