import { useState } from 'react'
import { GSAPBasics } from './components/GSAPBasics/GSAPBasics'
import { EasingDemo } from './components/EasingDemo/EasingDemo'
import { StaggersDemo } from './components/StaggersDemo/StaggersDemo'
import { TimelinesDemo } from './components/TimelinesDemo/TimelinesDemo'

import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'basics' | 'easing' | 'staggers' | 'timelines'>('basics')

  return (
    <div>
      <nav style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 16,
        padding: '20px',
        background: '#f9fafb',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <button
          onClick={() => setCurrentPage('basics')}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 8,
            border: 'none',
            background: currentPage === 'basics' ? '#3b82f6' : '#e5e7eb',
            color: currentPage === 'basics' ? 'white' : '#374151',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          GSAP Basics
        </button>
        <button
          onClick={() => setCurrentPage('easing')}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 8,
            border: 'none',
            background: currentPage === 'easing' ? '#3b82f6' : '#e5e7eb',
            color: currentPage === 'easing' ? 'white' : '#374151',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Easing
        </button>
        <button
          onClick={() => setCurrentPage('staggers')}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 8,
            border: 'none',
            background: currentPage === 'staggers' ? '#3b82f6' : '#e5e7eb',
            color: currentPage === 'staggers' ? 'white' : '#374151',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Staggers
        </button>
        <button
          onClick={() => setCurrentPage('timelines')}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 8,
            border: 'none',
            background: currentPage === 'timelines' ? '#3b82f6' : '#e5e7eb',
            color: currentPage === 'timelines' ? 'white' : '#374151',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Timelines
        </button>
      </nav>
      {currentPage === 'basics' ? (
        <GSAPBasics />
      ) : currentPage === 'easing' ? (
        <EasingDemo />
      ) : currentPage === 'staggers' ? (
        <StaggersDemo />
      ) : (
        <TimelinesDemo />
      )}
    </div>
  )
}

export default App
