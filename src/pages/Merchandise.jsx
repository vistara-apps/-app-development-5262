import React from 'react'
import { MerchCard } from '../components/MerchCard'
import { useAppContext } from '../context/AppContext'
import { ShoppingCart, Heart } from 'lucide-react'

export function Merchandise() {
  const { state } = useAppContext()

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-text-primary">Official Store</h1>
        <button className="btn-secondary flex items-center gap-2">
          <ShoppingCart size={16} />
          Cart (0)
        </button>
      </div>

      {/* Store Info */}
      <div className="card">
        <h3 className="font-semibold mb-2">Support NK Opava</h3>
        <p className="text-sm text-text-secondary">
          Every purchase helps support our club and team. All merchandise is officially licensed.
        </p>
      </div>

      {/* Featured Items */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Featured Items</h2>
        <div className="grid grid-cols-1 gap-4">
          {state.merchandise.map(item => (
            <MerchCard key={item.merchId} item={item} />
          ))}
        </div>
      </div>

      {/* Support the Club */}
      <div className="card">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Heart className="text-red-500" size={20} />
          Support the Club
        </h3>
        <p className="text-sm text-text-secondary mb-3">
          Make a direct donation to support our team's activities and growth.
        </p>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <button className="btn-secondary text-sm py-1">100 CZK</button>
          <button className="btn-secondary text-sm py-1">500 CZK</button>
          <button className="btn-secondary text-sm py-1">1000 CZK</button>
        </div>
        <button className="btn-primary w-full">
          Make a Donation
        </button>
      </div>

      {/* Sponsors */}
      <div className="card">
        <h3 className="font-semibold mb-3">Our Sponsors</h3>
        <p className="text-sm text-text-secondary mb-3">
          Thank you to our amazing sponsors who make our club possible:
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-16 bg-gray-100 rounded-md flex items-center justify-center">
            <span className="text-xs text-gray-500">Sponsor 1</span>
          </div>
          <div className="h-16 bg-gray-100 rounded-md flex items-center justify-center">
            <span className="text-xs text-gray-500">Sponsor 2</span>
          </div>
        </div>
        <button className="btn-secondary w-full mt-3">
          Become a Sponsor
        </button>
      </div>
    </div>
  )
}