"use client"
import { Save, Monitor, Printer, Wifi, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"

export default function POSSettingsPage() {
  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "POS settings have been updated successfully.",
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">POS Settings</h1>
          <p className="text-gray-600">Configure Point of Sale system settings and preferences</p>
        </div>
        <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      {/* Display Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Display Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <select id="theme" className="w-full p-2 border rounded-md mt-1">
                  <option value="light">Light Theme</option>
                  <option value="dark">Dark Theme</option>
                  <option value="auto">Auto (System)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="language">Language</Label>
                <select id="language" className="w-full p-2 border rounded-md mt-1">
                  <option value="en">English</option>
                  <option value="yo">Yoruba</option>
                  <option value="ha">Hausa</option>
                  <option value="ig">Igbo</option>
                </select>
              </div>
              <div>
                <Label htmlFor="font-size">Font Size</Label>
                <select id="font-size" className="w-full p-2 border rounded-md mt-1">
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Product Images</Label>
                  <p className="text-sm text-gray-600">Display product images on POS interface</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Stock Levels</Label>
                  <p className="text-sm text-gray-600">Display current stock levels</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-refresh</Label>
                  <p className="text-sm text-gray-600">Automatically refresh product data</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Receipt Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Printer className="h-5 w-5" />
            Receipt Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="receipt-header">Receipt Header</Label>
                <Input id="receipt-header" defaultValue="OranjPay POS System" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="receipt-footer">Receipt Footer</Label>
                <Input id="receipt-footer" defaultValue="Thank you for your business!" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="printer-name">Default Printer</Label>
                <select id="printer-name" className="w-full p-2 border rounded-md mt-1">
                  <option value="thermal">Thermal Printer</option>
                  <option value="laser">Laser Printer</option>
                  <option value="inkjet">Inkjet Printer</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-print Receipt</Label>
                  <p className="text-sm text-gray-600">Automatically print after transaction</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Print Customer Copy</Label>
                  <p className="text-sm text-gray-600">Print customer receipt copy</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Print Store Copy</Label>
                  <p className="text-sm text-gray-600">Print store receipt copy</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hardware Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wifi className="h-5 w-5" />
            Hardware Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="cash-drawer">Cash Drawer</Label>
                <select id="cash-drawer" className="w-full p-2 border rounded-md mt-1">
                  <option value="none">No Cash Drawer</option>
                  <option value="serial">Serial Port</option>
                  <option value="usb">USB Connection</option>
                </select>
              </div>
              <div>
                <Label htmlFor="barcode-scanner">Barcode Scanner</Label>
                <select id="barcode-scanner" className="w-full p-2 border rounded-md mt-1">
                  <option value="none">No Scanner</option>
                  <option value="usb">USB Scanner</option>
                  <option value="bluetooth">Bluetooth Scanner</option>
                </select>
              </div>
              <div>
                <Label htmlFor="card-reader">Card Reader</Label>
                <select id="card-reader" className="w-full p-2 border rounded-md mt-1">
                  <option value="none">No Card Reader</option>
                  <option value="usb">USB Card Reader</option>
                  <option value="bluetooth">Bluetooth Reader</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-open Cash Drawer</Label>
                  <p className="text-sm text-gray-600">Open drawer after cash payment</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Barcode Beep</Label>
                  <p className="text-sm text-gray-600">Sound when scanning barcodes</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Touch Screen Mode</Label>
                  <p className="text-sm text-gray-600">Optimize for touch screen devices</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            System Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                <Input id="session-timeout" type="number" defaultValue="30" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="backup-frequency">Backup Frequency</Label>
                <select id="backup-frequency" className="w-full p-2 border rounded-md mt-1">
                  <option value="hourly">Every Hour</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <div>
                <Label htmlFor="sync-interval">Data Sync Interval (minutes)</Label>
                <Input id="sync-interval" type="number" defaultValue="5" className="mt-1" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Offline Mode</Label>
                  <p className="text-sm text-gray-600">Allow POS to work without internet</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-logout</Label>
                  <p className="text-sm text-gray-600">Automatically logout inactive users</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Debug Mode</Label>
                  <p className="text-sm text-gray-600">Enable detailed error logging</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
