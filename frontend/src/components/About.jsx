import { motion } from 'framer-motion'

const STEPS = [
  { icon: '🌡️', title: 'Sensor Setup', desc: 'ESP32 with MQ135, PMS5003 and DHT11 sensors collect raw pollution and weather data in real time.' },
  { icon: '📡', title: 'Live Data API', desc: 'Open-Meteo Air Quality API provides PM2.5, NO₂, O₃ and other pollutants for Dhaka automatically.' },
  { icon: '🤖', title: 'Machine Learning', desc: 'Random Forest model trained on 225,816 hourly rows from 2000–2025. Achieves R² = 1.00 on test data.' },
  { icon: '📊', title: 'Prediction', desc: 'Input pollutant values → model outputs AQI → color-coded health advice shown instantly on the dashboard.' },
]

const STATS = [
  { value: '225,816', label: 'Training rows' },
  { value: '25 yrs', label: 'Data coverage' },
  { value: '200', label: 'Decision trees' },
  { value: '100%', label: 'Test accuracy' },
]

export default function About() {
  return (
    <section style={{ paddingBottom: 120 }}>
      <p className="section-title">The project</p>
      <h2 className="section-heading">How it works</h2>

      {/* Steps */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 48 }}>
        {STEPS.map((s, i) => (
          <motion.div
            key={i}
            className="glass"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ padding: 24 }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, marginBottom: 16,
            }}>
              {s.icon}
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{s.title}</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Stats row */}
      <motion.div
        className="glass"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ padding: '32px 40px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24, marginBottom: 40 }}
      >
        {STATS.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.03em', color: '#fff' }}>{s.value}</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Dataset + tech */}
      <motion.div
        className="glass"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ padding: 28 }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'rgba(255,255,255,0.6)' }}>Dataset</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>
              Dhaka Air Quality 2000–2025 from Open-Meteo CAMS Global.
              Includes PM2.5, PM10, O₃, NO₂, SO₂, CO, Temperature,
              Humidity, Wind Speed and Pressure. Zero missing values.
              Live AQI is calculated from PM2.5 using the US EPA formula,
              sourced from Open-Meteo's CAMS atmospheric model. Values may
              differ from ground station readings by 20–40 AQI points.
            </p>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'rgba(255,255,255,0.6)' }}>Tech stack</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Python', 'scikit-learn', 'Flask', 'React', 'Vite', 'Recharts', 'Framer Motion', 'Open-Meteo API'].map(t => (
                <span key={t} style={{
                  fontSize: 11, fontWeight: 600,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 999, padding: '4px 12px',
                  color: 'rgba(255,255,255,0.6)',
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <p style={{ textAlign: 'center', marginTop: 60, fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>
        AirWatch Dhaka · Built with open data · {new Date().getFullYear()}
      </p>
    </section>
  )
}
