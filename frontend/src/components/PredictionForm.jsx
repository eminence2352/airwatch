import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { getAQIColor, getAQICategory, getHealthAdvice } from '../data/historicalData'

const FIELDS = [
  { key: 'pm25',        label: 'PM2.5',       unit: 'µg/m³', min: 0,    max: 300,  step: 0.1 },
  { key: 'pm10',        label: 'PM10',         unit: 'µg/m³', min: 0,    max: 500,  step: 0.1 },
  { key: 'o3',          label: 'Ozone (O₃)',   unit: 'µg/m³', min: 0,    max: 400,  step: 0.1 },
  { key: 'no2',         label: 'NO₂',          unit: 'µg/m³', min: 0,    max: 200,  step: 0.1 },
  { key: 'so2',         label: 'SO₂',          unit: 'µg/m³', min: 0,    max: 100,  step: 0.1 },
  { key: 'co',          label: 'CO',           unit: 'mg/m³', min: 0,    max: 10,   step: 0.01 },
  { key: 'temperature', label: 'Temperature',  unit: '°C',    min: -10,  max: 50,   step: 0.1 },
  { key: 'humidity',    label: 'Humidity',     unit: '%',     min: 0,    max: 100,  step: 1 },
  { key: 'wind_speed',  label: 'Wind Speed',   unit: 'm/s',   min: 0,    max: 30,   step: 0.1 },
  { key: 'pressure',    label: 'Pressure',     unit: 'hPa',   min: 950,  max: 1060, step: 0.1 },
]

export default function PredictionForm({ liveData }) {
  const [values,  setValues]  = useState({})
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  // Pre-fill from live data whenever it arrives
  useEffect(() => {
    if (liveData) setValues(liveData)
  }, [liveData])

  const handleChange = (key, val) =>
    setValues(prev => ({ ...prev, [key]: parseFloat(val) }))

  const handlePredict = async () => {
    setLoading(true); setError(null); setResult(null)
    try {
      const { data } = await axios.post('/api/predict', values)
      setResult(data)
    } catch (e) {
      setError('Prediction failed. Make sure Flask is running.')
    } finally {
      setLoading(false)
    }
  }

  const color = result ? getAQIColor(result.aqi) : null

  return (
    <section>
      <p className="section-title">Try it yourself</p>
      <h2 className="section-heading">Manual prediction</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>

        {/* Sliders */}
        <motion.div
          className="glass"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ padding: 28 }}
        >
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 24, lineHeight: 1.5 }}>
            Values are pre-filled from the live Dhaka API. Adjust any slider and hit Predict.
          </p>

          {FIELDS.map(f => (
            <div key={f.key} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{f.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>
                  {typeof values[f.key] === 'number' ? values[f.key].toFixed(f.step < 1 ? 1 : 0) : '—'} {f.unit}
                </span>
              </div>
              <input
                type="range"
                min={f.min} max={f.max} step={f.step}
                value={values[f.key] ?? (f.min + f.max) / 2}
                onChange={e => handleChange(f.key, e.target.value)}
                style={{ width: '100%', accentColor: '#7c3aed' }}
              />
            </div>
          ))}

          {/* Predict button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handlePredict}
            disabled={loading}
            style={{
              width: '100%', padding: '14px 0',
              background: 'rgba(124,58,237,0.25)',
              border: '1px solid rgba(124,58,237,0.5)',
              borderRadius: 999, color: '#fff',
              fontSize: 14, fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              marginTop: 8,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Predicting…' : '✦ Predict AQI'}
          </motion.button>

          {error && <p style={{ color: '#E53935', fontSize: 12, marginTop: 12, textAlign: 'center' }}>{error}</p>}
        </motion.div>

        {/* Result */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass"
                style={{ padding: 36, textAlign: 'center' }}
              >
                <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>Predicted AQI</p>

                <div style={{
                  fontSize: 96, fontWeight: 900,
                  color: color,
                  textShadow: `0 0 60px ${color}66`,
                  lineHeight: 1, marginBottom: 16,
                }}>
                  {result.aqi}
                </div>

                <div className="glass-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 20px', marginBottom: 24 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }}/>
                  <span style={{ fontSize: 14, fontWeight: 600, color }}>{result.category}</span>
                </div>

                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{result.advice}</p>

                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 20 }}>
                  Powered by Random Forest · 225,816 training rows
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="glass"
                style={{ padding: 36, textAlign: 'center', minHeight: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}
              >
                <div style={{ fontSize: 48, opacity: 0.3 }}>🌫️</div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>
                  Adjust the sliders and hit Predict to see the ML model in action
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
