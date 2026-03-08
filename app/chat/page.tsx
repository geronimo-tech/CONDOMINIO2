'use client'

import { useState, useRef, useEffect } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/lib/store'
import type { ChatMessage } from '@/lib/types'
import {
  Send,
  MessageCircle,
  Image as ImageIcon,
  Paperclip,
  Smile,
  MoreVertical,
  Users,
  Search,
  Phone,
  Video
} from 'lucide-react'

const chatRooms = [
  { id: 'general', name: 'General', icon: MessageCircle },
  { id: 'lotes-1-20', name: 'Lotes 1-20', icon: Users },
  { id: 'lotes-21-40', name: 'Lotes 21-40', icon: Users },
  { id: 'vecinos', name: 'Vecinos', icon: Users },
]

export default function ChatPage() {
  const { chatMessages, currentUser, residents, addChatMessage, markChatAsRead, getUnreadChatCount } = useAppStore()
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages)
  const [newMessage, setNewMessage] = useState('')
  const [activeRoom, setActiveRoom] = useState('general')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    // Mark as read when viewing
    markChatAsRead()
    scrollToBottom()
  }, [markChatAsRead])

  useEffect(() => {
    setMessages(chatMessages)
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !currentUser) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      senderName: currentUser.name,
      content: newMessage,
      timestamp: new Date(),
      type: 'text'
    }

    addChatMessage(message)
    setNewMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const formatDate = (date: Date) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Hoy'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Ayer'
    }
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short'
    }).format(date)
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const isOwnMessage = (senderId: string) => senderId === currentUser?.id

  const groupMessagesByDate = () => {
    const groups: { [key: string]: ChatMessage[] } = {}
    messages.forEach(msg => {
      const dateKey = msg.timestamp.toDateString()
      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(msg)
    })
    return groups
  }

  const messageGroups = groupMessagesByDate()
  const activeRoomData = chatRooms.find(r => r.id === activeRoom)
  const onlineCount = residents.length

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 flex flex-col lg:flex-row pt-16 lg:pt-0 h-screen">
        {/* Chat Rooms Sidebar - Hidden on mobile */}
        <div className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r bg-card overflow-x-auto lg:overflow-x-visible">
          <div className="p-4 border-b hidden lg:block">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-primary" />
              Chats
            </h2>
          </div>

          <div className="p-2 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible">
            {chatRooms.map(room => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors whitespace-nowrap ${activeRoom === room.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-secondary text-foreground'
                  }`}
              >
                <div className={`h-8 w-8 lg:h-10 lg:w-10 rounded-full flex items-center justify-center shrink-0 ${activeRoom === room.id
                    ? 'bg-primary-foreground/20'
                    : 'bg-secondary'
                  }`}>
                  <room.icon className="h-4 w-4 lg:h-5 lg:w-5" />
                </div>
                <div className="text-left hidden lg:block">
                  <p className="font-medium text-sm">{room.name}</p>
                  <p className={`text-xs ${activeRoom === room.id
                      ? 'text-primary-foreground/70'
                      : 'text-muted-foreground'
                    }`}>
                    {room.id === 'general' ? `${onlineCount} miembros` : 'Grupo'}
                  </p>
                </div>
                <span className="lg:hidden text-sm">{room.name}</span>
              </button>
            ))}
          </div>

          {/* Online Users - Desktop Only */}
          <div className="p-4 border-t hidden lg:block">
            <p className="text-xs font-medium text-muted-foreground mb-3">EN LÍNEA</p>
            <div className="space-y-2">
              {residents.slice(0, 4).map(resident => (
                <div key={resident.id} className="flex items-center gap-2">
                  <div className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                        {getInitials(resident.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-accent rounded-full border-2 border-card" />
                  </div>
                  <span className="text-sm text-foreground truncate">{resident.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Chat Header */}
          <div className="h-14 lg:h-16 border-b bg-card flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 lg:h-10 lg:w-10 rounded-full bg-primary flex items-center justify-center">
                {activeRoomData && <activeRoomData.icon className="h-4 w-4 lg:h-5 lg:w-5 text-primary-foreground" />}
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm lg:text-base">{activeRoomData?.name}</h3>
                <p className="text-xs text-muted-foreground hidden sm:block">{onlineCount} miembros</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hidden sm:flex">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {Object.entries(messageGroups).map(([dateKey, dateMessages]) => (
              <div key={dateKey}>
                <div className="flex items-center justify-center mb-4">
                  <Badge variant="secondary" className="text-xs font-normal">
                    {formatDate(new Date(dateKey))}
                  </Badge>
                </div>
                <div className="space-y-4">
                  {dateMessages.map((message, index) => {
                    const isOwn = isOwnMessage(message.senderId)
                    const showAvatar = index === 0 ||
                      dateMessages[index - 1].senderId !== message.senderId

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-2 lg:gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}
                      >
                        {showAvatar ? (
                          <Avatar className="h-7 w-7 lg:h-8 lg:w-8 shrink-0">
                            <AvatarFallback className={`text-xs ${isOwn
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-secondary text-secondary-foreground'
                              }`}>
                              {getInitials(message.senderName)}
                            </AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="w-7 lg:w-8" />
                        )}
                        <div className={`max-w-[80%] lg:max-w-[70%] ${isOwn ? 'items-end' : 'items-start'}`}>
                          {showAvatar && !isOwn && (
                            <p className="text-xs font-medium text-muted-foreground mb-1">
                              {message.senderName}
                            </p>
                          )}
                          <div
                            className={`px-3 lg:px-4 py-2 lg:py-2.5 rounded-2xl ${isOwn
                                ? 'bg-primary text-primary-foreground rounded-br-md'
                                : 'bg-secondary text-secondary-foreground rounded-bl-md'
                              }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                          </div>
                          <p className={`text-xs text-muted-foreground mt-1 ${isOwn ? 'text-right' : ''}`}>
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-3 lg:p-4 border-t bg-card shrink-0">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="shrink-0 h-9 w-9 hidden sm:flex">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="shrink-0 h-9 w-9 hidden sm:flex">
                <ImageIcon className="h-5 w-5" />
              </Button>
              <Input
                placeholder="Escribe un mensaje..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button variant="ghost" size="icon" className="shrink-0 h-9 w-9 hidden sm:flex">
                <Smile className="h-5 w-5" />
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                size="icon"
                className="shrink-0 h-9 w-9"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
