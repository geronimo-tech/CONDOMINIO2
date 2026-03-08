'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { polls } from '@/lib/mock-data'
import {
  Vote,
  Clock,
  Users,
  CheckCircle2,
  Circle,
  BarChart3,
  Calendar,
  Eye,
  EyeOff,
  Plus
} from 'lucide-react'

export default function VotacionesPage() {
  const [selectedOptions, setSelectedOptions] = useState<{ [pollId: string]: string }>({})
  const [votedPolls, setVotedPolls] = useState<string[]>([])

  const activePolls = polls.filter(p => p.status === 'active')
  const endedPolls = polls.filter(p => p.status === 'ended')

  const handleVote = (pollId: string) => {
    if (selectedOptions[pollId]) {
      setVotedPolls([...votedPolls, pollId])
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date)
  }

  const getDaysRemaining = (endDate: Date) => {
    const now = new Date()
    const diff = endDate.getTime() - now.getTime()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return days
  }

  const hasVoted = (pollId: string) => votedPolls.includes(pollId)

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Vote className="h-6 w-6 text-primary" />
                Votaciones
              </h1>
              <p className="text-muted-foreground">
                Participa en las decisiones de tu comunidad
              </p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Votación
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">{activePolls.length}</div>
                <div className="text-sm text-muted-foreground">Activas</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-accent">{endedPolls.length}</div>
                <div className="text-sm text-muted-foreground">Finalizadas</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{votedPolls.length}</div>
                <div className="text-sm text-muted-foreground">Participaste</div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="active">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="active">
                Activas ({activePolls.length})
              </TabsTrigger>
              <TabsTrigger value="ended">
                Finalizadas ({endedPolls.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="mt-6 space-y-4">
              {activePolls.length > 0 ? (
                activePolls.map((poll) => {
                  const totalVotes = poll.options.reduce((acc, opt) => acc + opt.votes, 0)
                  const daysLeft = getDaysRemaining(poll.endsAt)
                  const voted = hasVoted(poll.id)

                  return (
                    <Card key={poll.id} className="overflow-hidden">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className="bg-accent text-accent-foreground">
                                Activa
                              </Badge>
                              {poll.isAnonymous && (
                                <Badge variant="outline" className="flex items-center gap-1">
                                  <EyeOff className="h-3 w-3" />
                                  Anónima
                                </Badge>
                              )}
                            </div>
                            <CardTitle className="text-lg">{poll.title}</CardTitle>
                            <CardDescription className="mt-1">
                              {poll.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Options */}
                        <div className="space-y-3">
                          {poll.options.map((option) => {
                            const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0
                            const isSelected = selectedOptions[poll.id] === option.id

                            return (
                              <button
                                key={option.id}
                                onClick={() => !voted && setSelectedOptions({
                                  ...selectedOptions,
                                  [poll.id]: option.id
                                })}
                                disabled={voted}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${isSelected
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/50'
                                  } ${voted ? 'cursor-default' : 'cursor-pointer'}`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-3">
                                    {isSelected || voted ? (
                                      <CheckCircle2 className={`h-5 w-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                                    ) : (
                                      <Circle className="h-5 w-5 text-muted-foreground" />
                                    )}
                                    <span className="font-medium text-foreground">{option.text}</span>
                                  </div>
                                  {voted && (
                                    <span className="text-sm font-semibold text-foreground">
                                      {Math.round(percentage)}%
                                    </span>
                                  )}
                                </div>
                                {voted && (
                                  <Progress value={percentage} className="h-2" />
                                )}
                              </button>
                            )
                          })}
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t">
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {totalVotes} votos
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {daysLeft > 0 ? `${daysLeft} días restantes` : 'Última hora'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Cierra {formatDate(poll.endsAt)}
                            </span>
                          </div>
                          {!voted ? (
                            <Button
                              onClick={() => handleVote(poll.id)}
                              disabled={!selectedOptions[poll.id]}
                            >
                              <Vote className="h-4 w-4 mr-2" />
                              Votar
                            </Button>
                          ) : (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <CheckCircle2 className="h-4 w-4" />
                              Has votado
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              ) : (
                <div className="text-center py-12">
                  <Vote className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium text-foreground">No hay votaciones activas</h3>
                  <p className="text-muted-foreground">
                    Las nuevas votaciones aparecerán aquí
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="ended" className="mt-6 space-y-4">
              {endedPolls.length > 0 ? (
                endedPolls.map((poll) => {
                  const totalVotes = poll.options.reduce((acc, opt) => acc + opt.votes, 0)
                  const winningOption = poll.options.reduce((prev, current) =>
                    (prev.votes > current.votes) ? prev : current
                  )

                  return (
                    <Card key={poll.id} className="overflow-hidden opacity-90">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="secondary">
                                Finalizada
                              </Badge>
                              {poll.isAnonymous && (
                                <Badge variant="outline" className="flex items-center gap-1">
                                  <EyeOff className="h-3 w-3" />
                                  Anónima
                                </Badge>
                              )}
                            </div>
                            <CardTitle className="text-lg">{poll.title}</CardTitle>
                            <CardDescription className="mt-1">
                              {poll.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Results */}
                        <div className="space-y-3">
                          {poll.options.map((option) => {
                            const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0
                            const isWinner = option.id === winningOption.id

                            return (
                              <div
                                key={option.id}
                                className={`p-4 rounded-xl border ${isWinner
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border'
                                  }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-3">
                                    {isWinner && (
                                      <CheckCircle2 className="h-5 w-5 text-primary" />
                                    )}
                                    <span className={`font-medium ${isWinner ? 'text-foreground' : 'text-muted-foreground'}`}>
                                      {option.text}
                                    </span>
                                    {isWinner && (
                                      <Badge className="bg-primary text-primary-foreground text-xs">
                                        Ganador
                                      </Badge>
                                    )}
                                  </div>
                                  <span className="text-sm font-semibold text-foreground">
                                    {Math.round(percentage)}%
                                  </span>
                                </div>
                                <Progress value={percentage} className="h-2" />
                                <p className="text-xs text-muted-foreground mt-1">
                                  {option.votes} votos
                                </p>
                              </div>
                            )
                          })}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center gap-4 pt-4 border-t text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {totalVotes} votos totales
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Cerrada el {formatDate(poll.endsAt)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium text-foreground">No hay votaciones finalizadas</h3>
                  <p className="text-muted-foreground">
                    El historial de votaciones aparecerá aquí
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
