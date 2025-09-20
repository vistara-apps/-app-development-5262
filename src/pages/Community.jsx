import React, { useState } from 'react'
import { ChatThread } from '../components/ChatThread'
import { useAppContext } from '../context/AppContext'
import { Plus, Send } from 'lucide-react'

export function Community() {
  const { state, dispatch } = useAppContext()
  const [newPost, setNewPost] = useState('')
  const [showNewPostForm, setShowNewPostForm] = useState(false)

  const handleCreatePost = () => {
    if (newPost.trim()) {
      dispatch({
        type: 'ADD_POST',
        payload: {
          userId: 999,
          content: newPost,
          author: { fName: 'You', lName: '', handle: 'you' }
        }
      })
      setNewPost('')
      setShowNewPostForm(false)
    }
  }

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-text-primary">Community</h1>
        <button
          onClick={() => setShowNewPostForm(!showNewPostForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          New Post
        </button>
      </div>

      {/* New Post Form */}
      {showNewPostForm && (
        <div className="card">
          <h3 className="font-semibold mb-3">Create New Post</h3>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="What's on your mind about NK Opava?"
            className="w-full p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleCreatePost}
              className="btn-primary flex items-center gap-2"
            >
              <Send size={16} />
              Post
            </button>
            <button
              onClick={() => setShowNewPostForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Community Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary">{state.posts.length}</p>
          <p className="text-sm text-text-secondary">Posts</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary">240</p>
          <p className="text-sm text-text-secondary">Members</p>
        </div>
      </div>

      {/* Posts Feed */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Recent Posts</h2>
        {state.posts.map(post => (
          <ChatThread key={post.postId} post={post} />
        ))}
      </div>
    </div>
  )
}