import React from 'react'
import { Scoreboard } from '../components/Scoreboard'
import { ChatThread } from '../components/ChatThread'
import { EventCard } from '../components/EventCard'
import { useAppContext } from '../context/AppContext'
import { TrendingUp, Users, Calendar } from 'lucide-react'

export function Dashboard() {
  const { state } = useAppContext()
  const liveMatch = state.matches.find(match => match.status === 'live')
  const upcomingEvent = state.events[0]
  const recentPosts = state.posts.slice(0, 2)

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="text-center py-6">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Welcome to NK Opava Connect
        </h1>
        <p className="text-text-secondary">
          Your hub for all things Nohejbal Klub Opava
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-lg font-bold text-primary">2-1</p>
          <p className="text-xs text-text-secondary">Current Score</p>
        </div>
        <div className="card text-center">
          <Users className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-lg font-bold text-primary">240</p>
          <p className="text-xs text-text-secondary">Community</p>
        </div>
        <div className="card text-center">
          <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-lg font-bold text-primary">3</p>
          <p className="text-xs text-text-secondary">Events</p>
        </div>
      </div>

      {/* Live Match */}
      {liveMatch && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Live Match</h2>
          <Scoreboard match={liveMatch} variant="live" />
        </div>
      )}

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Recent Activity</h2>
        {recentPosts.map(post => (
          <ChatThread key={post.postId} post={post} variant="compact" />
        ))}
      </div>

      {/* Upcoming Event */}
      {upcomingEvent && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Next Event</h2>
          <EventCard event={upcomingEvent} />
        </div>
      )}
    </div>
  )
}