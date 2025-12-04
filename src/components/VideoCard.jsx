import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Heart, MessageCircle, Clock, User, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function VideoCard({ video, onLike, onView }) {
  const [isHovered, setIsHovered] = useState(false)
  const [liked, setLiked] = useState(video.liked || false)

  const handleLike = (e) => {
    e.stopPropagation()
    setLiked(!liked)
    if (onLike) onLike()
  }

  const handleClick = () => {
    if (onView) onView()
    // In a real app, this would open the video player
  }

  return (
    <div
      className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[9/16] bg-gradient-to-br from-purple-500/20 to-indigo-500/20 overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
        
        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: isHovered ? 1 : 0.8, 
              opacity: isHovered ? 1 : 0.7 
            }}
            className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center backdrop-blur-md"
          >
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          </motion.div>
        </div>

        {/* Duration Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 backdrop-blur-md rounded-lg flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span className="text-xs font-medium">{video.duration}s</span>
        </div>

        {/* Skill Level Badge */}
        <div className="absolute top-3 left-3 px-2 py-1 bg-purple-500/80 backdrop-blur-md rounded-lg">
          <span className="text-xs font-medium">{video.skillLevel}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg line-clamp-2 flex-1">{video.title}</h3>
        </div>
        
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{video.description}</p>

        {/* Creator Info */}
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-300">{video.creator}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {video.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-white/5 rounded-lg text-xs text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-2 hover:text-purple-400 transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : ''}`}
              />
              <span className="text-sm">{video.likes || 0}</span>
            </button>
            <div className="flex items-center gap-2 text-gray-400">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">{video.comments?.length || 0}</span>
            </div>
          </div>
          <div className="text-xs text-gray-500">
            {video.views || 0} views
          </div>
        </div>
      </div>
    </div>
  )
}

