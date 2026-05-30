import { motion } from 'framer-motion'

const POLLUTANTS = [
  { key: 'pm25',        label: 'PM2.5',  unit: 'µg/m³', icon: '🌫️', safe: 12  },
  { key: 'pm10',        label: 'PM10',   unit: 'µg/m³', icon: '💨', safe: 54  },
  { key: 'o3',          label: 'Ozone',  unit: 'µg/m³', icon: '☁️', safe: 100 },
  { key: 'no2',         label: 'NO₂',    unit: 'µg/m³', icon: '🏭', safe: 40  },
  { key: 'so2',         label: 'SO₂',    unit: 'µg/m³', icon: '⚗️', safe: 20  },
  { key: 'co',          label: 'CO',     unit: 'mg/m³', icon: '🔥', safe: 4   },
]

export default function PollutantCards({ liveData }) {
  return (
    <section>
      <p className="section-title">Live readings</p>
      <h2 className="section-heading">Current pollutants</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 16,
      }}>
        {POLLUTANTS.map((p, i) => {
          const val    = liveData?.[p.key] ?? '—'
          const isHigh = typeof val === 'number' && val > p.safe
          const color  = isHigh ? '#E53935' : '#00C853'

          return (
            <motion.div
              key={p.key}
              className="glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.25)' }}
              style={{ padding: '24px 20px', textAlign: 'center', cursor: 'default' }}
            >
              {/* Circle icon — Apple control center style */}
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, margin: '0 auto 16px',
              }}>
                {p.icon}
              </div>

              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>{p.label}</p>

              <p style={{ fontSize: 28, fontWeight: 800, color, lineHeight: 1, marginBottom: 4 }}>
                {typeof val === 'number' ? val.toFixed(1) : val}
              </p>

              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 12 }}>{p.unit}</p>

              {/* Safe/unsafe pill */}
              <div style={{
                display: 'inline-block',
                background: isHigh ? 'rgba(229,57,53,0.15)' : 'rgba(0,200,83,0.15)',
                border: `1px solid ${isHigh ? 'rgba(229,57,53,0.3)' : 'rgba(0,200,83,0.3)'}`,
                borderRadius: 999, padding: '3px 10px',
                fontSize: 10, fontWeight: 600, color,
              }}>
                {isHigh ? 'Above safe' : 'Safe level'}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
