import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ChapterPage from './pages/ChapterPage'
import LevelPage from './pages/LevelPage'
import ProfilePage from './pages/ProfilePage'
import FeedbackToast from './components/FeedbackToast'

function RouteReset() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <RouteReset />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chapter/:chapterId" element={<ChapterPage />} />
          <Route path="/level/:levelId" element={<LevelPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <FeedbackToast />
      </HashRouter>
    </MotionConfig>
  )
}
