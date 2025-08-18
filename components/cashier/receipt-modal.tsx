"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Printer, Download, CheckCircle, Calendar, User, Truck } from "lucide-react"
import Image from "next/image"

interface ReceiptModalProps {
  isOpen: boolean
  onClose: () => void
  transaction: any
}

export function ReceiptModal({ isOpen, onClose, transaction }: ReceiptModalProps) {
  if (!transaction) return null

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // Implement PDF download logic
    console.log("Downloading receipt...")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Payment Successful
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Success Message */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
              <p className="font-medium text-green-700">Transaction Completed</p>
              <p className="text-sm text-green-600">Receipt generated successfully</p>
            </CardContent>
          </Card>

          {/* Receipt */}
          <Card>
            <CardHeader className="text-center pb-4">
              <Image
                src="/images/OranjPay-Black.png"
                alt="OranjPay"
                width={120}
                height={36}
                className="h-8 w-auto mx-auto mb-2"
              />
              <CardTitle className="text-lg">Sales Receipt</CardTitle>
              <p className="text-sm text-gray-500">Transaction ID: {transaction.id}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Transaction Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>{transaction.timestamp.toLocaleString()}</span>
                </div>

                {transaction.customer && (
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{transaction.customer.name}</span>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 text-xs">
                      {transaction.customer.loyaltyPoints} pts
                    </Badge>
                  </div>
                )}

                {transaction.driver && (
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="h-4 w-4 text-gray-400" />
                    <span>Driver: {transaction.driver.name}</span>
                  </div>
                )}
              </div>

              <Separator />

              {/* Items */}
              <div className="space-y-3">
                <h4 className="font-medium text-sm">Items Purchased</h4>
                {transaction.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-gray-500">
                        {item.quantity} × ₦{item.price.toLocaleString()}
                      </p>
                    </div>
                    <p className="font-medium">₦{(item.quantity * item.price).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>₦{transaction.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (7.5%):</span>
                  <span>₦{Math.round(transaction.total * 0.075).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total:</span>
                  <span className="text-orange-600">₦{Math.round(transaction.total * 1.075).toLocaleString()}</span>
                </div>
              </div>

              <Separator />

              {/* Payment Details */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Payment Details</h4>
                <div className="flex justify-between text-sm">
                  <span>Method:</span>
                  <Badge variant="secondary" className="capitalize">
                    {transaction.payment.method}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Amount Paid:</span>
                  <span>₦{transaction.payment.amountReceived.toLocaleString()}</span>
                </div>
                {transaction.payment.change > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Change:</span>
                    <span className="text-green-600">₦{transaction.payment.change.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span>Reference:</span>
                  <span className="font-mono text-xs">{transaction.payment.reference}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={handlePrint} className="flex-1 bg-transparent">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handleDownload} className="flex-1 bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>

          <Button onClick={onClose} className="w-full bg-orange-500 hover:bg-orange-600">
            New Transaction
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
