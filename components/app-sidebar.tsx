'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/lib/store'
import {
  Home,
  Bell,
  Calendar,
  MessageCircle,
  Vote,
  CreditCard,
  Users,
  QrCode,
  AlertTriangle,
  DoorOpen,
  Settings,
  LogOut,
  Menu,
  X,
  Building2,
  BookOpen,
  ShieldCheck
} from 'lucide-react'

export function AppSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [unreadAnnouncements, setUnreadAnnouncements] = useState(0)
  const [unreadChat, setUnreadChat] = useState(0)
  const pathname = usePathname()
  const { currentUser, isAdmin, getUnreadAnnouncementCount, getUnreadChatCount } = useAppStore()

  useEffect(() => {
    setUnreadAnnouncements(getUnreadAnnouncementCount())
    setUnreadChat(getUnreadChatCount())
  }, [getUnreadAnnouncementCount, getUnreadChatCount])

  const navigation = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Avisos', href: '/avisos', icon: Bell, badge: unreadAnnouncements > 0 ? unreadAnnouncements : undefined },
    { name: 'Eventos', href: '/eventos', icon: Calendar },
    { name: 'Chat', href: '/chat', icon: MessageCircle, badge: unreadChat > 0 ? unreadChat : undefined },
    { name: 'Votaciones', href: '/votaciones', icon: Vote },
    { name: 'Pagos', href: '/pagos', icon: CreditCard },
    { name: 'Directorio', href: '/directorio', icon: Users },
    { name: 'Invitados', href: '/invitados', icon: QrCode },
    { name: 'Emergencias', href: '/emergencias', icon: AlertTriangle },
    { name: 'Accesos', href: '/accesos', icon: DoorOpen },
    { name: 'Amenidades', href: '/amenidades', icon: Building2 },
    { name: 'Reglamento', href: '/reglamento', icon: BookOpen },
  ]

  // Add admin link if user is admin
  const adminNavigation = isAdmin ? [
    { name: 'Administración', href: '/admin', icon: ShieldCheck }
  ] : []

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden bg-card shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">MiCondominio</h1>
              <p className="text-xs text-sidebar-foreground/70">Residencial Las Palmas</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
                {item.badge && (
                  <Badge className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            )
          })}

          {/* Admin Section */}
          {adminNavigation.length > 0 && (
            <>
              <div className="h-px bg-sidebar-border my-3" />
              {adminNavigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </>
          )}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-sidebar-border">
          <Link
            href="/perfil"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-sidebar-accent transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <Avatar className="h-10 w-10 border-2 border-sidebar-primary">
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-sm font-medium">
                {currentUser ? getInitials(currentUser.name) : 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser?.name || 'Usuario'}</p>
              <p className="text-xs text-sidebar-foreground/60">
                Lote {currentUser?.lote || '-'}
                {isAdmin && <span className="ml-1 text-primary">(Admin)</span>}
              </p>
            </div>
          </Link>
          <div className="flex gap-2 mt-3">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 text-sidebar-foreground/70 hover:bg-sidebar-accent"
              asChild
            >
              <Link href="/configuracion">
                <Settings className="h-4 w-4 mr-2" />
                Ajustes
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
