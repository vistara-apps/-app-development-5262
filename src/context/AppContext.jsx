import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  matches: [
    {
      matchId: 1,
      dateTime: new Date(),
      homeTeam: 'Nohejbal Klub Opava',
      awayTeam: 'TJ Sokol Brno',
      score: { home: 2, away: 1 },
      status: 'live'
    },
    {
      matchId: 2,
      dateTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      homeTeam: 'Nohejbal Klub Opava',
      awayTeam: 'SK Zlín',
      score: { home: 0, away: 0 },
      status: 'upcoming'
    }
  ],
  posts: [
    {
      postId: 1,
      userId: 1,
      content: 'Great match today! The team played exceptionally well!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 15,
      author: { fName: 'Jan', lName: 'Novák', handle: 'jnovak' },
      comments: [
        {
          commentId: 1,
          postId: 1,
          userId: 2,
          content: 'Absolutely agree! Best performance this season.',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          author: { fName: 'Petr', lName: 'Svoboda', handle: 'psvoboda' }
        }
      ]
    }
  ],
  events: [
    {
      eventId: 1,
      name: 'Season Opening Ceremony',
      description: 'Join us for the official start of the new season!',
      dateTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      location: 'Opava Sports Center',
      rsvpCount: 45,
      volunteerSlots: 10
    }
  ],
  merchandise: [
    {
      merchId: 1,
      name: 'Official Team Jersey',
      description: 'Official Nohejbal Klub Opava home jersey',
      price: 850,
      imageUrl: '/api/placeholder/300/300'
    },
    {
      merchId: 2,
      name: 'Club Scarf',
      description: 'Show your support with our official scarf',
      price: 250,
      imageUrl: '/api/placeholder/300/300'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'ADD_POST':
      return { 
        ...state, 
        posts: [{ 
          ...action.payload, 
          postId: state.posts.length + 1,
          timestamp: new Date(),
          likes: 0,
          comments: []
        }, ...state.posts] 
      }
    case 'LIKE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload
            ? { ...post, likes: post.likes + 1 }
            : post
        )
      }
    case 'ADD_COMMENT':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.postId === action.payload.postId
            ? {
                ...post,
                comments: [...post.comments, {
                  ...action.payload.comment,
                  commentId: post.comments.length + 1,
                  timestamp: new Date()
                }]
              }
            : post
        )
      }
    case 'RSVP_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.eventId === action.payload
            ? { ...event, rsvpCount: event.rsvpCount + 1 }
            : event
        )
      }
    case 'UPDATE_MATCH_SCORE':
      return {
        ...state,
        matches: state.matches.map(match =>
          match.matchId === action.payload.matchId
            ? { ...match, score: action.payload.score }
            : match
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}