'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  BookOpen,
  Search,
  Download,
  Home,
  Car,
  Dog,
  Music,
  Trash2,
  Users,
  Shield,
  Wrench,
  Clock
} from 'lucide-react'

const reglamentoSections = [
  {
    id: 'general',
    title: 'Disposiciones Generales',
    icon: BookOpen,
    articles: [
      {
        number: '1',
        title: 'Objeto del Reglamento',
        content: 'El presente reglamento tiene por objeto establecer las normas de convivencia para todos los residentes del Condominio Residencial Las Palmas, con el fin de garantizar una vida armónica y el buen mantenimiento de las áreas comunes.'
      },
      {
        number: '2',
        title: 'Obligatoriedad',
        content: 'El presente reglamento es de observancia obligatoria para todos los propietarios, arrendatarios, residentes, visitantes y personal de servicio que ingrese al condominio.'
      },
      {
        number: '3',
        title: 'Modificaciones',
        content: 'Cualquier modificación al presente reglamento deberá ser aprobada por la Asamblea General de Condóminos con el voto favorable de la mayoría simple de los propietarios presentes.'
      }
    ]
  },
  {
    id: 'vivienda',
    title: 'Uso de Vivienda',
    icon: Home,
    articles: [
      {
        number: '4',
        title: 'Uso Exclusivo Habitacional',
        content: 'Las unidades privativas serán utilizadas exclusivamente para uso habitacional. Queda prohibido destinarlas a fines comerciales, industriales o de cualquier otra índole.'
      },
      {
        number: '5',
        title: 'Modificaciones Estructurales',
        content: 'Queda prohibido realizar modificaciones estructurales que afecten la fachada, estructura o instalaciones comunes del edificio sin previa autorización de la Administración y Asamblea.'
      },
      {
        number: '6',
        title: 'Horarios de Remodelación',
        content: 'Las obras de remodelación o mantenimiento que generen ruido solo podrán realizarse de lunes a viernes de 9:00 a 18:00 hrs y sábados de 10:00 a 14:00 hrs.'
      }
    ]
  },
  {
    id: 'estacionamiento',
    title: 'Estacionamiento',
    icon: Car,
    articles: [
      {
        number: '7',
        title: 'Uso de Cajones',
        content: 'Cada unidad tiene asignado un número específico de cajones de estacionamiento. Queda prohibido estacionarse en lugares ajenos o en áreas de circulación.'
      },
      {
        number: '8',
        title: 'Velocidad Máxima',
        content: 'La velocidad máxima dentro del estacionamiento es de 10 km/h. Se debe circular con precaución respetando las señales.'
      },
      {
        number: '9',
        title: 'Visitantes',
        content: 'Los visitantes deberán estacionarse únicamente en los lugares designados para tal fin. El tiempo máximo de estancia es de 8 horas.'
      }
    ]
  },
  {
    id: 'mascotas',
    title: 'Mascotas',
    icon: Dog,
    articles: [
      {
        number: '10',
        title: 'Registro de Mascotas',
        content: 'Todas las mascotas deben estar registradas ante la Administración, presentando cartilla de vacunación vigente.'
      },
      {
        number: '11',
        title: 'Áreas Comunes',
        content: 'Las mascotas deben transitar con correa en las áreas comunes. Sus propietarios son responsables de recoger los desechos inmediatamente.'
      },
      {
        number: '12',
        title: 'Razas Peligrosas',
        content: 'Las razas consideradas peligrosas deben portar bozal en todo momento fuera de la unidad privativa.'
      }
    ]
  },
  {
    id: 'ruido',
    title: 'Ruido y Convivencia',
    icon: Music,
    articles: [
      {
        number: '13',
        title: 'Horarios de Silencio',
        content: 'Se establece como horario de silencio de 22:00 a 8:00 hrs entre semana y de 23:00 a 9:00 hrs los fines de semana.'
      },
      {
        number: '14',
        title: 'Fiestas y Reuniones',
        content: 'Las reuniones sociales que impliquen música o ruido deben notificarse a los vecinos y terminar antes de las 23:00 hrs en día laboral o 24:00 hrs en fin de semana.'
      },
      {
        number: '15',
        title: 'Instrumentos Musicales',
        content: 'La práctica de instrumentos musicales deberá realizarse dentro de horarios razonables y con volumen moderado que no perturbe a los vecinos.'
      }
    ]
  },
  {
    id: 'basura',
    title: 'Manejo de Basura',
    icon: Trash2,
    articles: [
      {
        number: '16',
        title: 'Separación de Residuos',
        content: 'Es obligatorio separar los residuos en orgánicos e inorgánicos según las indicaciones de la Administración.'
      },
      {
        number: '17',
        title: 'Horarios de Depósito',
        content: 'La basura debe depositarse en los contenedores designados entre las 7:00 y 21:00 hrs, debidamente embolsada y cerrada.'
      },
      {
        number: '18',
        title: 'Residuos Especiales',
        content: 'Los residuos especiales (electrónicos, peligrosos, muebles) deben coordinarse con la Administración para su correcta disposición.'
      }
    ]
  },
  {
    id: 'seguridad',
    title: 'Seguridad',
    icon: Shield,
    articles: [
      {
        number: '19',
        title: 'Control de Acceso',
        content: 'Todo visitante debe registrarse en caseta y ser autorizado por el residente. No se permite el ingreso de personas no autorizadas.'
      },
      {
        number: '20',
        title: 'Personal de Servicio',
        content: 'El personal de servicio doméstico debe estar debidamente registrado y portar identificación visible durante su estancia.'
      },
      {
        number: '21',
        title: 'Emergencias',
        content: 'En caso de emergencia, seguir las instrucciones del personal de seguridad y los protocolos establecidos.'
      }
    ]
  },
  {
    id: 'mantenimiento',
    title: 'Cuotas y Mantenimiento',
    icon: Wrench,
    articles: [
      {
        number: '22',
        title: 'Cuota de Mantenimiento',
        content: 'La cuota de mantenimiento es de pago mensual y obligatorio. Debe cubrirse dentro de los primeros 10 días de cada mes.'
      },
      {
        number: '23',
        title: 'Recargos',
        content: 'El pago después del día 10 generará un recargo del 5% mensual. Después de 3 meses de adeudo se aplicarán las sanciones correspondientes.'
      },
      {
        number: '24',
        title: 'Uso de Fondos',
        content: 'Los fondos de mantenimiento se destinarán exclusivamente al mantenimiento de áreas comunes, servicios y fondo de reserva.'
      }
    ]
  }
]

export default function ReglamentoPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  const filteredSections = reglamentoSections.map(section => ({
    ...section,
    articles: section.articles.filter(article =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.articles.length > 0 || searchQuery === '')

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                Reglamento Interno
              </h1>
              <p className="text-muted-foreground">
                Normas de convivencia del condominio
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Descargar PDF
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar en el reglamento..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Table of Contents */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contenido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {reglamentoSections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => {
                      const element = document.getElementById(section.id)
                      element?.scrollIntoView({ behavior: 'smooth' })
                      setExpandedSections([...expandedSections, section.id])
                    }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-left"
                  >
                    <section.icon className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm font-medium text-foreground">{section.title}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sections */}
          <div className="space-y-6">
            {filteredSections.map(section => (
              <Card key={section.id} id={section.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <section.icon className="h-4 w-4 text-primary" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" defaultValue={searchQuery ? section.articles.map(a => a.number) : []}>
                    {section.articles.map(article => (
                      <AccordionItem key={article.number} value={article.number}>
                        <AccordionTrigger className="hover:no-underline">
                          <span className="flex items-center gap-3">
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                              Art. {article.number}
                            </span>
                            <span className="font-medium text-foreground">{article.title}</span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-muted-foreground leading-relaxed pl-16">
                            {article.content}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSections.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-foreground">Sin resultados</h3>
              <p className="text-muted-foreground">
                No se encontraron artículos que coincidan con tu búsqueda
              </p>
            </div>
          )}

          {/* Last Updated */}
          <Card className="bg-secondary/30">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Última actualización: Enero 2026
              </div>
              <Button variant="link" size="sm" className="text-primary">
                Ver historial de cambios
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
