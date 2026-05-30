import { motion } from 'framer-motion'

export default function Navbar({ lastUpdated, onRefresh, loading }) {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'sticky', top: 16, zIndex: 100,
        maxWidth: 1200, margin: '0 auto',
        padding: '0 24px',
      }}
    >
      <div className="glass-pill" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>🌫️</div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>
            AirWatch <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>Dhaka</span>
          </span>
        </div>

        {/* Live status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
            <div style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#00C853',
              boxShadow: '0 0 6px #00C853',
              animation: 'pulse 2s ease-in-out infinite',
            }}/>
            {lastUpdated
              ? `Updated ${lastUpdated}`
              : 'Fetching live data...'}
          </div>

          {/* Refresh pill button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onRefresh}
            disabled={loading}
            style={{
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 999, color: '#fff',
              padding: '6px 16px', fontSize: 12,
              fontWeight: 500, cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              opacity: loading ? 0.5 : 1,
            }}
          >
            {loading ? 'Refreshing…' : '↻ Refresh'}
          </motion.button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </motion.nav>
  )
}
