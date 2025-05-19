"use client"

import { useState, useEffect } from "react"
import { QRCodeSVG } from "qrcode.react"
import { motion } from "framer-motion"
import { Smartphone } from "lucide-react" // for phone icon

interface QRCodeDisplayProps {
  value: string
  size?: number
  amount?: number
  bankName?: string
  accountNumber?: string
}

export function QRCodeDisplay({
  value,
  size = 300,
  amount = 0,
  bankName = "",
  accountNumber = "",
}: QRCodeDisplayProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="flex flex-col items-center justify-center">
      {/* 🔷 Scan with phone text */}
      <div className="flex items-center text-gray-600 text-sm mb-4">
        <Smartphone className="h-4 w-4 mr-2 text-gray-500" />
        <span>Scan to pay with your phone</span>
      </div>

      <div className="relative">
        {/* 🔃 Scanner animation */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-green-500 opacity-70 z-10"
          animate={{
            top: ["0%", "100%", "0%"],
          }}
          transition={{
            duration: 3,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />

        {/* 🧾 QR Code */}
        <div className="p-8 bg-white rounded-lg shadow-lg">
          <QRCodeSVG value={value} size={size} />
        </div>
      </div>

      {/* 💰 Amount */}
      {amount > 0 && (
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-lg mb-2">Amount</p>
          <p className="text-4xl font-bold">₦{amount.toLocaleString()}</p>

          {/* 🏦 Bank details */}
          {(bankName || accountNumber) && (
            <div className="mt-2 text-sm text-gray-600">
              {bankName && <p>{bankName}</p>}
              {accountNumber && <p className="font-mono tracking-wider">{accountNumber}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
