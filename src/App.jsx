import { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Home from './pages/Home'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return <Home />
}

export default App