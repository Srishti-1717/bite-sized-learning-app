import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Play, 
  Heart, 
  MessageCircle, 
  Bookmark, 
  BookOpen, 
  TrendingUp,
  Search,
  Filter
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { getVideos, updateVideo, getMicroCourses } from '../utils/storage'
import VideoCard from '../components/VideoCard'
import MicroCourseCard from '../components/MicroCourseCard'
import Navbar from '../components/Navbar'
import VideoPlayer from '../components/VideoPlayer'

export default function LearnerFeed({ user, onLogout }) {
  const [videos, setVideos] = useState([])
  const [microCourses, setMicroCourses] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVideo, setSelectedVideo] = useState(null)

  useEffect(() => {
    loadVideos()
    loadMicroCourses()
  }, [])

  const loadVideos = () => {
    const allVideos = getVideos()
    setVideos(allVideos)
  }

  const loadMicroCourses = () => {
    const allCourses = getMicroCourses()
    setMicroCourses(allCourses)
  }

  const handleLike = (videoId) => {
    const video = videos.find(v => v.id === videoId)
    if (video) {
      const updatedVideo = updateVideo(videoId, {
        likes: video.likes + (video.liked ? -1 : 1),
        liked: !video.liked
      })
      loadVideos()
    }
  }

  const handleView = (videoId) => {
    const video = videos.find(v => v.id === videoId)
    if (video) {
      updateVideo(videoId, { views: video.views + 1 })
      loadVideos()
    }
  }

  const filteredVideos = videos.filter(video => {
    const matchesFilter = filter === 'all' || 
      video.topic.toLowerCase() === filter.toLowerCase() ||
      video.skillLevel.toLowerCase() === filter.toLowerCase()
    
    const matchesSearch = searchQuery === '' ||
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    return matchesFilter && matchesSearch
  })

  const topics = ['all', ...new Set(videos.map(v => v.topic))]

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar user={user} onLogout={onLogout} role="learner" />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Your Learning Feed
            </span>
          </h1>
          <p className="text-gray-400">Scroll, learn, and level up in minutes</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search videos, topics, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setFilter(topic)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  filter === topic
                    ? 'bg-purple-500 text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                {topic.charAt(0).toUpperCase() + topic.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Micro-Courses */}
        {microCourses.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-purple-400" />
              Featured Micro-Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {microCourses.slice(0, 3).map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MicroCourseCard course={course} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Video Grid */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Educational Videos</h2>
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <VideoCard
                    video={video}
                    onLike={() => handleLike(video.id)}
                    onView={() => handleView(video.id)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No videos found. Try adjusting your filters.</p>
            </div>
          )}
        </div>

        {/* AI Learning Summary (Mock) */}
        {filteredVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl border border-purple-500/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-semibold">AI Learning Insights</h3>
            </div>
            <p className="text-gray-300">
              Based on your viewing history, you're interested in{' '}
              <span className="font-semibold text-purple-400">Web Development</span>. 
              We recommend focusing on <span className="font-semibold text-purple-400">React</span> fundamentals 
              before moving to advanced topics. You've watched {videos.filter(v => v.views > 0).length} videos today!
            </p>
          </motion.div>
        )}

        {/* Video Player Modal */}
        {selectedVideo && (
          <VideoPlayer
            video={selectedVideo}
            onClose={() => setSelectedVideo(null)}
            autoPlay={true}
          />
        )}
      </div>
    </div>
  )
}

