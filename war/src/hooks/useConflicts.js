// ============================================
//   WAR PULSE — useConflicts Hook
// ============================================
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { MOCK_CONFLICTS, MOCK_LATEST_EVENTS, MOCK_STATS } from '../utils/conflictHelpers'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

// Fetch all conflicts
const fetchConflicts = async () => {
  try {
    const { data } = await axios.get(`${API_BASE}/api/conflicts`)
    return data
  } catch {
    // Fallback to mock data if backend not ready
    return MOCK_CONFLICTS
  }
}

// Fetch latest events
const fetchLatestEvents = async () => {
  try {
    const { data } = await axios.get(`${API_BASE}/api/events/latest`)
    return data
  } catch {
    return MOCK_LATEST_EVENTS
  }
}

// Fetch stats
const fetchStats = async () => {
  try {
    const { data } = await axios.get(`${API_BASE}/api/conflicts/stats`)
    return data
  } catch {
    return MOCK_STATS
  }
}

// Hook: all conflicts
export const useConflicts = () => {
  return useQuery({
    queryKey: ['conflicts'],
    queryFn: fetchConflicts,
    staleTime: 1000 * 60 * 30,
    placeholderData: MOCK_CONFLICTS,
  })
}

// Hook: latest events
export const useLatestEvents = () => {
  return useQuery({
    queryKey: ['latest-events'],
    queryFn: fetchLatestEvents,
    staleTime: 1000 * 60 * 10,
    placeholderData: MOCK_LATEST_EVENTS,
  })
}

// Hook: stats
export const useStats = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
    staleTime: 1000 * 60 * 30,
    placeholderData: MOCK_STATS,
  })
}