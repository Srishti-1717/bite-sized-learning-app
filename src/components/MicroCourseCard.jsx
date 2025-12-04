import { Link } from 'react-router-dom'
import { BookOpen, Play, Clock, TrendingUp } from 'lucide-react'

export default function MicroCourseCard({ course }) {
  return (
    <Link to={`/course/${course.id}`}>
      <div className="group relative bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl overflow-hidden border border-purple-500/30 hover:border-purple-500/50 transition-all cursor-pointer">
        {/* Thumbnail */}
        <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 overflow-hidden relative">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
          
          {/* Course Badge */}
          <div className="absolute top-3 left-3 px-3 py-1 bg-purple-500/80 backdrop-blur-md rounded-lg flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="text-xs font-medium">Micro-Course</span>
          </div>

          {/* Video Count */}
          <div className="absolute top-3 right-3 px-3 py-1 bg-black/70 backdrop-blur-md rounded-lg flex items-center gap-2">
            <Play className="w-4 h-4" />
            <span className="text-xs font-medium">{course.videos.length} videos</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-xl mb-2 line-clamp-1">{course.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>

          {/* Info */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{course.skillLevel}</span>
              </div>
              <span>By {course.creator}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {course.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}

