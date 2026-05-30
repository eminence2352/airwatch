import { motion } from 'framer-motion'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { getAQIColor, getAQICategory, getHealthAdvice } from '../data/historicalData'

export default function Hero({ aqi, loading }) {
  const color    = getAQIColor(aqi || 0)
  const category = getAQICategory(aqi || 0)
  const advice   = getHealthAdvice(aqi || 0)
  const pct      = Math.min(((aqi || 0) / 400) * 100, 100)

  return (
    <section style={{ paddingTop: 60, paddingBottom: 80 }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 48,
        flexWrap: 'wrap',
      }}>
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1, minWidth: 280 }}
        >
          <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>
            Dhaka, Bangladesh · Live
          </p>

          {/* Giant AQI number */}
          <motion.div
            key={aqi}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              fontSize: 120, fontWeight: 900,
              lineHeight: 1, letterSpacing: '-0.04em',
              color: color,
              textShadow: `0 0 80px ${color}55`,
              marginBottom: 8,
            }}
          >
            {loading ? '—' : (aqi || '—')}
          </motion.div>

          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 20 }}>Air Quality Index</p>

          {/* Category badge */}
          <div className="glass-pill" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 20px', marginBottom: 28,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}` }}/>
            <span style={{ fontSize: 14, fontWeight: 600, color }}>{category}</span>
          </div>

          {/* Health advice card */}
          <div className="glass" style={{ padding: '20px 24px', maxWidth: 480 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>Health Advice</p>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.85)' }}>{advice}</p>
          </div>
        </motion.div>

        {/* Right: circular gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, type: 'spring' }}
          style={{ width: 220, height: 220, flexShrink: 0 }}
        >
          <div className="glass" style={{
            width: 220, height: 220, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}>
            <CircularProgressbar
              value={pct}
              text={`${aqi || 0}`}
              strokeWidth={8}
              styles={buildStyles({
                pathColor: color,
                trailColor: 'rgba(255,255,255,0.08)',
                textColor: color,
                textSize: '22px',
                pathTransitionDuration: 1.2,
              })}
            />
          </div>
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>out of 400</p>
        </motion.div>
      </div>
    </section>
  )
}
