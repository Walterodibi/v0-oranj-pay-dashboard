"use client"

import { useState } from "react"
import { Save, CreditCard, Smartphone, Building, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"

export default function PaymentSettingsPage() {
  const [settings, setSettings] = useState({
    cash: { enabled: true, fee: 0 },
    card: { enabled: true, fee: 2.5 },
    qrCode: { enabled: true, fee: 1.5 },
    bankTransfer: { enabled: true, fee: 1.0 },
    mobileMoney: { enabled: false, fee: 2.0 },
  })

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Payment settings have been updated successfully.",
    })
  }

  const paymentMethods = [
    {
      id: "cash",
      name: "Cash Payment",
      description: "Traditional cash transactions",
      icon: Building,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      id: "card",
      name: "Card Payment",
      description: "Credit and debit card transactions",
      icon: CreditCard,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      id: "qrCode",
      name: "QR Code Payment",
      description: "Quick Response code payments",
      icon: Smartphone,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      id: "bankTransfer",
      name: "Bank Transfer",
      description: "Direct bank account transfers",
      icon: Building,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      id: "mobileMoney",
      name: "Mobile Money",
      description: "Mobile wallet transactions",
      icon: Smartphone,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Payment Settings</h1>
          <p className="text-gray-600">Configure payment methods and transaction fees</p>
        </div>
        <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      {/* Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {paymentMethods.map((method) => (
          <Card key={method.id} className="bg-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${method.bgColor} rounded flex items-center justify-center`}>
                    <method.icon className={`h-5 w-5 ${method.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{method.name}</CardTitle>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={settings[method.id as keyof typeof settings].enabled}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        [method.id]: { ...settings[method.id as keyof typeof settings], enabled: checked },
                      })
                    }
                  />
                  <Badge variant={settings[method.id as keyof typeof settings].enabled ? "default" : "secondary"}>
                    {settings[method.id as keyof typeof settings].enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor={`${method.id}-fee`}>Transaction Fee (%)</Label>
                  <Input
                    id={`${method.id}-fee`}
                    type="number"
                    step="0.1"
                    value={settings[method.id as keyof typeof settings].fee}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        [method.id]: {
                          ...settings[method.id as keyof typeof settings],
                          fee: Number.parseFloat(e.target.value) || 0,
                        },
                      })
                    }
                    disabled={!settings[method.id as keyof typeof settings].enabled}
                    className="mt-1"
                  />
                </div>
                {method.id === "card" && (
                  <div className="space-y-2">
                    <Label>Supported Cards</Label>
                    <div className="flex gap-2">
                      <Badge variant="outline">Visa</Badge>
                      <Badge variant="outline">Mastercard</Badge>
                      <Badge variant="outline">Verve</Badge>
                    </div>
                  </div>
                )}
                {method.id === "qrCode" && (
                  <div className="space-y-2">
                    <Label>QR Code Providers</Label>
                    <div className="flex gap-2">
                      <Badge variant="outline">OranjPay QR</Badge>
                      <Badge variant="outline">Custom QR</Badge>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Global Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Global Payment Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="currency">Default Currency</Label>
                <select id="currency" className="w-full p-2 border rounded-md mt-1">
                  <option value="NGN">Nigerian Naira (₦)</option>
                  <option value="USD">US Dollar ($)</option>
                  <option value="EUR">Euro (€)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="min-amount">Minimum Transaction Amount</Label>
                <Input id="min-amount" type="number" defaultValue="100" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="max-amount">Maximum Transaction Amount</Label>
                <Input id="max-amount" type="number" defaultValue="1000000" className="mt-1" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-settlement</Label>
                  <p className="text-sm text-gray-600">Automatically settle transactions daily</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Receipt Generation</Label>
                  <p className="text-sm text-gray-600">Generate receipts for all transactions</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-600">Send SMS for successful payments</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Limits */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Transaction Limits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 text-sm font-medium text-gray-600">Payment Method</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Daily Limit</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Monthly Limit</th>
                  <th className="pb-3 text-sm font-medium text-gray-600">Per Transaction</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3">Cash Payment</td>
                  <td className="py-3">₦500,000</td>
                  <td className="py-3">₦15,000,000</td>
                  <td className="py-3">₦100,000</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Card Payment</td>
                  <td className="py-3">₦1,000,000</td>
                  <td className="py-3">₦30,000,000</td>
                  <td className="py-3">₦500,000</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">QR Code Payment</td>
                  <td className="py-3">₦200,000</td>
                  <td className="py-3">₦6,000,000</td>
                  <td className="py-3">₦50,000</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">Bank Transfer</td>
                  <td className="py-3">₦2,000,000</td>
                  <td className="py-3">₦60,000,000</td>
                  <td className="py-3">₦1,000,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
