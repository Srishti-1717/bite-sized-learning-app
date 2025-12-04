import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Upload, Video, Plus, Tag, Hash, TrendingUp, Users } from 'lucide-react'
import { saveVideo, getVideos, saveMicroCourse, getMicroCourses } from '../utils/storage'
import Navbar from '../components/Navbar'

export default function CreatorDashboard({ user, onLogout }) {
  const [showUpload, setShowUpload] = useState(false)
  const [showCourse, setShowCourse] = useState(false)
  const [videos, setVideos] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const myVideos = getVideos().filter(v => v.creatorId === user.id || !v.creatorId)
    const myCourses = getMicroCourses().filter(c => c.creatorId === user.id || !c.creatorId)
    setVideos(myVideos)
    setCourses(myCourses)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar user={user} onLogout={onLogout} role="creator" />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Creator Dashboard
            </span>
          </h1>
          <p className="text-gray-400">Upload videos and build micro-courses</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowUpload(true)}
            className="p-6 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl border border-purple-500/30 flex items-center gap-4 hover:border-purple-500/50 transition-all"
          >
            <div className="p-3 bg-purple-500 rounded-xl">
              <Upload className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">Upload New Video</h3>
              <p className="text-sm text-gray-400">Share a 30-90 second lesson</p>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCourse(true)}
            className="p-6 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl border border-indigo-500/30 flex items-center gap-4 hover:border-indigo-500/50 transition-all"
          >
            <div className="p-3 bg-indigo-500 rounded-xl">
              <Plus className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">Create Micro-Course</h3>
              <p className="text-sm text-gray-400">Combine videos into a course</p>
            </div>
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard icon={<Video className="w-5 h-5" />} label="Total Videos" value={videos.length} />
          <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Total Views" value={videos.reduce((sum, v) => sum + (v.views || 0), 0)} />
          <StatCard icon={<Users className="w-5 h-5" />} label="Micro-Courses" value={courses.length} />
        </div>

        {/* My Videos */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">My Videos</h2>
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {videos.map((video) => (
                <VideoItem key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-gray-400">No videos yet. Upload your first one!</p>
            </div>
          )}
        </div>

        {/* My Micro-Courses */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Micro-Courses</h2>
          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => (
                <CourseItem key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-gray-400">No micro-courses yet. Create your first one!</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <UploadModal
          user={user}
          onClose={() => setShowUpload(false)}
          onSuccess={() => {
            loadData()
            setShowUpload(false)
          }}
        />
      )}

      {/* Create Course Modal */}
      {showCourse && (
        <CreateCourseModal
          user={user}
          videos={videos}
          onClose={() => setShowCourse(false)}
          onSuccess={() => {
            loadData()
            setShowCourse(false)
          }}
        />
      )}
    </div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <div className="text-purple-400">{icon}</div>
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  )
}

function VideoItem({ video }) {
  return (
    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
      <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg mb-3 overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
      </div>
      <h3 className="font-semibold mb-1 line-clamp-1">{video.title}</h3>
      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>{video.views || 0} views</span>
        <span>{video.likes || 0} likes</span>
      </div>
    </div>
  )
}

function CourseItem({ course }) {
  return (
    <div className="p-6 bg-white/5 rounded-xl border border-white/10">
      <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg mb-4 overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
      </div>
      <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
      <p className="text-sm text-gray-400 mb-3">{course.description}</p>
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <Video className="w-4 h-4" />
        <span>{course.videos.length} videos</span>
      </div>
    </div>
  )
}

function UploadModal({ user, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 60,
    topic: 'Web Development',
    skillLevel: 'Beginner',
    tags: '',
    videoUrl: '',
    thumbnail: 'https://via.placeholder.com/400x600/6366f1/ffffff?text=Video'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const tags = formData.tags.split(',').map(t => t.trim()).filter(Boolean)
    
    saveVideo({
      ...formData,
      tags,
      creator: user.name,
      creatorId: user.id.toString(),
      thumbnail: formData.thumbnail || `https://via.placeholder.com/400x600/6366f1/ffffff?text=${encodeURIComponent(formData.title)}`
    })
    
    onSuccess()
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-white/10 p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Upload New Video</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="e.g., Introduction to React Hooks"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              rows="3"
              placeholder="Brief description of what learners will learn"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Duration (seconds) *</label>
              <input
                type="number"
                required
                min="30"
                max="90"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Skill Level *</label>
              <select
                value={formData.skillLevel}
                onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Topic *</label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
            >
              <option>Web Development</option>
              <option>Programming</option>
              <option>Design</option>
              <option>Business</option>
              <option>Data Science</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="e.g., React, JavaScript, Frontend"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Video URL</label>
            <input
              type="url"
              value={formData.videoUrl}
              onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Thumbnail URL</label>
            <input
              type="url"
              value={formData.thumbnail}
              onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="https://..."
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
              Upload Video
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function CreateCourseModal({ user, videos, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    selectedVideos: [],
    tags: '',
    skillLevel: 'Beginner',
    thumbnail: 'https://via.placeholder.com/400x600/6366f1/ffffff?text=Course'
  })

  const handleVideoToggle = (videoId) => {
    setFormData({
      ...formData,
      selectedVideos: formData.selectedVideos.includes(videoId)
        ? formData.selectedVideos.filter(id => id !== videoId)
        : [...formData.selectedVideos, videoId]
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.selectedVideos.length === 0) {
      alert('Please select at least one video')
      return
    }

    const tags = formData.tags.split(',').map(t => t.trim()).filter(Boolean)
    
    saveMicroCourse({
      ...formData,
      tags,
      creator: user.name,
      creatorId: user.id.toString(),
      videos: formData.selectedVideos
    })
    
    onSuccess()
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-white/10 p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Create Micro-Course</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Course Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              placeholder="e.g., React Fundamentals in 5 Minutes"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              rows="3"
              placeholder="What will learners achieve in this course?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Select Videos *</label>
            <div className="max-h-64 overflow-y-auto space-y-2 bg-white/5 rounded-lg p-4">
              {videos.length > 0 ? (
                videos.map((video) => (
                  <label
                    key={video.id}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={formData.selectedVideos.includes(video.id)}
                      onChange={() => handleVideoToggle(video.id)}
                      className="w-4 h-4 text-purple-500"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{video.title}</p>
                      <p className="text-sm text-gray-400">{video.duration}s</p>
                    </div>
                  </label>
                ))
              ) : (
                <p className="text-gray-400 text-center py-4">
                  No videos available. Upload videos first!
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Skill Level *</label>
              <select
                value={formData.skillLevel}
                onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                placeholder="React, JavaScript, Frontend"
              />
            </div>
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
              Create Course
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
