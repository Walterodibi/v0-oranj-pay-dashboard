"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Printer, Download, Mail } from "lucide-react"

interface ReceiptModalProps {
  open: boolean
  onClose: () => void
  transaction: any
}

export function ReceiptModal({ open, onClose, transaction }: ReceiptModalProps) {
  if (!transaction) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Transaction Complete</DialogTitle>
          <DialogDescription>Payment processed successfully</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Receipt */}
          <div className="bg-white p-4 border rounded-lg text-sm">
            <div className="text-center mb-4">
              <h3 className="font-bold">OranjPay Receipt</h3>
              <p className="text-xs text-gray-600">Transaction ID: {transaction.id}</p>
              <p className="text-xs text-gray-600">{transaction.timestamp.toLocaleString()}</p>
            </div>

            <Separator className="my-3" />

            {/* Items */}
            <div className="space-y-2">
              {transaction.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-gray-600">
                      {item.quantity} × ₦{item.price.toLocaleString()}
                    </div>
                  </div>
                  <div className="font-medium">₦{(item.quantity * item.price).toLocaleString()}</div>
                </div>
              ))}
            </div>

            <Separator className="my-3" />

            {/* Totals */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₦{transaction.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (7.5%):</span>
                <span>₦{transaction.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>₦{transaction.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Paid ({transaction.paymentMethod}):</span>
                <span>₦{transaction.amountPaid.toLocaleString()}</span>
              </div>
              {transaction.change > 0 && (
                <div className="flex justify-between">
                  <span>Change:</span>
                  <span>₦{transaction.change.toLocaleString()}</span>
                </div>
              )}
            </div>

            <Separator className="my-3" />

            {/* Customer & Staff */}
            {transaction.customer && <div className="text-xs text-gray-600">Customer: {transaction.customer.name}</div>}
            <div className="text-xs text-gray-600">Cashier: {transaction.cashier}</div>

            <div className="text-center mt-4 text-xs text-gray-600">Thank you for shopping with us!</div>
          </div>

          {/* Actions */}
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrint} className="flex-1 bg-transparent">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
          </div>

          <Button onClick={onClose} className="w-full bg-orange-600 hover:bg-orange-700">
            New Transaction
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
