import { motion } from 'framer-motion'
import { BookOpen, Video, TrendingUp, Users, Sparkles } from 'lucide-react'

export default function Landing({ onLogin }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-indigo-900">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-8 h-8 text-purple-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            LearnBite
          </span>
        </div>
        <div className="text-sm text-gray-400">Learn in 60 seconds</div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              Learn Like You
            </span>
            <br />
            <span className="text-white">Scroll Instagram</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Bite-sized educational content that's as addictive as social media,
            but actually helps you level up your skills.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['60-Second Lessons', 'AI-Powered Feed', 'Creator-Driven', 'Skill Tracking'].map((feature) => (
              <div
                key={feature}
                className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
              >
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* Login Options */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onLogin('learner')}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full font-semibold text-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all"
            >
              Start Learning
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onLogin('creator')}
              className="px-8 py-4 bg-white/10 backdrop-blur-md rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all"
            >
              Become a Creator
            </motion.button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20"
        >
          <FeatureCard
            icon={<Video className="w-8 h-8" />}
            title="Short & Sweet"
            description="30-90 second videos that respect your time and keep you engaged"
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="AI-Powered"
            description="Personalized feed that learns what you need and when you need it"
          />
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Creator Community"
            description="Learn from industry experts, mentors, and passionate educators"
          />
        </motion.div>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/20 transition-all"
    >
      <div className="text-purple-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  )
}

