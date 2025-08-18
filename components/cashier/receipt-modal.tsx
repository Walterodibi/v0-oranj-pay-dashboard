"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Printer, Download, Mail } from "lucide-react"
import Image from "next/image"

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

  const handleDownload = () => {
    // Implement PDF download logic
    console.log("Download receipt as PDF")
  }

  const handleEmail = () => {
    // Implement email receipt logic
    console.log("Email receipt to customer")
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Transaction Receipt</DialogTitle>
          <DialogDescription>Transaction completed successfully</DialogDescription>
        </DialogHeader>

        <Card>
          <CardContent className="p-6 space-y-4">
            {/* Store Header */}
            <div className="text-center">
              <Image src="/images/OranjPay-Black.png" alt="OranjPay" width={120} height={40} className="mx-auto mb-2" />
              <div className="text-sm text-gray-600">
                <p>123 Main Street, Lagos</p>
                <p>Tel: +234 800 123 4567</p>
              </div>
            </div>

            <Separator />

            {/* Transaction Details */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Receipt #:</span>
                <span className="font-mono">{transaction.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{transaction.timestamp.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>{transaction.timestamp.toLocaleTimeString()}</span>
              </div>
              {transaction.customer && (
                <div className="flex justify-between">
                  <span>Customer:</span>
                  <span>{transaction.customer.name}</span>
                </div>
              )}
            </div>

            <Separator />

            {/* Items */}
            <div className="space-y-2">
              {transaction.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between text-sm">
                  <div className="flex-1">
                    <div>{item.name}</div>
                    <div className="text-gray-500">
                      {item.quantity} x ₦{item.price.toLocaleString()}
                    </div>
                  </div>
                  <div className="font-medium">₦{(item.quantity * item.price).toLocaleString()}</div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Totals */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₦{transaction.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (7.5%):</span>
                <span>₦{Math.round(transaction.total * 0.075).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-base">
                <span>Total:</span>
                <span>₦{Math.round(transaction.total * 1.075).toLocaleString()}</span>
              </div>
            </div>

            <Separator />

            {/* Payment Details */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="capitalize">{transaction.payment.method}</span>
              </div>
              {transaction.payment.method === "cash" && (
                <>
                  <div className="flex justify-between">
                    <span>Amount Received:</span>
                    <span>₦{transaction.payment.amountReceived.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Change:</span>
                    <span>₦{transaction.payment.change.toLocaleString()}</span>
                  </div>
                </>
              )}
            </div>

            <Separator />

            <div className="text-center text-xs text-gray-500">
              <p>Thank you for your business!</p>
              <p>Powered by OranjPay POS System</p>
            </div>
          </CardContent>
        </Card>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleEmail} size="sm">
            <Mail className="mr-2 h-4 w-4" />
            Email
          </Button>
          <Button variant="outline" onClick={handleDownload} size="sm">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button onClick={handlePrint} size="sm" className="bg-orange-500 hover:bg-orange-600">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
