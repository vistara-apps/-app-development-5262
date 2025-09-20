import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { LiveMatches } from './pages/LiveMatches'
import { Community } from './pages/Community'
import { Events } from './pages/Events'
import { Merchandise } from './pages/Merchandise'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-bg">
          <AppShell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/matches" element={<LiveMatches />} />
              <Route path="/community" element={<Community />} />
              <Route path="/events" element={<Events />} />
              <Route path="/merchandise" element={<Merchandise />} />
            </Routes>
          </AppShell>
        </div>
      </Router>
    </AppProvider>
  )
}

export default App