import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default marker icon broken by Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const DHAKA = [23.8103, 90.4125]

export default function DhakaMap({ aqi }) {
  return (
    <motion.div
      className="glass"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      style={{ overflow: 'hidden', borderRadius: 24 }}
    >
      <div style={{ padding: '24px 24px 16px' }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>Monitoring location</p>
        <p style={{ fontSize: 16, fontWeight: 700 }}>Dhaka, Bangladesh</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>23.8103°N, 90.4125°E</p>
      </div>

      <div style={{ height: 320, width: '100%' }}>
        <MapContainer
          center={DHAKA}
          zoom={12}
          style={{ height: '100%', width: '100%', background: '#1a1a2e' }}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <Marker position={DHAKA}>
            <Popup>
              <div style={{ textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
                <strong>Dhaka Air Quality</strong><br/>
                Current AQI: <strong>{aqi || '—'}</strong>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Attribution */}
      <div style={{ padding: '8px 24px', fontSize: 10, color: 'rgba(255,255,255,0.2)', textAlign: 'right' }}>
        © OpenStreetMap · CartoDB
      </div>
    </motion.div>
  )
}
