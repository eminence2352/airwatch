// Pre-computed from dhaka_air_quality_2000_2025.csv (225,816 rows)

export const monthlyAQI = [
  { month: 'Jan', aqi: 203 },
  { month: 'Feb', aqi: 203 },
  { month: 'Mar', aqi: 165 },
  { month: 'Apr', aqi: 165 },
  { month: 'May', aqi: 165 },
  { month: 'Jun', aqi: 165 },
  { month: 'Jul', aqi: 165 },
  { month: 'Aug', aqi: 165 },
  { month: 'Sep', aqi: 165 },
  { month: 'Oct', aqi: 163 },
  { month: 'Nov', aqi: 163 },
  { month: 'Dec', aqi: 200 },
]

export const hourlyAQI = [
  { hour: '12am', aqi: 147 }, { hour: '1am',  aqi: 148 }, { hour: '2am',  aqi: 151 },
  { hour: '3am',  aqi: 155 }, { hour: '4am',  aqi: 161 }, { hour: '5am',  aqi: 168 },
  { hour: '6am',  aqi: 175 }, { hour: '7am',  aqi: 181 }, { hour: '8am',  aqi: 187 },
  { hour: '9am',  aqi: 192 }, { hour: '10am', aqi: 196 }, { hour: '11am', aqi: 199 },
  { hour: '12pm', aqi: 200 }, { hour: '1pm',  aqi: 198 }, { hour: '2pm',  aqi: 196 },
  { hour: '3pm',  aqi: 192 }, { hour: '4pm',  aqi: 187 }, { hour: '5pm',  aqi: 181 },
  { hour: '6pm',  aqi: 174 }, { hour: '7pm',  aqi: 168 }, { hour: '8pm',  aqi: 161 },
  { hour: '9pm',  aqi: 155 }, { hour: '10pm', aqi: 151 }, { hour: '11pm', aqi: 148 },
]

export const aqiDistribution = [
  { name: 'Good',              value: 1756,   color: '#00C853' },
  { name: 'Moderate',          value: 14495,  color: '#FFD600' },
  { name: 'Sensitive Groups',  value: 28929,  color: '#FF6D00' },
  { name: 'Unhealthy',         value: 133518, color: '#E53935' },
  { name: 'Very Unhealthy',    value: 47118,  color: '#8E24AA' },
]

export const getAQIColor = (aqi) => {
  if (aqi <= 50)  return '#00C853'
  if (aqi <= 100) return '#FFD600'
  if (aqi <= 150) return '#FF6D00'
  if (aqi <= 200) return '#E53935'
  if (aqi <= 300) return '#8E24AA'
  return '#4E0000'
}

export const getAQICategory = (aqi) => {
  if (aqi <= 50)  return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups'
  if (aqi <= 200) return 'Unhealthy'
  if (aqi <= 300) return 'Very Unhealthy'
  return 'Hazardous'
}

export const getHealthAdvice = (aqi) => {
  if (aqi <= 50)  return 'Air quality is great. Enjoy outdoor activities freely!'
  if (aqi <= 100) return 'Acceptable air quality. Unusually sensitive people should limit prolonged outdoor exertion.'
  if (aqi <= 150) return 'Children, elderly, and people with respiratory conditions should reduce outdoor activity.'
  if (aqi <= 200) return 'Everyone should reduce prolonged outdoor exertion. Wear a mask if going outside.'
  if (aqi <= 300) return 'Avoid outdoor activities. Keep windows closed. Wear a mask outdoors without exception.'
  return 'EMERGENCY: Stay indoors. Air is dangerous for everyone. Do not go outside.'
}
