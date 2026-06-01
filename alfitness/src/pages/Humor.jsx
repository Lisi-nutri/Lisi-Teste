import { useNavigate } from 'react-router-dom'
import MoodCheckin from './MoodCheckin'
import { useApp } from '../context/AppContext'

export default function Humor() {
  const navigate = useNavigate()
  const { markMoodDone } = useApp()

  function handleClose() {
    markMoodDone()
    navigate(-1)
  }

  return <MoodCheckin onClose={handleClose} />
}
