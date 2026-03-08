'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Announcement, ChatMessage, Payment, Guest, Poll } from './types'
import { residents as initialResidents, announcements as initialAnnouncements, chatMessages as initialChatMessages, payments as initialPayments, guests as initialGuests, polls as initialPolls } from './mock-data'

interface AppState {
  // User
  currentUser: User | null
  isAdmin: boolean
  setCurrentUser: (user: User | null) => void
  
  // Residents
  residents: User[]
  addResident: (resident: User) => void
  updateResident: (id: string, data: Partial<User>) => void
  deleteResident: (id: string) => void
  
  // Announcements
  announcements: Announcement[]
  readAnnouncementIds: string[]
  addAnnouncement: (announcement: Announcement) => void
  markAnnouncementRead: (id: string) => void
  markAllAnnouncementsRead: () => void
  getUnreadAnnouncementCount: () => number
  
  // Chat
  chatMessages: ChatMessage[]
  lastReadMessageId: string | null
  addChatMessage: (message: ChatMessage) => void
  markChatAsRead: () => void
  getUnreadChatCount: () => number
  
  // Payments
  payments: Payment[]
  addPayment: (payment: Payment) => void
  markPaymentPaid: (id: string) => void
  
  // Guests
  guests: Guest[]
  addGuest: (guest: Guest) => void
  updateGuestStatus: (id: string, status: Guest['status']) => void
  
  // Polls
  polls: Poll[]
  addPoll: (poll: Poll) => void
  voteOnPoll: (pollId: string, optionId: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // User
      currentUser: initialResidents[0],
      isAdmin: initialResidents[0].role === 'admin',
      setCurrentUser: (user) => set({ currentUser: user, isAdmin: user?.role === 'admin' }),
      
      // Residents
      residents: initialResidents,
      addResident: (resident) => set((state) => ({ 
        residents: [...state.residents, resident] 
      })),
      updateResident: (id, data) => set((state) => ({
        residents: state.residents.map(r => r.id === id ? { ...r, ...data } : r)
      })),
      deleteResident: (id) => set((state) => ({
        residents: state.residents.filter(r => r.id !== id)
      })),
      
      // Announcements
      announcements: initialAnnouncements,
      readAnnouncementIds: [],
      addAnnouncement: (announcement) => set((state) => ({ 
        announcements: [announcement, ...state.announcements] 
      })),
      markAnnouncementRead: (id) => set((state) => ({
        readAnnouncementIds: state.readAnnouncementIds.includes(id) 
          ? state.readAnnouncementIds 
          : [...state.readAnnouncementIds, id]
      })),
      markAllAnnouncementsRead: () => set((state) => ({
        readAnnouncementIds: state.announcements.map(a => a.id)
      })),
      getUnreadAnnouncementCount: () => {
        const state = get()
        return state.announcements.filter(a => !state.readAnnouncementIds.includes(a.id)).length
      },
      
      // Chat
      chatMessages: initialChatMessages,
      lastReadMessageId: null,
      addChatMessage: (message) => set((state) => ({ 
        chatMessages: [...state.chatMessages, message] 
      })),
      markChatAsRead: () => set((state) => ({
        lastReadMessageId: state.chatMessages.length > 0 
          ? state.chatMessages[state.chatMessages.length - 1].id 
          : null
      })),
      getUnreadChatCount: () => {
        const state = get()
        if (!state.lastReadMessageId) {
          return state.chatMessages.filter(m => m.senderId !== state.currentUser?.id).length
        }
        const lastReadIndex = state.chatMessages.findIndex(m => m.id === state.lastReadMessageId)
        return state.chatMessages.slice(lastReadIndex + 1).filter(m => m.senderId !== state.currentUser?.id).length
      },
      
      // Payments
      payments: initialPayments,
      addPayment: (payment) => set((state) => ({ 
        payments: [...state.payments, payment] 
      })),
      markPaymentPaid: (id) => set((state) => ({
        payments: state.payments.map(p => 
          p.id === id ? { ...p, status: 'paid' as const, paidDate: new Date() } : p
        )
      })),
      
      // Guests
      guests: initialGuests,
      addGuest: (guest) => set((state) => ({ 
        guests: [...state.guests, guest] 
      })),
      updateGuestStatus: (id, status) => set((state) => ({
        guests: state.guests.map(g => g.id === id ? { ...g, status } : g)
      })),
      
      // Polls
      polls: initialPolls,
      addPoll: (poll) => set((state) => ({ 
        polls: [poll, ...state.polls] 
      })),
      voteOnPoll: (pollId, optionId) => set((state) => ({
        polls: state.polls.map(p => 
          p.id === pollId 
            ? {
                ...p,
                options: p.options.map(o => 
                  o.id === optionId ? { ...o, votes: o.votes + 1 } : o
                )
              }
            : p
        )
      })),
    }),
    {
      name: 'micondominio-storage',
      partialize: (state) => ({
        readAnnouncementIds: state.readAnnouncementIds,
        lastReadMessageId: state.lastReadMessageId,
      })
    }
  )
)
