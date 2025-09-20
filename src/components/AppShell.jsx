import React from 'react'
import { NavLink } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Home, Tv, Users, Calendar, ShoppingBag } from 'lucide-react'

export function AppShell({ children }) {
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/matches', icon: Tv, label: 'Matches' },
    { path: '/community', icon: Users, label: 'Community' },
    { path: '/events', icon: Calendar, label: 'Events' },
    { path: '/merchandise', icon: ShoppingBag, label: 'Store' },
  ]

  return (
    <div className="w-full max-w-md mx-auto bg-surface min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-primary text-white p-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold">NK Opava</h1>
          <p className="text-sm opacity-90">Connect</p>
        </div>
        <div className="scale-75">
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface border-t border-gray-200 flex">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 px-1 text-xs transition-colors duration-150 ${
                isActive
                  ? 'text-primary bg-blue-50'
                  : 'text-text-secondary hover:text-primary'
              }`
            }
          >
            <Icon size={20} className="mb-1" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}