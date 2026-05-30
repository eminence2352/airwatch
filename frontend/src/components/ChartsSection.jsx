import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { monthlyAQI, aqiDistribution } from '../data/historicalData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'rgba(10,10,20,0.9)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: 12, padding: '10px 16px',
    }}>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginBottom: 4 }}>{label}</p>
      <p style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>{Math.round(payload[0].value)} AQI</p>
    </div>
  )
}

const RADIAN = Math.PI / 180
const PieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  if (percent < 0.04) return null
  const r  = innerRadius + (outerRadius - innerRadius) * 0.5
  const x  = cx + r * Math.cos(-midAngle * RADIAN)
  const y  = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function ChartsSection({ hourlyData }) {
  return (
    <section>
      <p className="section-title">Historical insights</p>
      <h2 className="section-heading">25 years of Dhaka data</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>

        {/* 1 — Monthly pattern bar chart */}
        <motion.div
          className="glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ padding: 24 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>Monthly pattern</p>
          <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Avg AQI by month</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyAQI} barSize={18}>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false}/>
              <YAxis domain={[140, 220]} hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }}/>
              <Bar dataKey="aqi" radius={[6,6,0,0]}>
                {monthlyAQI.map((entry, i) => (
                  <Cell key={i} fill={entry.aqi > 190 ? '#E53935' : entry.aqi > 170 ? '#FF6D00' : '#FFD600'}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* 2 — Hourly trend area chart */}
        <motion.div
          className="glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ padding: 24 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>Hourly pattern</p>
          <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>AQI through the day</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#E53935" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#E53935" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="hour" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 9 }} axisLine={false} tickLine={false}
                interval={5} />
              <YAxis domain={[130, 210]} hide />
              <Tooltip content={<CustomTooltip />}/>
              <Area type="monotone" dataKey="aqi" stroke="#E53935" strokeWidth={2} fill="url(#hourGrad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* 3 — AQI distribution pie */}
        <motion.div
          className="glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ padding: 24 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>Distribution</p>
          <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>AQI categories (25yr)</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={aqiDistribution} cx="50%" cy="50%" outerRadius={70}
                dataKey="value" labelLine={false} label={<PieLabel />}>
                {aqiDistribution.map((entry, i) => <Cell key={i} fill={entry.color}/>)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${((v/225816)*100).toFixed(1)}%`, n]} contentStyle={{
                background: 'rgba(10,10,20,0.9)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12,
              }}/>
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', marginTop: 8 }}>
            {aqiDistribution.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }}/>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
