import type { User, Announcement, Event, ChatMessage, Poll, Payment, Guest, Emergency, AccessLog } from './types'

export const currentUser: User = {
  id: '1',
  name: 'Rodrigo Espinoza',
  email: 'rodrigo.espinoza@email.com',
  phone: '+52 55 1234 5678',
  lote: '15',
  avatar: '',
  role: 'admin',
  isOwner: true,
  emergencyContact: {
    name: 'Valentina Espinoza',
    phone: '+52 55 8765 4321',
    relationship: 'Esposa'
  }
}

export const residents: User[] = [
  currentUser,
  {
    id: '2',
    name: 'Fernanda Ríos',
    email: 'fernanda.rios@email.com',
    phone: '+52 55 2345 6789',
    lote: '8',
    role: 'resident',
    isOwner: true
  },
  {
    id: '3',
    name: 'Arturo Delgado',
    email: 'arturo.delgado@email.com',
    phone: '+52 55 3456 7890',
    lote: '22',
    role: 'admin',
    isOwner: true
  },
  {
    id: '4',
    name: 'Camila Orozco',
    email: 'camila.orozco@email.com',
    phone: '+52 55 4567 8901',
    lote: '5',
    role: 'resident',
    isOwner: false
  },
  {
    id: '5',
    name: 'Santiago Vega',
    email: 'santiago.vega@email.com',
    phone: '+52 55 5678 9012',
    lote: '31',
    role: 'resident',
    isOwner: true
  },
  {
    id: '6',
    name: 'Gabriela Navarro',
    email: 'gabriela.navarro@email.com',
    phone: '+52 55 6789 0123',
    lote: '12',
    role: 'resident',
    isOwner: true
  }
]

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Corte de agua programado',
    content: 'Se realizará mantenimiento a las cisternas el próximo sábado de 9:00 a 14:00 hrs. Les pedimos almacenar agua previamente.',
    type: 'maintenance',
    createdAt: new Date('2026-03-06'),
    author: 'Administración',
    isPinned: true
  },
  {
    id: '2',
    title: 'Nueva cámara de seguridad instalada',
    content: 'Se ha instalado una nueva cámara en la entrada principal. Esto mejorará la vigilancia del área.',
    type: 'security',
    createdAt: new Date('2026-03-05'),
    author: 'Seguridad',
    isPinned: false
  },
  {
    id: '3',
    title: 'Asamblea General Ordinaria',
    content: 'Se convoca a todos los propietarios a la asamblea anual el día 15 de marzo a las 18:00 hrs en el área común.',
    type: 'general',
    createdAt: new Date('2026-03-04'),
    author: 'Administración',
    isPinned: true
  },
  {
    id: '4',
    title: 'Fumigación mensual',
    content: 'El próximo miércoles se realizará la fumigación de áreas comunes. Se recomienda mantener mascotas resguardadas.',
    type: 'maintenance',
    createdAt: new Date('2026-03-03'),
    author: 'Administración',
    isPinned: false
  }
]

export const events: Event[] = [
  {
    id: '1',
    title: 'Fiesta de Primavera',
    description: 'Celebración de la llegada de la primavera con música, comida y actividades para toda la familia.',
    date: new Date('2026-03-21'),
    time: '16:00',
    location: 'Área Común',
    organizer: 'Comité de Festejos',
    attendees: ['1', '2', '3', '4'],
    maxCapacity: 100,
    category: 'social'
  },
  {
    id: '2',
    title: 'Asamblea General',
    description: 'Asamblea ordinaria para tratar temas de mantenimiento y presupuesto anual.',
    date: new Date('2026-03-15'),
    time: '18:00',
    location: 'Área Común',
    organizer: 'Administración',
    attendees: ['1', '3', '5'],
    category: 'meeting'
  },
  {
    id: '3',
    title: 'Torneo de Dominó',
    description: 'Torneo amistoso de dominó. Inscripciones abiertas hasta el 10 de marzo.',
    date: new Date('2026-03-12'),
    time: '17:00',
    location: 'Palapa',
    organizer: 'Roberto Silva',
    attendees: ['2', '5', '6'],
    maxCapacity: 16,
    category: 'sports'
  },
  {
    id: '4',
    title: 'Mantenimiento de Alberca',
    description: 'Limpieza profunda y mantenimiento de equipos. La alberca estará cerrada todo el día.',
    date: new Date('2026-03-08'),
    time: '08:00',
    location: 'Área de Alberca',
    organizer: 'Mantenimiento',
    attendees: [],
    category: 'maintenance'
  }
]

export const chatMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: '3',
    senderName: 'Roberto Silva',
    content: 'Buenos días vecinos, ¿alguien sabe si ya arreglaron la bomba de agua?',
    timestamp: new Date('2026-03-07T09:30:00'),
    type: 'text'
  },
  {
    id: '2',
    senderId: '2',
    senderName: 'Ana García',
    content: 'Hola Roberto, sí, ya está funcionando desde ayer por la tarde.',
    timestamp: new Date('2026-03-07T09:35:00'),
    type: 'text'
  },
  {
    id: '3',
    senderId: '5',
    senderName: 'Miguel Hernández',
    content: 'Confirmo, ya tengo agua sin problemas.',
    timestamp: new Date('2026-03-07T09:40:00'),
    type: 'text'
  },
  {
    id: '4',
    senderId: '6',
    senderName: 'Patricia López',
    content: 'Excelente noticia, gracias por avisar.',
    timestamp: new Date('2026-03-07T09:45:00'),
    type: 'text'
  },
  {
    id: '5',
    senderId: '4',
    senderName: 'Laura Martínez',
    content: 'Vecinos, ¿alguien tiene el contacto del plomero que vino la semana pasada? Me quedé sin agua caliente.',
    timestamp: new Date('2026-03-07T10:00:00'),
    type: 'text'
  }
]

export const polls: Poll[] = [
  {
    id: '1',
    title: 'Nuevo horario de acceso visitantes',
    description: '¿Qué horario prefieren para el acceso de visitantes?',
    options: [
      { id: '1', text: '6:00 AM - 10:00 PM', votes: 24 },
      { id: '2', text: '7:00 AM - 11:00 PM', votes: 18 },
      { id: '3', text: 'Sin restricción', votes: 12 }
    ],
    createdAt: new Date('2026-03-01'),
    endsAt: new Date('2026-03-10'),
    createdBy: 'Administración',
    isAnonymous: false,
    status: 'active'
  },
  {
    id: '2',
    title: 'Mascota comunitaria',
    description: '¿Deberíamos permitir una mascota comunitaria en el área común?',
    options: [
      { id: '1', text: 'Sí, un perro', votes: 15 },
      { id: '2', text: 'Sí, un gato', votes: 8 },
      { id: '3', text: 'No, gracias', votes: 22 }
    ],
    createdAt: new Date('2026-02-20'),
    endsAt: new Date('2026-03-05'),
    createdBy: 'Comité de Vecinos',
    isAnonymous: true,
    status: 'ended'
  }
]

export const payments: Payment[] = [
  {
    id: '1',
    concept: 'Cuota de Mantenimiento',
    amount: 2500,
    dueDate: new Date('2026-03-10'),
    status: 'pending',
    month: 'Marzo',
    year: 2026
  },
  {
    id: '2',
    concept: 'Cuota de Mantenimiento',
    amount: 2500,
    dueDate: new Date('2026-02-10'),
    paidDate: new Date('2026-02-08'),
    status: 'paid',
    month: 'Febrero',
    year: 2026
  },
  {
    id: '3',
    concept: 'Cuota de Mantenimiento',
    amount: 2500,
    dueDate: new Date('2026-01-10'),
    paidDate: new Date('2026-01-10'),
    status: 'paid',
    month: 'Enero',
    year: 2026
  },
  {
    id: '4',
    concept: 'Cuota Extraordinaria - Impermeabilización',
    amount: 1500,
    dueDate: new Date('2026-03-15'),
    status: 'pending',
    month: 'Marzo',
    year: 2026
  }
]

export const guests: Guest[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    phone: '+52 55 1111 2222',
    vehiclePlate: 'ABC-123',
    hostLote: '15',
    hostName: 'Carlos Mendoza',
    validFrom: new Date('2026-03-07'),
    validUntil: new Date('2026-03-07'),
    qrCode: 'GUEST-001-2026',
    accessType: 'single',
    status: 'active'
  },
  {
    id: '2',
    name: 'María Rodríguez',
    hostLote: '15',
    hostName: 'Carlos Mendoza',
    validFrom: new Date('2026-03-05'),
    validUntil: new Date('2026-03-12'),
    qrCode: 'GUEST-002-2026',
    accessType: 'multiple',
    status: 'active'
  }
]

export const emergencyContacts = [
  { name: 'Emergencias', number: '911', icon: 'phone' },
  { name: 'Caseta de Seguridad', number: '+52 55 9999 0000', icon: 'shield' },
  { name: 'Administración', number: '+52 55 8888 0000', icon: 'building' },
  { name: 'Bomberos', number: '068', icon: 'flame' },
  { name: 'Cruz Roja', number: '065', icon: 'heart' }
]

export const recentAccessLogs: AccessLog[] = [
  {
    id: '1',
    type: 'entry',
    personType: 'delivery',
    name: 'Rappi - Pedido #4521',
    lote: '15',
    timestamp: new Date('2026-03-07T12:30:00'),
    registeredBy: 'Seguridad'
  },
  {
    id: '2',
    type: 'entry',
    personType: 'guest',
    name: 'Juan Pérez',
    lote: '15',
    timestamp: new Date('2026-03-07T11:00:00'),
    registeredBy: 'QR Auto'
  },
  {
    id: '3',
    type: 'exit',
    personType: 'resident',
    name: 'Carlos Mendoza',
    lote: '15',
    timestamp: new Date('2026-03-07T08:30:00'),
    registeredBy: 'Seguridad'
  }
]
