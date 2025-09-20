import React from 'react'
import { EventCard } from '../components/EventCard'
import { useAppContext } from '../context/AppContext'
import { Calendar, Plus } from 'lucide-react'

export function Events() {
  const { state } = useAppContext()

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-text-primary">Events</h1>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          Create Event
        </button>
      </div>

      {/* Event Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-lg font-bold text-primary">{state.events.length}</p>
          <p className="text-xs text-text-secondary">Upcoming</p>
        </div>
        <div className="card text-center">
          <p className="text-lg font-bold text-primary">45</p>
          <p className="text-xs text-text-secondary">Attending</p>
        </div>
        <div className="card text-center">
          <p className="text-lg font-bold text-primary">10</p>
          <p className="text-xs text-text-secondary">Volunteers</p>
        </div>
      </div>

      {/* Upcoming Events */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Upcoming Events</h2>
        {state.events.map(event => (
          <EventCard key={event.eventId} event={event} variant="upcoming" />
        ))}
      </div>

      {/* Volunteer Opportunities */}
      <div className="card">
        <h3 className="font-semibold mb-3">Volunteer Opportunities</h3>
        <p className="text-sm text-text-secondary mb-3">
          Help make our events successful! We're looking for volunteers for:
        </p>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between">
            <span>Event Setup</span>
            <span className="text-primary font-medium">3 needed</span>
          </li>
          <li className="flex justify-between">
            <span>Registration Desk</span>
            <span className="text-primary font-medium">2 needed</span>
          </li>
          <li className="flex justify-between">
            <span>Cleanup Crew</span>
            <span className="text-primary font-medium">5 needed</span>
          </li>
        </ul>
        <button className="btn-primary w-full mt-3">
          Sign Up to Volunteer
        </button>
      </div>
    </div>
  )
}