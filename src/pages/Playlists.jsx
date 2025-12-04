import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, List, Trash2, Play, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getPlaylists, savePlaylist, updatePlaylist } from '../utils/storage'
import { getVideos } from '../utils/storage'
import Navbar from '../components/Navbar'

export default function Playlists({ user, onLogout }) {
  const [playlists, setPlaylists] = useState([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedPlaylist, setSelectedPlaylist] = useState(null)

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = () => {
    const allPlaylists = getPlaylists()
    setPlaylists(allPlaylists)
  }

  const handleCreatePlaylist = (name, description) => {
    savePlaylist({
      name,
      description,
      userId: user.id,
      videoIds: []
    })
    loadPlaylists()
    setShowCreateModal(false)
  }

  const handleDeletePlaylist = (playlistId) => {
    const updatedPlaylists = playlists.filter(p => p.id !== playlistId)
    localStorage.setItem('playlists', JSON.stringify(updatedPlaylists))
    loadPlaylists()
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar user={user} onLogout={onLogout} role="learner" />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                My Learning Playlists
              </span>
            </h1>
            <p className="text-gray-400">Organize your learning journey</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl font-semibold flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Playlist</span>
          </motion.button>
        </div>

        {/* Playlists Grid */}
        {playlists.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                onDelete={handleDeletePlaylist}
                onView={() => setSelectedPlaylist(playlist)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
            <List className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg mb-4">No playlists yet</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-purple-500 rounded-xl font-semibold"
            >
              Create Your First Playlist
            </button>
          </div>
        )}

        {/* View Playlist Modal */}
        {selectedPlaylist && (
          <PlaylistViewModal
            playlist={selectedPlaylist}
            onClose={() => setSelectedPlaylist(null)}
            onUpdate={loadPlaylists}
          />
        )}

        {/* Create Playlist Modal */}
        {showCreateModal && (
          <CreatePlaylistModal
            onClose={() => setShowCreateModal(false)}
            onCreate={handleCreatePlaylist}
          />
        )}
      </div>
    </div>
  )
}

function PlaylistCard({ playlist, onDelete, onView }) {
  const videos = getVideos()
  const playlistVideos = videos.filter(v => playlist.videoIds?.includes(v.id))
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all cursor-pointer"
      onClick={onView}
    >
      <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 relative">
        {playlistVideos.length > 0 && (
          <img
            src={playlistVideos[0].thumbnail}
            alt={playlist.name}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center">
            <BookOpen className="w-12 h-12 text-white mb-2 mx-auto" />
            <span className="text-2xl font-bold">{playlistVideos.length}</span>
            <p className="text-sm text-gray-300">videos</p>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg flex-1">{playlist.name}</h3>
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (confirm('Delete this playlist?')) {
                onDelete(playlist.id)
              }
            }}
            className="text-red-400 hover:text-red-500 p-1"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-gray-400 mb-3">{playlist.description}</p>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Play className="w-4 h-4" />
          <span>{playlistVideos.length} videos</span>
        </div>
      </div>
    </motion.div>
  )
}

function CreatePlaylistModal({ onClose, onCreate }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onCreate(name, description)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-white/10 p-6 max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Create Playlist</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Playlist Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="e.g., React Fundamentals"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              rows="3"
              placeholder="What's this playlist about?"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg font-semibold hover:opacity-90 transition-all"
            >
              Create
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function PlaylistViewModal({ playlist, onClose, onUpdate }) {
  const [videos, setVideos] = useState([])
  const [allVideos, setAllVideos] = useState([])

  useEffect(() => {
    loadVideos()
  }, [])

  const loadVideos = () => {
    const all = getVideos()
    setAllVideos(all)
    const playlistVideos = all.filter(v => playlist.videoIds?.includes(v.id))
    setVideos(playlistVideos)
  }

  const handleAddVideo = (videoId) => {
    if (!playlist.videoIds?.includes(videoId)) {
      const updatedPlaylist = {
        ...playlist,
        videoIds: [...(playlist.videoIds || []), videoId]
      }
      updatePlaylist(playlist.id, updatedPlaylist)
      loadVideos()
      onUpdate()
    }
  }

  const handleRemoveVideo = (videoId) => {
    const updatedPlaylist = {
      ...playlist,
      videoIds: playlist.videoIds?.filter(id => id !== videoId) || []
    }
    updatePlaylist(playlist.id, updatedPlaylist)
    loadVideos()
    onUpdate()
  }

  const availableVideos = allVideos.filter(v => !playlist.videoIds?.includes(v.id))

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-white/10 p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{playlist.name}</h2>
            <p className="text-gray-400">{playlist.description}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        {/* Playlist Videos */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Videos in Playlist ({videos.length})</h3>
          {videos.length > 0 ? (
            <div className="space-y-3">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="flex items-center gap-4 p-3 bg-white/5 rounded-lg"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-24 h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{video.title}</h4>
                    <p className="text-sm text-gray-400">{video.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                      <span>{video.duration}s</span>
                      <span>{video.views} views</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveVideo(video.id)}
                    className="text-red-400 hover:text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No videos in this playlist yet</p>
          )}
        </div>

        {/* Add Videos */}
        {availableVideos.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Add Videos</h3>
            <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
              {availableVideos.map((video) => (
                <button
                  key={video.id}
                  onClick={() => handleAddVideo(video.id)}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all text-left"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-16 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm line-clamp-1">{video.title}</h4>
                    <p className="text-xs text-gray-400">{video.duration}s</p>
                  </div>
                  <Plus className="w-5 h-5 text-purple-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
