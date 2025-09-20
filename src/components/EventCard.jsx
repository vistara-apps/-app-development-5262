import React from 'react'
import { Calendar, MapPin, Users, UserPlus } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export function EventCard({ event, variant = 'upcoming' }) {
  const { dispatch } = useAppContext()

  const handleRSVP = () => {
    dispatch({ type: 'RSVP_EVENT', payload: event.eventId })
  }

  return (
    <div className="card mb-4">
      <h3 className="font-semibold text-lg mb-2">{event.name}</h3>
      <p className="text-sm text-text-secondary mb-3">{event.description}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Calendar size={16} />
          <span>{event.dateTime.toLocaleDateString()} at {event.dateTime.toLocaleTimeString()}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <MapPin size={16} />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Users size={16} />
          <span>{event.rsvpCount} attending</span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={handleRSVP}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          <UserPlus size={16} />
          RSVP
        </button>
        <button className="btn-secondary">
          Volunteer
        </button>
      </div>
    </div>
  )
}