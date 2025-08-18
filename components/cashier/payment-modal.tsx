"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Banknote, Smartphone, Building } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface PaymentModalProps {
  open: boolean
  onClose: () => void
  total: number
  onPaymentComplete: (paymentData: any) => void
}

const paymentMethods = [
  {
    id: "cash",
    name: "Cash",
    icon: Banknote,
    color: "bg-green-100 text-green-700",
  },
  {
    id: "card",
    name: "Card",
    icon: CreditCard,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "transfer",
    name: "Bank Transfer",
    icon: Building,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "mobile",
    name: "Mobile Money",
    icon: Smartphone,
    color: "bg-orange-100 text-orange-700",
  },
]

export function PaymentModal({ open, onClose, total, onPaymentComplete }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState("cash")
  const [amountReceived, setAmountReceived] = useState("")
  const [processing, setProcessing] = useState(false)

  const change = Number.parseFloat(amountReceived) - total
  const isValidPayment = Number.parseFloat(amountReceived) >= total

  const handlePayment = async () => {
    if (!isValidPayment && selectedMethod === "cash") {
      toast({
        title: "Invalid Amount",
        description: "Amount received must be greater than or equal to total",
        variant: "destructive",
      })
      return
    }

    setProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const paymentData = {
      method: selectedMethod,
      amountReceived: selectedMethod === "cash" ? Number.parseFloat(amountReceived) : total,
      change: selectedMethod === "cash" ? change : 0,
      timestamp: new Date(),
    }

    onPaymentComplete(paymentData)
    setProcessing(false)
    setAmountReceived("")
    setSelectedMethod("cash")

    toast({
      title: "Payment Successful",
      description: "Transaction completed successfully",
    })
  }

  const quickAmounts = [total, Math.ceil(total / 1000) * 1000, Math.ceil(total / 5000) * 5000]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Process Payment
          </DialogTitle>
          <DialogDescription>Select payment method and complete the transaction</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Total Amount */}
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-sm text-gray-600">Total Amount</div>
                <div className="text-3xl font-bold text-green-600">₦{total.toLocaleString()}</div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <div>
            <Label className="text-sm font-medium">Payment Method</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {paymentMethods.map((method) => (
                <Card
                  key={method.id}
                  className={`cursor-pointer transition-all ${
                    selectedMethod === method.id ? "ring-2 ring-orange-500" : ""
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded ${method.color}`}>
                        <method.icon className="h-4 w-4" />
                      </div>
                      <span className="font-medium text-sm">{method.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Cash Payment Details */}
          {selectedMethod === "cash" && (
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

              {/* Quick Amount Buttons */}
              <div className="flex gap-2">
                <span className="text-sm text-gray-600 self-center">Quick:</span>
                {quickAmounts.map((amount) => (
                  <Button key={amount} variant="outline" size="sm" onClick={() => setAmountReceived(amount.toString())}>
                    ₦{amount.toLocaleString()}
                  </Button>
                ))}
              </div>

              {/* Change Calculation */}
              {amountReceived && (
                <Card>
                  <CardContent className="p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Change:</span>
                      <div className="text-right">
                        <div className={`font-bold ${change >= 0 ? "text-green-600" : "text-red-600"}`}>
                          ₦{Math.abs(change).toLocaleString()}
                        </div>
                        {change < 0 && (
                          <Badge variant="destructive" className="text-xs">
                            Insufficient
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Non-cash payment info */}
          {selectedMethod !== "cash" && (
            <Card>
              <CardContent className="p-4">
                <div className="text-center text-sm text-gray-600">
                  {selectedMethod === "card" && "Insert or tap card to complete payment"}
                  {selectedMethod === "transfer" && "Customer will receive bank transfer details"}
                  {selectedMethod === "mobile" && "Customer will receive mobile money prompt"}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={processing}>
            Cancel
          </Button>
          <Button
            onClick={handlePayment}
            disabled={processing || (selectedMethod === "cash" && (!amountReceived || !isValidPayment))}
            className="bg-green-600 hover:bg-green-700"
          >
            {processing ? "Processing..." : "Complete Payment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
