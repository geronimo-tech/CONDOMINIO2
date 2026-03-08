// Types for the Condominium App

export interface User {
  id: string
  name: string
  email: string
  phone: string
  lote: string // Numero de lote o casa
  avatar?: string
  role: 'resident' | 'admin' | 'security'
  isOwner: boolean
  emergencyContact?: {
    name: string
    phone: string
    relationship: string
  }
}

export interface Announcement {
  id: string
  title: string
  content: string
  type: 'general' | 'maintenance' | 'security' | 'urgent'
  createdAt: Date
  author: string
  isPinned: boolean
}

export interface Event {
  id: string
  title: string
  description: string
  date: Date
  time: string
  location: string
  organizer: string
  attendees: string[]
  maxCapacity?: number
  category: 'social' | 'meeting' | 'maintenance' | 'sports'
}

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: Date
  type: 'text' | 'image' | 'system'
}

export interface Poll {
  id: string
  title: string
  description: string
  options: PollOption[]
  createdAt: Date
  endsAt: Date
  createdBy: string
  isAnonymous: boolean
  status: 'active' | 'ended'
}

export interface PollOption {
  id: string
  text: string
  votes: number
}

export interface Payment {
  id: string
  concept: string
  amount: number
  dueDate: Date
  paidDate?: Date
  status: 'pending' | 'paid' | 'overdue'
  month: string
  year: number
}

export interface Guest {
  id: string
  name: string
  phone?: string
  vehiclePlate?: string
  hostLote: string
  hostName: string
  validFrom: Date
  validUntil: Date
  qrCode: string
  accessType: 'single' | 'multiple' | 'temporary'
  status: 'active' | 'used' | 'expired'
}

export interface Emergency {
  id: string
  type: 'medical' | 'fire' | 'security' | 'maintenance'
  reportedBy: string
  lote: string
  description: string
  status: 'reported' | 'responding' | 'resolved'
  createdAt: Date
  resolvedAt?: Date
}

export interface AccessLog {
  id: string
  type: 'entry' | 'exit'
  personType: 'resident' | 'guest' | 'delivery' | 'service'
  name: string
  lote?: string
  timestamp: Date
  registeredBy: string
}

export interface Amenity {
  id: string
  name: string
  description: string
  capacity: number
  reservations: Reservation[]
}

export interface Reservation {
  id: string
  amenityId: string
  userId: string
  date: Date
  startTime: string
  endTime: string
  status: 'pending' | 'confirmed' | 'cancelled'
}
