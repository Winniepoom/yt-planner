import { useState, useEffect } from 'react'

const SEED = [
  { id: 1, title: '5 productivity tools I use daily', stage: 'idea', date: '', notes: '', category: 'Tutorial' },
  { id: 2, title: 'My morning routine (realistic)', stage: 'idea', date: '', notes: '', category: 'Vlog' },
  { id: 3, title: 'How I batch-record 8 videos in a weekend', stage: 'idea', date: '2026-05-20', notes: 'Great hook idea: "I filmed a month of content in 48 hours"', category: 'Behind the scenes' },
  { id: 4, title: 'Budget desk setup under $200', stage: 'scripting', date: '2026-05-10', notes: 'Include affiliate links in description', category: 'Tutorial' },
  { id: 5, title: 'Full YouTube analytics breakdown', stage: 'scripting', date: '2026-05-03', notes: 'Use Q1 data, show graphs on screen', category: 'Tutorial' },
  { id: 6, title: 'Week in my life vlog', stage: 'filming', date: '2026-05-17', notes: '', category: 'Vlog' },
  { id: 7, title: 'Camera settings for beginners', stage: 'editing', date: '2026-05-10', notes: 'Add B-roll of settings menus', category: 'Tutorial' },
  { id: 8, title: 'Channel Q&A — 10k special', stage: 'scheduled', date: '2026-05-07', notes: 'Pin top comment, notify email list', category: 'Q&A' },
  { id: 9, title: 'How to script YouTube videos fast', stage: 'scheduled', date: '2026-05-14', notes: '', category: 'Tutorial' },
]

let _nextId = 10

export function useVideos() {
  const [videos, setVideos] = useState(() => {
    try {
      const stored = localStorage.getItem('yt-planner-videos')
      if (stored) return JSON.parse(stored)
    } catch {}
    return SEED
  })

  useEffect(() => {
    localStorage.setItem('yt-planner-videos', JSON.stringify(videos))
    const maxId = videos.reduce((m, v) => Math.max(m, v.id), 0)
    _nextId = maxId + 1
  }, [videos])

  const addVideo = (data) => {
    setVideos(prev => [...prev, { ...data, id: _nextId++ }])
  }

  const updateVideo = (id, data) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, ...data } : v))
  }

  const deleteVideo = (id) => {
    setVideos(prev => prev.filter(v => v.id !== id))
  }

  const moveVideo = (id, stage) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, stage } : v))
  }

  return { videos, addVideo, updateVideo, deleteVideo, moveVideo }
}
