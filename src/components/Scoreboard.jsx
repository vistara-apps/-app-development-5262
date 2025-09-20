import React from 'react'

export function Scoreboard({ match, variant = 'live' }) {
  const isLive = variant === 'live' && match.status === 'live'
  
  return (
    <div className={`card ${isLive ? 'border border-accent' : ''}`}>
      {isLive && (
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-red-600">LIVE</span>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <div className="flex-1 text-center">
          <p className="font-medium text-sm">{match.homeTeam}</p>
          <p className="text-2xl font-bold text-primary">{match.score.home}</p>
        </div>
        
        <div className="px-4">
          <div className="text-xl font-bold text-text-secondary">:</div>
        </div>
        
        <div className="flex-1 text-center">
          <p className="font-medium text-sm">{match.awayTeam}</p>
          <p className="text-2xl font-bold text-primary">{match.score.away}</p>
        </div>
      </div>
      
      <div className="mt-2 text-center text-sm text-text-secondary">
        {match.status === 'upcoming' 
          ? `${match.dateTime.toLocaleDateString()} ${match.dateTime.toLocaleTimeString()}`
          : match.status === 'live'
          ? 'Match in progress'
          : 'Match completed'
        }
      </div>
    </div>
  )
}