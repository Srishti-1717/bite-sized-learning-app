import { Link } from 'react-router-dom'
import { BookOpen, User, LogOut, Upload, List } from 'lucide-react'

export default function Navbar({ user, onLogout, role }) {
  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to={role === 'creator' ? '/creator' : '/feed'} className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              LearnBite
            </span>
          </Link>

          <div className="flex items-center gap-6">
            {role === 'learner' && (
              <>
                <Link
                  to="/feed"
                  className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Feed</span>
                </Link>
                <Link
                  to="/playlists"
                  className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                >
                  <List className="w-5 h-5" />
                  <span>Playlists</span>
                </Link>
              </>
            )}

            {role === 'creator' && (
              <Link
                to="/creator"
                className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
              >
                <Upload className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
            )}

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="w-5 h-5" />
                <span className="text-sm">{user?.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="p-2 text-gray-300 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

