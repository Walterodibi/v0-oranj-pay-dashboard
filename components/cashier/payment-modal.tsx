"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Smartphone, Banknote, QrCode } from "lucide-react"

interface PaymentModalProps {
  open: boolean
  onClose: () => void
  total: number
  onPaymentComplete: (paymentMethod: string, amountPaid: number) => void
}

export function PaymentModal({ open, onClose, total, onPaymentComplete }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<string>("")
  const [amountPaid, setAmountPaid] = useState<string>(total.toString())
  const [isProcessing, setIsProcessing] = useState(false)

  const paymentMethods = [
    { id: "cash", name: "Cash", icon: Banknote },
    { id: "card", name: "Card", icon: CreditCard },
    { id: "transfer", name: "Bank Transfer", icon: Smartphone },
    { id: "qr", name: "QR Code", icon: QrCode },
  ]

  const handlePayment = async () => {
    if (!paymentMethod) return

    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    onPaymentComplete(paymentMethod, Number.parseFloat(amountPaid))
    setIsProcessing(false)

    // Reset form
    setPaymentMethod("")
    setAmountPaid(total.toString())
  }

  const change = Number.parseFloat(amountPaid) - total

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Process Payment</DialogTitle>
          <DialogDescription>Select payment method and complete the transaction</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Total Amount */}
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600">Total Amount</div>
            <div className="text-2xl font-bold text-orange-600">₦{total.toLocaleString()}</div>
          </div>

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
                    className="h-16 flex-col space-y-2"
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{method.name}</span>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Amount Paid (for cash) */}
          {paymentMethod === "cash" && (
            <div>
              <Label htmlFor="amount-paid" className="text-sm font-medium">
                Amount Paid
              </Label>
              <Input
                id="amount-paid"
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="mt-1"
              />
              {change >= 0 && (
                <div className="mt-2 text-sm">
                  <span className="text-gray-600">Change: </span>
                  <span className="font-medium text-green-600">₦{change.toLocaleString()}</span>
                </div>
              )}
              {change < 0 && <div className="mt-2 text-sm text-red-600">Insufficient amount paid</div>}
            </div>
          )}

          <Separator />

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={!paymentMethod || (paymentMethod === "cash" && change < 0) || isProcessing}
              className="flex-1 bg-orange-600 hover:bg-orange-700"
            >
              {isProcessing ? "Processing..." : "Complete Payment"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
