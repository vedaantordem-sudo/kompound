import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import ExploreScreen from './screens/ExploreScreen'
import LearnScreen from './screens/LearnScreen'
import PracticeScreen from './screens/PracticeScreen'
import GuideScreen from './screens/GuideScreen'
import AskScreen from './screens/AskScreen'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '100vh', background: 'var(--surface)', position: 'relative', paddingBottom: 80 }}>
        <Routes>
          <Route path="/" element={<ExploreScreen />} />
          <Route path="/learn" element={<LearnScreen />} />
          <Route path="/practice" element={<PracticeScreen />} />
          <Route path="/guide" element={<GuideScreen />} />
          <Route path="/ask" element={<AskScreen />} />
        </Routes>

        {/* Bottom Nav */}
        <nav style={{
          position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: 480, background: '#fff',
          borderTop: '1px solid var(--border)', display: 'flex',
          justifyContent: 'space-around', padding: '10px 0 20px', zIndex: 100
        }}>
          {[
            { to: '/', icon: '📊', label: 'Explore' },
            { to: '/learn', icon: '📚', label: 'Learn' },
            { to: '/practice', icon: '💼', label: 'Practice' },
            { to: '/guide', icon: '🗺', label: 'Invest' },
            { to: '/ask', icon: '🤖', label: 'Ask AI' },
          ].map(({ to, icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 3, fontSize: 10, fontWeight: 500,
              color: isActive ? 'var(--purple)' : 'var(--subtle)',
              textDecoration: 'none'
            })}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </BrowserRouter>
  )
}