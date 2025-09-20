import React, { useState } from 'react'
import { Heart, MessageCircle, Send } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export function ChatThread({ post, variant = 'compact' }) {
  const { dispatch } = useAppContext()
  const [newComment, setNewComment] = useState('')
  const [showComments, setShowComments] = useState(false)

  const handleLike = () => {
    dispatch({ type: 'LIKE_POST', payload: post.postId })
  }

  const handleComment = () => {
    if (newComment.trim()) {
      dispatch({
        type: 'ADD_COMMENT',
        payload: {
          postId: post.postId,
          comment: {
            userId: 999,
            content: newComment,
            author: { fName: 'You', lName: '', handle: 'you' }
          }
        }
      })
      setNewComment('')
    }
  }

  return (
    <div className="card mb-4">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
          {post.author.fName[0]}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm">{post.author.fName} {post.author.lName}</span>
            <span className="text-xs text-text-secondary">@{post.author.handle}</span>
            <span className="text-xs text-text-secondary">
              {post.timestamp.toLocaleDateString()}
            </span>
          </div>
          <p className="text-sm text-text-primary mb-3">{post.content}</p>
          
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 text-text-secondary hover:text-red-500 transition-colors"
            >
              <Heart size={16} />
              <span className="text-xs">{post.likes}</span>
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1 text-text-secondary hover:text-primary transition-colors"
            >
              <MessageCircle size={16} />
              <span className="text-xs">{post.comments.length}</span>
            </button>
          </div>
        </div>
      </div>

      {showComments && (
        <div className="mt-4 pl-11">
          {post.comments.map(comment => (
            <div key={comment.commentId} className="mb-3 pb-3 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-xs">{comment.author.fName} {comment.author.lName}</span>
                <span className="text-xs text-text-secondary">
                  {comment.timestamp.toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-text-primary">{comment.content}</p>
            </div>
          ))}
          
          <div className="flex gap-2 mt-3">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleComment()}
            />
            <button
              onClick={handleComment}
              className="p-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}