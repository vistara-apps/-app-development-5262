import React, { useState, useEffect } from 'react'
import { Scoreboard } from '../components/Scoreboard'
import { useAppContext } from '../context/AppContext'
import { Play, Pause, RotateCcw } from 'lucide-react'

export function LiveMatches() {
  const { state, dispatch } = useAppContext()
  const [selectedMatch, setSelectedMatch] = useState(null)

  useEffect(() => {
    const liveMatch = state.matches.find(match => match.status === 'live')
    if (liveMatch) {
      setSelectedMatch(liveMatch)
    }
  }, [state.matches])

  const simulateScoreUpdate = (matchId) => {
    const match = state.matches.find(m => m.matchId === matchId)
    if (match) {
      const newScore = {
        home: Math.max(0, match.score.home + (Math.random() > 0.5 ? 1 : 0)),
        away: Math.max(0, match.score.away + (Math.random() > 0.5 ? 1 : 0))
      }
      dispatch({
        type: 'UPDATE_MATCH_SCORE',
        payload: { matchId, score: newScore }
      })
    }
  }

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-bold text-text-primary">Live Matches</h1>

      {/* Live Match Detail */}
      {selectedMatch && (
        <div className="space-y-4">
          <Scoreboard match={selectedMatch} variant="live" />
          
          {selectedMatch.status === 'live' && (
            <div className="card">
              <h3 className="font-semibold mb-3">Match Controls (Demo)</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => simulateScoreUpdate(selectedMatch.matchId)}
                  className="btn-primary flex items-center gap-2"
                >
                  <Play size={16} />
                  Update Score
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  <Pause size={16} />
                  Pause
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  <RotateCcw size={16} />
                  Reset
                </button>
              </div>
            </div>
          )}

          {/* Live Stats */}
          <div className="card">
            <h3 className="font-semibold mb-3">Match Statistics</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{selectedMatch.score.home}</p>
                <p className="text-sm text-text-secondary">Goals</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{selectedMatch.score.away}</p>
                <p className="text-sm text-text-secondary">Goals</p>
              </div>
            </div>
          </div>

          {/* Live Chat Simulation */}
          <div className="card">
            <h3 className="font-semibold mb-3">Live Commentary</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              <div className="text-sm">
                <span className="font-medium">65'</span> - Great defensive play by NK Opava!
              </div>
              <div className="text-sm">
                <span className="font-medium">62'</span> - Corner kick for the home team
              </div>
              <div className="text-sm text-accent font-medium">
                <span className="font-bold">58'</span> - ⚽ GOAL! NK Opava takes the lead!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Matches */}
      <div>
        <h2 className="text-lg font-semibold mb-3">All Matches</h2>
        {state.matches.map(match => (
          <div
            key={match.matchId}
            onClick={() => setSelectedMatch(match)}
            className={`cursor-pointer mb-3 ${
              selectedMatch?.matchId === match.matchId ? 'ring-2 ring-primary rounded-lg' : ''
            }`}
          >
            <Scoreboard 
              match={match} 
              variant={match.status === 'live' ? 'live' : 'prematch'} 
            />
          </div>
        ))}
      </div>
    </div>
  )
}