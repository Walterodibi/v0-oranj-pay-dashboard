"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CreditCard, Banknote, Smartphone, QrCode, Calculator, CheckCircle } from "lucide-react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  total: number
  onPaymentComplete: (paymentDetails: any) => void
}

export function PaymentModal({ isOpen, onClose, total, onPaymentComplete }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "transfer" | "qr">("cash")
  const [amountReceived, setAmountReceived] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const paymentMethods = [
    { id: "cash", name: "Cash", icon: Banknote, color: "bg-green-500" },
    { id: "card", name: "Card", icon: CreditCard, color: "bg-blue-500" },
    { id: "transfer", name: "Transfer", icon: Smartphone, color: "bg-purple-500" },
    { id: "qr", name: "QR Code", icon: QrCode, color: "bg-orange-500" },
  ]

  const getChange = () => {
    const received = Number.parseFloat(amountReceived) || 0
    return Math.max(0, received - total)
  }

  const handlePayment = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const paymentDetails = {
      method: paymentMethod,
      amount: total,
      amountReceived: paymentMethod === "cash" ? Number.parseFloat(amountReceived) : total,
      change: paymentMethod === "cash" ? getChange() : 0,
      timestamp: new Date(),
      reference: `PAY-${Date.now()}`,
    }

    onPaymentComplete(paymentDetails)
    setIsProcessing(false)
    setAmountReceived("")
  }

  const canProcessPayment = () => {
    if (paymentMethod === "cash") {
      const received = Number.parseFloat(amountReceived) || 0
      return received >= total
    }
    return true
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Process Payment
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Total Amount */}
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                <p className="text-3xl font-bold text-orange-600">₦{total.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Payment Method</Label>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <Button
                    key={method.id}
                    variant={paymentMethod === method.id ? "default" : "outline"}
                    className={`h-16 flex-col gap-2 ${paymentMethod === method.id ? method.color : ""}`}
                    onClick={() => setPaymentMethod(method.id as any)}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{method.name}</span>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Cash Payment Details */}
          {paymentMethod === "cash" && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount-received">Amount Received</Label>
                <Input
                  id="amount-received"
                  type="number"
                  placeholder="Enter amount received"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                  className="text-lg"
                />
              </div>

              {amountReceived && (
                <Card className={getChange() >= 0 ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                  <CardContent className="p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Change:</span>
                      <span className={`text-lg font-bold ${getChange() >= 0 ? "text-green-600" : "text-red-600"}`}>
                        ₦{Math.abs(getChange()).toLocaleString()}
                      </span>
                    </div>
                    {getChange() < 0 && <p className="text-xs text-red-600 mt-1">Insufficient amount received</p>}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Non-cash payment info */}
          {paymentMethod !== "cash" && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 text-blue-600 mb-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Ready to Process</span>
                </div>
                <p className="text-sm text-blue-600">
                  {paymentMethod === "card" && "Insert or tap card on terminal"}
                  {paymentMethod === "transfer" && "Customer will transfer to business account"}
                  {paymentMethod === "qr" && "Customer will scan QR code to pay"}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent" disabled={isProcessing}>
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={!canProcessPayment() || isProcessing}
              className="flex-1 bg-orange-500 hover:bg-orange-600"
            >
              {isProcessing ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Processing...
                </div>
              ) : (
                "Complete Payment"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
