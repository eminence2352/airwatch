import { useState, useCallback } from 'react'
import axios from 'axios'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import PollutantCards from './components/PollutantCards'
import ChartsSection  from './components/ChartsSection'
import DhakaMap       from './components/DhakaMap'
import PredictionForm from './components/PredictionForm'
import About          from './components/About'
import { hourlyAQI }  from './data/historicalData'
import { useEffect }  from 'react'
import { getAQICategory, getAQIColor, getHealthAdvice } from './data/historicalData'

export default function App() {
  const [liveData,     setLiveData]     = useState(null)
  const [prediction,   setPrediction]   = useState(null)
  const [loading,      setLoading]      = useState(false)
  const [lastUpdated,  setLastUpdated]  = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      // 1. Fetch live pollutant + weather data
      const { data: live } = await axios.get('/api/live-data')
      setLiveData(live)

      // 2. Immediately predict AQI from that live data
      const liveAqi = live.us_aqi
      setPrediction({
        aqi:      liveAqi,
        category: getAQICategory(liveAqi),
        color:    getAQIColor(liveAqi),
        advice:   getHealthAdvice(liveAqi),
      })

      // 3. Timestamp
      const now = new Date()
      setLastUpdated(`${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`)
    } catch (e) {
      console.error('Fetch failed:', e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch on mount
  useEffect(() => { fetchAll() }, [fetchAll])

  return (
    <>
      {/* Animated blobs — needed so glass blur has something to blur */}
      <div className="bg-blobs">
        <div className="blob blob-1"/>
        <div className="blob blob-2"/>
        <div className="blob blob-3"/>
        <div className="blob blob-4"/>
      </div>

      {/* Sticky navbar */}
      <div style={{ padding: '16px 24px 0' }}>
        <Navbar
          lastUpdated={lastUpdated}
          onRefresh={fetchAll}
          loading={loading}
        />
      </div>

      {/* All sections */}
      <div className="page">
        <Hero
          aqi={prediction?.aqi}
          loading={loading}
        />

        <PollutantCards liveData={liveData} />

        <ChartsSection hourlyData={hourlyAQI} />

        {/* Hourly map row */}
        <section>
          <p className="section-title">Location</p>
          <h2 className="section-heading">Monitoring station</h2>
          <DhakaMap aqi={prediction?.aqi} />
        </section>

        <PredictionForm liveData={liveData} />

        <About />
      </div>
    </>
  )
}
