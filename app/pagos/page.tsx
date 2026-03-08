'use client'

import { useState } from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'
import {
  CreditCard,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  Receipt,
  TrendingUp,
  FileText,
  ArrowUpRight,
  Home,
  Smartphone
} from 'lucide-react'

export default function PagosPage() {
  const { payments, markPaymentPaid, currentUser } = useAppStore()
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const pendingPayments = payments.filter(p => p.status === 'pending')
  const paidPayments = payments.filter(p => p.status === 'paid')
  const overduePayments = payments.filter(p => p.status === 'overdue')

  const totalPending = pendingPayments.reduce((acc, p) => acc + p.amount, 0)
  const totalPaid = paidPayments.reduce((acc, p) => acc + p.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle2 className="h-5 w-5 text-accent" />
      case 'overdue': return <AlertCircle className="h-5 w-5 text-destructive" />
      default: return <Clock className="h-5 w-5 text-warning" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-accent/10 text-accent border-accent'
      case 'overdue': return 'bg-destructive/10 text-destructive border-destructive'
      default: return 'bg-warning/10 text-warning border-warning'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'paid': return 'Pagado'
      case 'overdue': return 'Vencido'
      default: return 'Pendiente'
    }
  }

  const handlePayment = (paymentId: string) => {
    setSelectedPayment(paymentId)
    setShowPaymentDialog(true)
  }

  const processPayment = () => {
    if (selectedPayment) {
      markPaymentPaid(selectedPayment)
      setPaymentSuccess(true)
      setTimeout(() => {
        setShowPaymentDialog(false)
        setPaymentSuccess(false)
        setSelectedPayment(null)
      }, 2000)
    }
  }

  const selectedPaymentData = payments.find(p => p.id === selectedPayment)

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-primary" />
                Pagos
              </h1>
              <p className="text-muted-foreground">
                Estado de cuenta y pagos de mantenimiento
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Descargar Estado
            </Button>
          </div>

          {/* Account Info */}
          <Card className="bg-gradient-to-br from-sidebar to-sidebar/80 text-sidebar-foreground">
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 lg:gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 lg:h-14 lg:w-14 bg-sidebar-primary rounded-2xl flex items-center justify-center">
                    <Home className="h-6 w-6 lg:h-7 lg:w-7 text-sidebar-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sidebar-foreground/70 text-sm">Lote / Casa</p>
                    <p className="text-lg lg:text-xl font-bold">{currentUser?.lote || '-'}</p>
                    <p className="text-sm text-sidebar-foreground/70">{currentUser?.name}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 lg:gap-6">
                  <div>
                    <p className="text-sidebar-foreground/70 text-xs lg:text-sm">Saldo Pendiente</p>
                    <p className="text-xl lg:text-2xl font-bold text-destructive-foreground">
                      {formatCurrency(totalPending)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sidebar-foreground/70 text-xs lg:text-sm">Pagado este año</p>
                    <p className="text-xl lg:text-2xl font-bold text-accent">
                      {formatCurrency(totalPaid)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <Card>
              <CardContent className="p-3 lg:p-4">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="h-9 w-9 lg:h-10 lg:w-10 bg-warning/10 rounded-xl flex items-center justify-center">
                    <Clock className="h-4 w-4 lg:h-5 lg:w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-bold text-foreground">{pendingPayments.length}</p>
                    <p className="text-xs text-muted-foreground">Pendientes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 lg:p-4">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="h-9 w-9 lg:h-10 lg:w-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 lg:h-5 lg:w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-bold text-foreground">{paidPayments.length}</p>
                    <p className="text-xs text-muted-foreground">Pagados</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 lg:p-4">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="h-9 w-9 lg:h-10 lg:w-10 bg-destructive/10 rounded-xl flex items-center justify-center">
                    <AlertCircle className="h-4 w-4 lg:h-5 lg:w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-bold text-foreground">{overduePayments.length}</p>
                    <p className="text-xs text-muted-foreground">Vencidos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 lg:p-4">
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="h-9 w-9 lg:h-10 lg:w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-bold text-foreground">
                      {paidPayments.length > 0 ? Math.round((paidPayments.length / payments.length) * 100) : 0}%
                    </p>
                    <p className="text-xs text-muted-foreground">Al corriente</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payments List */}
          <Tabs defaultValue="pending">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending">
                Pendientes ({pendingPayments.length})
              </TabsTrigger>
              <TabsTrigger value="paid">
                Pagados ({paidPayments.length})
              </TabsTrigger>
              <TabsTrigger value="all">
                Todos ({payments.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-6 space-y-4">
              {pendingPayments.length > 0 ? (
                pendingPayments.map((payment) => (
                  <Card key={payment.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 lg:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3 lg:gap-4">
                          <div className="h-10 w-10 lg:h-12 lg:w-12 bg-warning/10 rounded-xl flex items-center justify-center shrink-0">
                            <Receipt className="h-5 w-5 lg:h-6 lg:w-6 text-warning" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{payment.concept}</h3>
                            <p className="text-sm text-muted-foreground">
                              {payment.month} {payment.year}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                Vence: {formatDate(payment.dueDate)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-xl lg:text-2xl font-bold text-foreground">
                              {formatCurrency(payment.amount)}
                            </p>
                            <Badge className={getStatusColor(payment.status)}>
                              {getStatusLabel(payment.status)}
                            </Badge>
                          </div>
                          <Button onClick={() => handlePayment(payment.id)}>
                            Pagar
                            <ArrowUpRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <CheckCircle2 className="h-12 w-12 mx-auto text-accent mb-4" />
                  <h3 className="text-lg font-medium text-foreground">Al corriente</h3>
                  <p className="text-muted-foreground">
                    No tienes pagos pendientes
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="paid" className="mt-6 space-y-4">
              {paidPayments.map((payment) => (
                <Card key={payment.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 lg:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3 lg:gap-4">
                        <div className="h-10 w-10 lg:h-12 lg:w-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                          <CheckCircle2 className="h-5 w-5 lg:h-6 lg:w-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{payment.concept}</h3>
                          <p className="text-sm text-muted-foreground">
                            {payment.month} {payment.year}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              Pagado: {payment.paidDate ? formatDate(payment.paidDate) : '-'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xl lg:text-2xl font-bold text-foreground">
                            {formatCurrency(payment.amount)}
                          </p>
                          <Badge className={getStatusColor(payment.status)}>
                            {getStatusLabel(payment.status)}
                          </Badge>
                        </div>
                        <Button variant="outline">
                          <FileText className="h-4 w-4 mr-2" />
                          Recibo
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="all" className="mt-6 space-y-4">
              {payments.map((payment) => (
                <Card key={payment.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 lg:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3 lg:gap-4">
                        {getStatusIcon(payment.status)}
                        <div>
                          <h3 className="font-semibold text-foreground">{payment.concept}</h3>
                          <p className="text-sm text-muted-foreground">
                            {payment.month} {payment.year}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-lg font-bold text-foreground">
                          {formatCurrency(payment.amount)}
                        </p>
                        <Badge className={getStatusColor(payment.status)}>
                          {getStatusLabel(payment.status)}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {paymentSuccess ? 'Pago Exitoso' : 'Confirmar Pago'}
            </DialogTitle>
          </DialogHeader>
          
          {paymentSuccess ? (
            <div className="py-8 text-center">
              <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Pago registrado</h3>
              <p className="text-muted-foreground">Tu pago ha sido procesado correctamente</p>
            </div>
          ) : selectedPaymentData && (
            <div className="space-y-4 py-4">
              <div className="p-4 bg-secondary rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Concepto</span>
                  <span className="font-medium text-foreground">{selectedPaymentData.concept}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Periodo</span>
                  <span className="font-medium text-foreground">{selectedPaymentData.month} {selectedPaymentData.year}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Monto</span>
                  <span className="text-xl font-bold text-primary">{formatCurrency(selectedPaymentData.amount)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Método de pago</p>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <CreditCard className="h-6 w-6" />
                    <span className="text-xs">Tarjeta</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                    <Smartphone className="h-6 w-6" />
                    <span className="text-xs">Transferencia</span>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {!paymentSuccess && (
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={processPayment}>
                Confirmar Pago
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
