import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Play, 
  CheckCircle, 
  Circle, 
  ArrowLeft,
  BookOpen,
  TrendingUp,
  FileText
} from 'lucide-react'
import { getMicroCourseById, updateUserProgress, getUserProgress } from '../utils/storage'
import { getVideos, getVideoById } from '../utils/storage'
import Navbar from '../components/Navbar'
import VideoPlayer from '../components/VideoPlayer'

export default function MicroCourseView({ user, onLogout }) {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [courseVideos, setCourseVideos] = useState([])
  const [progress, setProgress] = useState({})
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [showQuiz, setShowQuiz] = useState(false)

  useEffect(() => {
    loadCourse()
  }, [id])

  const loadCourse = () => {
    const courseData = getMicroCourseById(id)
    if (courseData) {
      setCourse(courseData)
      const videos = courseData.videos.map(videoId => getVideoById(videoId)).filter(Boolean)
      setCourseVideos(videos)
      
      // Load user progress
      const userProgress = getUserProgress(user.id)
      setProgress(userProgress[courseData.id] || {})
    }
  }

  const handleVideoComplete = (videoId) => {
    const updatedProgress = updateUserProgress(user.id, course.id, videoId, true)
    setProgress(updatedProgress[course.id] || {})
  }

  const completedCount = Object.values(progress).filter(p => p.completed).length
  const progressPercent = courseVideos.length > 0 
    ? (completedCount / courseVideos.length) * 100 
    : 0

  if (!course) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400">Course not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar user={user} onLogout={onLogout} role="learner" />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/feed"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Feed</span>
        </Link>

        {/* Course Header */}
        <div className="mb-8">
          <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl overflow-hidden mb-6">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
              <p className="text-gray-400 text-lg">{course.description}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">{Math.round(progressPercent)}%</div>
              <div className="text-sm text-gray-400">Complete</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
            />
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>{courseVideos.length} videos</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>{course.skillLevel}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>By {course.creator}</span>
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Course Videos</h2>
            <div className="space-y-3">
              {courseVideos.map((video, index) => {
                const isCompleted = progress[video.id]?.completed || false
                return (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      isCompleted
                        ? 'bg-purple-500/10 border-purple-500/50'
                        : 'bg-white/5 border-white/10 hover:border-purple-500/50'
                    }`}
                    onClick={() => setSelectedVideo(video)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-24 h-32 object-cover rounded-lg"
                        />
                        {isCompleted && (
                          <div className="absolute inset-0 bg-purple-500/50 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-8 h-8 text-white" />
                          </div>
                        )}
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs">
                          {video.duration}s
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold">{video.title}</h3>
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{video.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{video.views} views</span>
                          <span>{video.likes} likes</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Summary */}
            <div className="p-6 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl border border-purple-500/30">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-purple-400" />
                <h3 className="text-lg font-semibold">AI Learning Summary</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">
                This course covers {course.tags.join(', ')}. You've completed{' '}
                {completedCount} out of {courseVideos.length} videos. Keep going! 
                You're learning at a great pace.
              </p>
              <button
                onClick={() => setShowQuiz(true)}
                className="w-full px-4 py-2 bg-purple-500 rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                Take Practice Quiz
              </button>
            </div>

            {/* Course Info */}
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Course Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-400">Level:</span>
                  <span className="ml-2 font-medium">{course.skillLevel}</span>
                </div>
                <div>
                  <span className="text-gray-400">Videos:</span>
                  <span className="ml-2 font-medium">{courseVideos.length}</span>
                </div>
                <div>
                  <span className="text-gray-400">Tags:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-white/5 rounded-lg text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onComplete={() => handleVideoComplete(selectedVideo.id)}
          isCompleted={progress[selectedVideo.id]?.completed || false}
          autoPlay={true}
        />
      )}

      {/* Quiz Modal */}
      {showQuiz && (
        <QuizModal
          course={course}
          onClose={() => setShowQuiz(false)}
        />
      )}
    </div>
  )
}


function QuizModal({ course, onClose }) {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Mock quiz questions
  const questions = [
    {
      id: 1,
      question: `What is the main topic covered in "${course.title}"?`,
      options: [
        course.tags[0] || 'Option A',
        course.tags[1] || 'Option B',
        'Option C',
        'Option D'
      ],
      correct: 0
    },
    {
      id: 2,
      question: `What skill level is this course?`,
      options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
      correct: ['Beginner', 'Intermediate', 'Advanced'].indexOf(course.skillLevel)
    }
  ]

  const handleSubmit = () => {
    setSubmitted(true)
  }

  const correctAnswers = questions.filter(q => answers[q.id] === q.correct).length
  const score = Math.round((correctAnswers / questions.length) * 100)

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-white/10 p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Practice Quiz</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        {!submitted ? (
          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="bg-white/5 rounded-xl p-4">
                <h3 className="font-semibold mb-4">{q.question}</h3>
                <div className="space-y-2">
                  {q.options.map((option, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                    >
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={index}
                        checked={answers[q.id] === index}
                        onChange={() => setAnswers({ ...answers, [q.id]: index })}
                        className="w-4 h-4 text-purple-500"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            
            <button
              onClick={handleSubmit}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl font-semibold hover:opacity-90 transition-all"
            >
              Submit Quiz
            </button>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              {score}%
            </div>
            <p className="text-xl mb-2">
              You got {correctAnswers} out of {questions.length} correct!
            </p>
            <p className="text-gray-400 mb-6">
              {score >= 70 
                ? 'Great job! Keep up the excellent work.' 
                : "Don't worry, review the course and try again!"}
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl font-semibold hover:opacity-90 transition-all"
            >
              Close
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
