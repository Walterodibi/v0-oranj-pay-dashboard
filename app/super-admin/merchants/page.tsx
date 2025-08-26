export default function MerchantsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">All Merchants</h1>
        <p className="text-gray-600 mt-1">Manage and monitor all registered merchants</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900">Total Merchants</h3>
            <p className="text-2xl font-bold text-blue-600">1,247</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-green-900">Active This Month</h3>
            <p className="text-2xl font-bold text-green-600">892</p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-orange-900">Pending Verification</h3>
            <p className="text-2xl font-bold text-orange-600">23</p>
          </div>
        </div>

        <div className="border rounded-lg">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Merchant</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Revenue</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-900">Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900">Bloom Fashion Store</td>
                <td className="px-4 py-3">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Active</span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">₦2,450,000</td>
                <td className="px-4 py-3 text-sm text-gray-900">156</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900">Tech Hub Electronics</td>
                <td className="px-4 py-3">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Active</span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">₦1,890,000</td>
                <td className="px-4 py-3 text-sm text-gray-900">89</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
