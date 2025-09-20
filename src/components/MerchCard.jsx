import React, { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { usePaymentContext } from '../hooks/usePaymentContext'

export function MerchCard({ item }) {
  const [paid, setPaid] = useState(false)
  const [loading, setLoading] = useState(false)
  const { createSession } = usePaymentContext()

  const handlePurchase = async () => {
    try {
      setLoading(true)
      await createSession(`$${(item.price / 100).toFixed(2)}`)
      setPaid(true)
      setTimeout(() => setPaid(false), 3000)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="w-full h-48 bg-gray-200 rounded-md mb-3 flex items-center justify-center">
        <span className="text-gray-400">Image Placeholder</span>
      </div>
      
      <h3 className="font-semibold mb-2">{item.name}</h3>
      <p className="text-sm text-text-secondary mb-3">{item.description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-primary">{item.price} CZK</span>
        <button
          onClick={handlePurchase}
          disabled={loading || paid}
          className={`btn-primary flex items-center gap-2 ${
            paid ? 'bg-accent' : ''
          } ${loading ? 'opacity-50' : ''}`}
        >
          <ShoppingCart size={16} />
          {paid ? 'Purchased!' : loading ? 'Processing...' : 'Buy'}
        </button>
      </div>
    </div>
  )
}