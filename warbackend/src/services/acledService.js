const axios = require('axios')
const cache = require('../cache')

const ACLED_BASE = 'https://acleddata.com/api/acled/read'
const TOKEN_URL  = 'https://acleddata.com/oauth/token'
const EMAIL      = process.env.ACLED_EMAIL
const PASSWORD   = process.env.ACLED_PASSWORD

// ── OAuth Token ──
let accessToken = null
let tokenExpiry = null

const getAccessToken = async () => {
  if (accessToken && tokenExpiry && Date.now() < tokenExpiry - 300000) {
    return accessToken
  }

  console.log('🔑 Requesting ACLED OAuth token...')
  console.log(`   Email: ${EMAIL}`)

  const params = new URLSearchParams()
  params.append('username',   EMAIL)
  params.append('password',   PASSWORD)
  params.append('grant_type', 'password')
  params.append('client_id',  'acled')

  const response = await axios.post(TOKEN_URL, params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    timeout: 10000,
  })

  console.log('🔑 Token response status:', response.status)
  console.log('🔑 Token data keys:', Object.keys(response.data))

  accessToken = response.data.access_token
  tokenExpiry = Date.now() + (response.data.expires_in * 1000)
  console.log('✅ Token obtained:', accessToken?.substring(0, 20) + '...')
  return accessToken
}

// ── Test single country fetch ──
const testFetch = async () => {
  const token = await getAccessToken()
  console.log('\n🧪 Testing single country fetch: Ukraine')

  const response = await axios.get(ACLED_BASE, {
    headers: { Authorization: `Bearer ${token}` },
    params: {
      country: 'Ukraine',
      limit: 5,
      _format: 'json',
    },
    timeout: 15000,
  })

  console.log('📦 Response status:', response.status)
  console.log('📦 Response keys:', Object.keys(response.data))
  console.log('📦 Status field:', response.data?.status)
  console.log('📦 Count:', response.data?.count)
  console.log('📦 First record:', JSON.stringify(response.data?.data?.[0], null, 2))
}

// ── Tracked Conflicts ──
const TRACKED_CONFLICTS = [
  { country: 'Ukraine',                      conflict_name: 'Russo-Ukrainian War',      region: 'Europe',         since: '2022', actor1: 'Military of Ukraine',              actor2: 'Military of Russia',         latitude: 47.8388,  longitude: 35.1396 },
  { country: 'Palestine',                    conflict_name: 'Israel-Gaza War',          region: 'Middle East',    since: '2023', actor1: 'Israel Defense Forces',            actor2: 'Hamas',                      latitude: 31.2968,  longitude: 34.2654 },
  { country: 'Sudan',                        conflict_name: 'Sudan Civil War',          region: 'Eastern Africa', since: '2023', actor1: 'Sudanese Armed Forces (SAF)',     actor2: 'Rapid Support Forces (RSF)', latitude: 15.5517,  longitude: 32.5324 },
  { country: 'Myanmar',                      conflict_name: 'Myanmar Civil War',        region: 'Southeast Asia', since: '2021', actor1: "People's Defence Force (PDF)",   actor2: 'Military Junta (Tatmadaw)',  latitude: 21.9162,  longitude: 96.0891 },
  { country: 'Yemen',                        conflict_name: 'Yemeni Civil War',         region: 'Middle East',    since: '2014', actor1: 'Houthi Forces',                    actor2: 'Saudi-led Coalition',        latitude: 15.3694,  longitude: 44.1910 },
  { country: 'Somalia',                      conflict_name: 'Al-Shabaab Insurgency',    region: 'Eastern Africa', since: '2006', actor1: 'Al-Shabaab',                       actor2: 'Somali National Army',       latitude: 2.0469,   longitude: 45.3182 },
  { country: 'Ethiopia',                     conflict_name: 'Amhara & Oromo Conflicts', region: 'Eastern Africa', since: '2020', actor1: 'Ethiopian National Defence Force', actor2: 'Amhara Fano Militia',        latitude: 11.5931,  longitude: 37.3908 },
  { country: 'Mali',                         conflict_name: 'Sahel Insurgency',         region: 'Western Africa', since: '2012', actor1: 'JNIM (Al-Qaeda affiliate)',        actor2: 'Wagner Group / Malian Army', latitude: 16.2666,  longitude: -0.0500 },
  { country: 'Democratic Republic of Congo', conflict_name: 'Eastern DRC Conflict',    region: 'Central Africa', since: '1996', actor1: 'M23 Rebels',                       actor2: 'DRC Armed Forces (FARDC)',   latitude: -1.6596,  longitude: 29.2206 },
  { country: 'Haiti',                        conflict_name: 'Haiti Gang Crisis',        region: 'Caribbean',      since: '2021', actor1: 'Gang Coalition (Viv Ansanm)',      actor2: 'Haitian National Police',    latitude: 18.5944,  longitude: -72.3074 },
  { country: 'Colombia',                     conflict_name: 'ELN Insurgency',           region: 'South America',  since: '1964', actor1: 'ELN (National Liberation Army)',  actor2: 'Colombian Military',         latitude: 8.9420,   longitude: -73.1320 },
  { country: 'Burkina Faso',                 conflict_name: 'Burkina Faso Insurgency',  region: 'Western Africa', since: '2015', actor1: 'JNIM / ISGS',                      actor2: 'Burkinabe Army (FAMA)',       latitude: 13.5668,  longitude: -2.4110 },
]

const getSeverity = (fatalities) => {
  if (fatalities >= 5000) return 10
  if (fatalities >= 2000) return 9
  if (fatalities >= 1000) return 8
  if (fatalities >= 500)  return 7
  if (fatalities >= 200)  return 6
  if (fatalities >= 100)  return 5
  if (fatalities >= 50)   return 4
  if (fatalities >= 10)   return 3
  if (fatalities >= 1)    return 2
  return 1
}

const getTodayDate     = () => new Date().toISOString().split('T')[0]
const getDateMonthsAgo = (months) => {
  const d = new Date()
  d.setMonth(d.getMonth() - months)
  return d.toISOString().split('T')[0]
}
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const fetchCountryEvents = async (country, limit = 200) => {
  const token = await getAccessToken()
  const params = {
    country,
    limit,
    fields: 'event_date|event_type|sub_event_type|actor1|actor2|location|latitude|longitude|fatalities|source',
    event_date: `${getDateMonthsAgo(6)}|${getTodayDate()}`,
    event_date_where: 'BETWEEN',
    _format: 'json',
  }

  console.log(`  📡 Fetching ${country} with params:`, JSON.stringify(params))

  const response = await axios.get(ACLED_BASE, {
    headers: { Authorization: `Bearer ${token}` },
    params,
    timeout: 15000,
  })

  console.log(`  📦 ${country} — status: ${response.data?.status}, count: ${response.data?.count}`)
  return response.data?.data || []
}

const fetchGlobalLatestEvents = async (limit = 30) => {
  const token = await getAccessToken()
  const response = await axios.get(ACLED_BASE, {
    headers: { Authorization: `Bearer ${token}` },
    params: {
      limit,
      fields: 'event_date|country|event_type|sub_event_type|actor1|actor2|location|latitude|longitude|fatalities|source',
      event_date: `${getDateMonthsAgo(1)}|${getTodayDate()}`,
      event_date_where: 'BETWEEN',
      _format: 'json',
    },
    timeout: 15000,
  })
  return response.data?.data || []
}

const aggregateConflict = (template, events) => {
  const totalFatalities = events.reduce((sum, e) => sum + (parseInt(e.fatalities) || 0), 0)
  const sorted = [...events].sort((a, b) => new Date(b.event_date) - new Date(a.event_date))
  const latest = sorted[0]

  return {
    ...template,
    id: template.country.toLowerCase().replace(/\s+/g, '-'),
    fatalities: totalFatalities,
    severity: getSeverity(totalFatalities),
    event_type:      latest?.event_type     || '',
    sub_event_type:  latest?.sub_event_type || '',
    last_event_date: latest?.event_date     || '',
    last_location:   latest?.location       || '',
    source:          latest?.source         || 'ACLED',
  }
}

const getAllConflicts = async () => {
  const cacheKey = 'all_conflicts'
  const cached = cache.get(cacheKey)
  if (cached) {
    console.log('📦 Serving from cache')
    return cached
  }

  console.log('🌐 Fetching live ACLED data...')
  const results = []

  for (const template of TRACKED_CONFLICTS) {
    try {
      const events = await fetchCountryEvents(template.country)
      const conflict = aggregateConflict(template, events)
      results.push(conflict)
      console.log(`  ✅ ${template.country} — ${events.length} events, ${conflict.fatalities} fatalities`)
      await sleep(400)
    } catch (err) {
      console.error(`  ❌ ${template.country} FAILED:`, err.response?.data || err.message)
      results.push({
        ...template,
        id: template.country.toLowerCase().replace(/\s+/g, '-'),
        fatalities: 0, severity: 1, source: 'ACLED',
      })
    }
  }

  cache.set(cacheKey, results)
  return results
}

const getLatestEvents = async () => {
  const cacheKey = 'latest_events'
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const events = await fetchGlobalLatestEvents(30)
  const formatted = events.map((e, i) => ({
    id: i + 1,
    date:            e.event_date,
    country:         e.country,
    event_type:      e.event_type,
    sub_event_type:  e.sub_event_type,
    location:        e.location,
    fatalities:      parseInt(e.fatalities) || 0,
    actor1:          e.actor1,
    actor2:          e.actor2,
    source:          e.source,
    latitude:        parseFloat(e.latitude),
    longitude:       parseFloat(e.longitude),
  }))

  cache.set(cacheKey, formatted, 600)
  return formatted
}

const getStats = async () => {
  const conflicts = await getAllConflicts()
  return {
    total_conflicts:  conflicts.length,
    total_fatalities: conflicts.reduce((s, c) => s + (c.fatalities || 0), 0),
    critical: conflicts.filter(c => c.severity >= 8).length,
    high:     conflicts.filter(c => c.severity >= 5 && c.severity < 8).length,
    medium:   conflicts.filter(c => c.severity >= 2 && c.severity < 5).length,
    low:      conflicts.filter(c => c.severity < 2).length,
    last_updated: new Date().toISOString(),
  }
}

module.exports = { getAllConflicts, getLatestEvents, getStats, testFetch }