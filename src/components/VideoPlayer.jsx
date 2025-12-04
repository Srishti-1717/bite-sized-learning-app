import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, X, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function VideoPlayer({ video, onClose, onComplete, isCompleted, autoPlay = false }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)
  const controlsTimeoutRef = useRef(null)

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const updateTime = () => setCurrentTime(videoElement.currentTime)
    const updateDuration = () => setDuration(videoElement.duration)
    const handleEnded = () => {
      setHasEnded(true)
      setIsPlaying(false)
      if (onComplete && !isCompleted) {
        // Auto-complete after a short delay
        setTimeout(() => {
          onComplete()
        }, 500)
      }
    }

    videoElement.addEventListener('timeupdate', updateTime)
    videoElement.addEventListener('loadedmetadata', updateDuration)
    videoElement.addEventListener('ended', handleEnded)

    if (autoPlay) {
      videoElement.play().catch(console.error)
    }

    return () => {
      videoElement.removeEventListener('timeupdate', updateTime)
      videoElement.removeEventListener('loadedmetadata', updateDuration)
      videoElement.removeEventListener('ended', handleEnded)
    }
  }, [autoPlay, onComplete, isCompleted])

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return

    if (isPlaying) {
      videoElement.play().catch(console.error)
    } else {
      videoElement.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    const videoElement = videoRef.current
    if (!videoElement) return
    videoElement.muted = isMuted
  }, [isMuted])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    resetControlsTimeout()
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    resetControlsTimeout()
  }

  const handleSeek = (e) => {
    const videoElement = videoRef.current
    if (!videoElement) return
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    videoElement.currentTime = percent * duration
    resetControlsTimeout()
  }

  const toggleFullscreen = () => {
    const videoElement = videoRef.current
    if (!videoElement) return

    if (!document.fullscreenElement) {
      videoElement.requestFullscreen().then(() => {
        setIsFullscreen(true)
      }).catch(console.error)
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false)
      }).catch(console.error)
    }
    resetControlsTimeout()
  }

  const resetControlsTimeout = () => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false)
      }
    }, 3000)
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0

  if (!video || !video.videoUrl) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl relative"
        onMouseMove={resetControlsTimeout}
        onMouseLeave={() => {
          if (isPlaying) {
            setShowControls(false)
          }
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/70 rounded-full flex items-center justify-center hover:bg-black/90 transition-all"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Video Container */}
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            src={video.videoUrl}
            className="w-full h-full"
            playsInline
            onClick={togglePlay}
          />

          {/* Completion Overlay */}
          {hasEnded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/80 flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Video Completed!</h3>
                <p className="text-gray-400 mb-4">Great job watching "{video.title}"</p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-purple-500 rounded-xl font-semibold hover:opacity-90 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}

          {/* Controls Overlay */}
          {showControls && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
            >
              {/* Play/Pause Button (Center) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                <button
                  onClick={togglePlay}
                  className="w-20 h-20 bg-black/70 rounded-full flex items-center justify-center hover:bg-black/90 transition-all backdrop-blur-md"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-white" />
                  ) : (
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                  )}
                </button>
              </div>

              {/* Bottom Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3 pointer-events-auto">
                {/* Progress Bar */}
                <div
                  className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer group"
                  onClick={handleSeek}
                >
                  <div
                    className="h-full bg-purple-500 rounded-full transition-all relative group-hover:h-2"
                    style={{ width: `${progressPercent}%` }}
                  >
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={togglePlay}
                      className="p-2 hover:bg-white/10 rounded-lg transition-all"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6 text-white" />
                      ) : (
                        <Play className="w-6 h-6 text-white" fill="white" />
                      )}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="p-2 hover:bg-white/10 rounded-lg transition-all"
                    >
                      {isMuted ? (
                        <VolumeX className="w-6 h-6 text-white" />
                      ) : (
                        <Volume2 className="w-6 h-6 text-white" />
                      )}
                    </button>

                    <div className="text-sm text-white font-medium">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCompleted && (
                      <div className="flex items-center gap-2 text-green-400 text-sm">
                        <CheckCircle className="w-5 h-5" />
                        <span>Completed</span>
                      </div>
                    )}
                    <button
                      onClick={toggleFullscreen}
                      className="p-2 hover:bg-white/10 rounded-lg transition-all"
                    >
                      <Maximize className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Video Info */}
        <div className="mt-4 p-4 bg-white/5 rounded-xl">
          <h3 className="font-semibold text-lg mb-2">{video.title}</h3>
          <p className="text-gray-400 text-sm">{video.description}</p>
        </div>
      </motion.div>
    </div>
  )
}

