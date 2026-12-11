'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

// ── Shared constants ──────────────────────────────────────────────────────────
const A = '#c9a84c'          // accent gold
const A_DIM = 'rgba(201,168,76,0.12)'
const NB = '#1a1a1a'         // node bg
const NB2 = '#141414'        // darker bg
const NBR = '#2e2e2e'        // node border
const TM = '#555'            // text muted
const TL = '#888'            // text light

// ── Shared helpers ────────────────────────────────────────────────────────────
function Dot({ from, to, delay = 0, dur = 1.3, color = A }: {
  from: [number, number]; to: [number, number];
  delay?: number; dur?: number; color?: string;
}) {
  return (
    <motion.g
      animate={{ x: [from[0], to[0]], y: [from[1], to[1]], opacity: [0, 1, 1, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, repeatDelay: 0.5, ease: 'linear', times: [0, 0.08, 0.92, 1] }}
    >
      <circle r={2.5} fill={color} />
    </motion.g>
  )
}

function Box({ x, y, w = 72, h = 24, label, accent = false, hi = false }: {
  x: number; y: number; w?: number; h?: number; label: string; accent?: boolean; hi?: boolean;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={5}
        fill={accent ? A_DIM : NB} stroke={accent ? A : (hi ? '#4a9eff' : NBR)} strokeWidth={1} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={8.5} fontFamily="monospace"
        fill={accent ? A : (hi ? '#4a9eff' : TL)}>
        {label}
      </text>
    </g>
  )
}

function Wire({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={NBR} strokeWidth={1} />
}

// ── 1. Credit Risk Platform ───────────────────────────────────────────────────
function CreditRiskAnim() {
  const scores = [73, 42, 91, 55, 28] as const
  const levels = ['HIGH', 'MED', 'HIGH', 'MED', 'LOW'] as const
  const lColors = ['#e05555', A, '#e05555', A, '#5cb85c'] as const
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI(n => (n + 1) % scores.length), 2000)
    return () => clearInterval(id)
  }, [])

  const lc = lColors[i]

  return (
    <svg viewBox="0 0 320 148" width="100%">
      {/* pipeline nodes */}
      <Box x={36} y={52} w={56} h={24} label="data in" />
      <Box x={112} y={52} w={64} h={24} label="FastAPI" accent />
      <Box x={196} y={52} w={68} h={24} label="XGBoost" />

      {/* risk badge */}
      <motion.rect x={257} y={37} width={56} height={30} rx={5}
        fill="rgba(0,0,0,0.6)" stroke={lc} strokeWidth={1.5}
        animate={{ stroke: lc }} transition={{ duration: 0.35 }} />
      <motion.text x={285} y={51} textAnchor="middle" fontSize={9} fontFamily="monospace"
        fill={lc} animate={{ fill: lc }} transition={{ duration: 0.35 }}>
        {scores[i]}/100
      </motion.text>
      <motion.text x={285} y={62} textAnchor="middle" fontSize={7.5} fontFamily="monospace"
        fill={lc} animate={{ fill: lc }} transition={{ duration: 0.35 }}>
        {levels[i]}
      </motion.text>

      {/* SHAP branch */}
      <Box x={196} y={112} w={62} h={24} label="SHAP" />
      <Box x={280} y={112} w={60} h={24} label="IBM Db2" />

      {/* wires */}
      <Wire x1={64} y1={52} x2={80} y2={52} />
      <Wire x1={144} y1={52} x2={162} y2={52} />
      <Wire x1={230} y1={52} x2={257} y2={52} />
      <Wire x1={196} y1={64} x2={196} y2={100} />
      <Wire x1={227} y1={112} x2={250} y2={112} />

      {/* dots */}
      <Dot from={[64, 52]} to={[80, 52]} delay={0} />
      <Dot from={[64, 52]} to={[80, 52]} delay={0.55} />
      <Dot from={[144, 52]} to={[162, 52]} delay={0.2} />
      <Dot from={[144, 52]} to={[162, 52]} delay={0.75} />
      <Dot from={[230, 52]} to={[257, 52]} delay={0.4} />
      <Dot from={[196, 64]} to={[196, 100]} delay={0.65} />
      <Dot from={[227, 112]} to={[250, 112]} delay={0.85} />

      <text x={8} y={141} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>model: </tspan>XGBoost · ONNX Runtime · &lt;50ms · SHAP explainability
      </text>
    </svg>
  )
}

// ── 2. NBA Fantasy App ────────────────────────────────────────────────────────
function NBAFantasyAnim() {
  const players = [
    { name: 'LeBron James', stat: '34.2', pred: '31.8', delta: '+2.4', up: true },
    { name: 'SGA', stat: '31.4', pred: '29.9', delta: '+1.5', up: true },
    { name: 'Nikola Jokic', stat: '26.8', pred: '28.1', delta: '-1.3', up: false },
  ]
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIdx(n => (n + 1) % players.length), 2100)
    return () => clearInterval(id)
  }, [])

  const p = players[idx]

  return (
    <svg viewBox="0 0 320 148" width="100%">
      {/* stats panel */}
      <rect x={8} y={18} width={108} height={108} rx={6} fill={NB} stroke={NBR} strokeWidth={1} />
      <text x={62} y={33} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}>player stats</text>
      <motion.text key={`n-${idx}`} x={62} y={54} textAnchor="middle" fontSize={8} fontFamily="monospace" fill={TL}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {p.name}
      </motion.text>
      <motion.text key={`s-${idx}`} x={62} y={74} textAnchor="middle" fontSize={14} fontFamily="monospace" fill={A}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {p.stat}
      </motion.text>
      <text x={62} y={90} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}>pts · season avg</text>

      {/* model */}
      <Box x={183} y={62} w={72} h={30} label="XGBoost" accent />
      <text x={183} y={79} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}>model</text>

      {/* prediction output */}
      <rect x={247} y={28} width={66} height={78} rx={6} fill={NB} stroke={NBR} strokeWidth={1} />
      <text x={280} y={44} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}>predicted</text>
      <motion.text key={`p-${idx}`} x={280} y={66} textAnchor="middle" fontSize={15} fontFamily="monospace" fill={A}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {p.pred}
      </motion.text>
      <text x={280} y={78} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}>pts</text>
      <motion.text key={`d-${idx}`} x={280} y={96} textAnchor="middle" fontSize={9} fontFamily="monospace"
        fill={p.up ? '#5cb85c' : '#e05555'}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {p.delta}
      </motion.text>

      <Wire x1={116} y1={62} x2={147} y2={62} />
      <Wire x1={219} y1={62} x2={247} y2={62} />
      <Dot from={[116, 62]} to={[147, 62]} delay={0} />
      <Dot from={[219, 62]} to={[247, 62]} delay={0.3} />

      <text x={8} y={141} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>rmse: </tspan>-18% · Node.js ETL · PostgreSQL · Streamlit · AWS EC2
      </text>
    </svg>
  )
}

// ── 3. Equity Matching Engine ─────────────────────────────────────────────────
function EquityMatchingAnim() {
  const [ticker, setTicker] = useState(2047)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setTicker(c => c + Math.floor(Math.random() * 18 + 4))
      setFlash(f => !f)
    }, 850)
    return () => clearInterval(id)
  }, [])

  const buys = [{ q: 100, p: 52 }, { q: 80, p: 51 }, { q: 60, p: 50 }]
  const sells = [{ q: 50, p: 52 }, { q: 75, p: 53 }, { q: 100, p: 54 }]

  return (
    <svg viewBox="0 0 320 148" width="100%">
      <text x={66} y={19} textAnchor="middle" fontSize={7.5} fontFamily="monospace" fill="#5cb85c">BUY</text>
      <text x={180} y={19} textAnchor="middle" fontSize={7.5} fontFamily="monospace" fill={TM}>engine</text>
      <text x={262} y={19} textAnchor="middle" fontSize={7.5} fontFamily="monospace" fill="#e05555">SELL</text>

      {buys.map((o, i) => (
        <g key={i}>
          <rect x={14} y={26 + i * 28} width={100} height={22} rx={4}
            fill={NB} stroke={i === 0 && flash ? '#5cb85c' : NBR} strokeWidth={1} />
          <text x={64} y={41 + i * 28} textAnchor="middle" fontSize={8.5} fontFamily="monospace" fill={TL}>
            {o.q} @ {o.p}
          </text>
        </g>
      ))}

      {/* matching engine center */}
      <rect x={148} y={30} width={64} height={58} rx={6} fill={A_DIM} stroke={A} strokeWidth={1} />
      <text x={180} y={51} textAnchor="middle" fontSize={7.5} fontFamily="monospace" fill={A}>match</text>
      <motion.text x={180} y={65} textAnchor="middle" fontSize={7.5} fontFamily="monospace" fill={A}
        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.85, repeat: Infinity }}>
        engine
      </motion.text>

      {sells.map((o, i) => (
        <g key={i}>
          <rect x={214} y={26 + i * 28} width={100} height={22} rx={4}
            fill={NB} stroke={i === 0 && flash ? '#e05555' : NBR} strokeWidth={1} />
          <text x={264} y={41 + i * 28} textAnchor="middle" fontSize={8.5} fontFamily="monospace" fill={TL}>
            {o.q} @ {o.p}
          </text>
        </g>
      ))}

      {/* filled flash */}
      <motion.g animate={{ opacity: flash ? 1 : 0 }} transition={{ duration: 0.2 }}>
        <rect x={130} y={96} width={80} height={18} rx={4} fill="rgba(92,184,92,0.15)" stroke="#5cb85c" strokeWidth={1} />
        <text x={170} y={109} textAnchor="middle" fontSize={8} fontFamily="monospace" fill="#5cb85c">FILLED ✓</text>
      </motion.g>

      <Dot from={[114, 37]} to={[148, 52]} delay={0} dur={0.8} />
      <Dot from={[214, 37]} to={[212, 52]} delay={0.25} dur={0.8} />

      <text x={8} y={141} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>{ticker.toLocaleString()} orders/sec · </tspan>OpenTelemetry · Prometheus · Grafana
      </text>
    </svg>
  )
}

// ── 4. Personal Finance Tracker ───────────────────────────────────────────────
function FinanceTrackerAnim() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % 3), 1700)
    return () => clearInterval(id)
  }, [])

  const srcY = [38, 65, 92] as const
  const srcs = ['RBC Bank', 'OSAP Loan', 'Tuition']

  return (
    <svg viewBox="0 0 320 148" width="100%">
      {srcs.map((s, i) => (
        <g key={s}>
          <Box x={48} y={srcY[i]} w={72} h={22} label={s} accent={step === 0} />
          <line x1={84} y1={srcY[i]} x2={124} y2={65} stroke={NBR} strokeWidth={1} />
          <Dot from={[84, srcY[i]]} to={[124, 65]} delay={i * 0.28} dur={0.9}
            color={step === 0 ? A : '#3a3a3a'} />
        </g>
      ))}

      {/* MCP server */}
      <rect x={124} y={40} width={72} height={52} rx={6} fill={A_DIM} stroke={A} strokeWidth={1} />
      <text x={160} y={57} textAnchor="middle" fontSize={8} fontFamily="monospace" fill={A}>MCP</text>
      <text x={160} y={68} textAnchor="middle" fontSize={8} fontFamily="monospace" fill={A}>server</text>
      <motion.text x={160} y={82} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TM}
        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.1, repeat: Infinity }}>
        routing…
      </motion.text>

      {/* Claude */}
      <Box x={247} y={52} w={60} h={22} label="Claude AI" accent={step === 2} />

      {/* output */}
      <motion.g animate={{ opacity: step === 2 ? 1 : 0.25 }} transition={{ duration: 0.4 }}>
        <rect x={217} y={80} width={90} height={38} rx={5} fill={NB}
          stroke={step === 2 ? A : NBR} strokeWidth={1} />
        <text x={262} y={96} textAnchor="middle" fontSize={8} fontFamily="monospace" fill={A}>$847 due</text>
        <text x={262} y={109} textAnchor="middle" fontSize={7} fontFamily="monospace" fill={TL}>Jan 15 · VoPay ✓</text>
      </motion.g>

      <Wire x1={196} y1={58} x2={217} y2={52} />
      <Dot from={[196, 62]} to={[217, 52]} delay={0.5} dur={0.9} color={step === 1 ? A : '#3a3a3a'} />
      <Wire x1={247} y1={63} x2={247} y2={80} />
      <Dot from={[247, 63]} to={[247, 80]} delay={0.9} dur={0.7} color={step === 2 ? A : '#3a3a3a'} />

      <text x={8} y={141} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>MCP: </tspan>VoPay API · Claude · custom agent skills · Python
      </text>
    </svg>
  )
}

// ── 5. Campus Safety App ──────────────────────────────────────────────────────
function CampusSafetyAnim() {
  const waypoints: [number, number][] = [
    [62, 82], [108, 60], [168, 60], [208, 82], [168, 112], [108, 112], [62, 82],
  ]
  const [wIdx, setWIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setWIdx(n => (n + 1) % waypoints.length), 900)
    return () => clearInterval(id)
  }, [])

  const [wx, wy] = waypoints[wIdx]

  const buildings = [
    { x: 28, y: 24, w: 58, h: 32 },
    { x: 110, y: 24, w: 68, h: 32 },
    { x: 212, y: 24, w: 72, h: 32 },
    { x: 28, y: 100, w: 58, h: 32 },
    { x: 212, y: 100, w: 72, h: 32 },
  ]

  return (
    <svg viewBox="0 0 320 148" width="100%">
      {/* roads */}
      <rect x={0} y={72} width={320} height={18} fill="#111" />
      <rect x={148} y={0} width={18} height={148} fill="#111" />
      <line x1={0} y1={81} x2={320} y2={81} stroke="#222" strokeWidth={1} strokeDasharray="8 5" />
      <line x1={157} y1={0} x2={157} y2={148} stroke="#222" strokeWidth={1} strokeDasharray="8 5" />

      {buildings.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={3} fill="#181818" stroke="#262626" strokeWidth={1} />
      ))}

      {/* alert ping */}
      <motion.circle cx={112} cy={112} r={5} fill="#e05555"
        animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }} />
      <text x={112} y={130} textAnchor="middle" fontSize={6.5} fontFamily="monospace" fill="#e05555">report</text>

      {/* walker ripple */}
      <motion.g animate={{ x: wx, y: wy }} transition={{ duration: 0.88, ease: 'linear' }}>
        <motion.circle cx={0} cy={0} r={9} fill="none" stroke="#4a9eff" strokeWidth={1}
          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.4, repeat: Infinity }} />
        <circle cx={0} cy={0} r={5} fill="#4a9eff" />
      </motion.g>
      <motion.text
        animate={{ x: wx, y: wy + 17 }}
        transition={{ duration: 0.88, ease: 'linear' }}
        textAnchor="middle" fontSize={6.5} fontFamily="monospace" fill="#4a9eff">
        walker
      </motion.text>

      <text x={8} y={141} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>live: </tspan>Mapbox · React Native · Go · AWS EC2 · SQL
      </text>
    </svg>
  )
}

// ── 6. Amazon Price Tracker ───────────────────────────────────────────────────
function PriceTrackerAnim() {
  const pts: [number, number][] = [
    [32, 42], [72, 68], [112, 50], [152, 88], [192, 62], [232, 96], [272, 44],
  ]
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb']
  const prices = ['$89', '$74', '$82', '$67', '$79', '$61', '$91']

  const linePath = pts.reduce((d, [x, y], i) => i === 0 ? `M${x},${y}` : `${d} L${x},${y}`, '')
  const fillPath = `${linePath} L${pts[pts.length - 1][0]},125 L${pts[0][0]},125 Z`

  return (
    <svg viewBox="0 0 310 148" width="100%">
      {/* grid */}
      {[42, 70, 98].map(y => (
        <line key={y} x1={28} y1={y} x2={280} y2={y} stroke="#1e1e1e" strokeWidth={1} />
      ))}
      <line x1={28} y1={125} x2={280} y2={125} stroke="#2a2a2a" strokeWidth={1} />

      {/* y labels */}
      {[['$95', 42], ['$75', 70], ['$55', 98]].map(([l, y]) => (
        <text key={String(y)} x={24} y={Number(y) + 4} textAnchor="end" fontSize={7} fontFamily="monospace" fill={TM}>{l}</text>
      ))}

      {/* fill */}
      <motion.path d={fillPath} fill={`${A}14`}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} />

      {/* animated line draw */}
      <motion.path d={linePath} fill="none" stroke={A} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.8 }} />

      {/* data point dots + labels */}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r={3} fill={A}
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18 + i * 0.24, duration: 0.2 }} />
          <text x={x} y={y - 8} textAnchor="middle" fontSize={6.5} fontFamily="monospace" fill={A}>{prices[i]}</text>
          <text x={x} y={138} textAnchor="middle" fontSize={6.5} fontFamily="monospace" fill={TM}>{months[i]}</text>
        </g>
      ))}

      {/* scraper pulse on latest point */}
      <motion.circle cx={272} cy={44} r={6} fill="none" stroke={A} strokeWidth={1.5}
        animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
        transition={{ duration: 1.5, repeat: Infinity }} />

      <text x={8} y={148} fontSize={7.5} fontFamily="monospace" fill={TM}>
        <tspan fill={A}>scraped: </tspan>BeautifulSoup · FastAPI · D3.js chart · Next.js · SQL
      </text>
    </svg>
  )
}

// ── Project data ──────────────────────────────────────────────────────────────
const projects = [
  {
    title: 'Real-Time Credit Risk Platform',
    category: 'AI / ML',
    description: 'Led a team of 5 to build a credit risk platform with FastAPI microservices and an XGBoost model served via ONNX Runtime in Docker (<50ms latency), using SHAP explainability to persist auditable risk scores in IBM Db2.',
    technologies: ['FastAPI', 'XGBoost', 'ONNX', 'Docker', 'IBM Db2', 'SHAP', 'Python'],
    link: '#',
    Anim: CreditRiskAnim,
  },
  {
    title: 'NBA Fantasy App',
    category: 'AI / Full Stack',
    description: 'End-to-end ML application with an automated Node.js ETL pipeline and PostgreSQL to support an XGBoost model, reducing prediction RMSE by 18%, with a TypeScript frontend on AWS EC2 and a Streamlit dashboard.',
    technologies: ['Node.js', 'PostgreSQL', 'XGBoost', 'TypeScript', 'AWS EC2', 'Streamlit'],
    link: '#',
    Anim: NBAFantasyAnim,
  },
  {
    title: 'Equity Matching Engine',
    category: 'Infrastructure / Observability',
    description: 'Distributed FastAPI order-matching platform on Kubernetes handling 2K+ orders/sec, with OpenTelemetry distributed tracing, Prometheus SLO monitoring, and Grafana dashboards integrated with Tempo.',
    technologies: ['FastAPI', 'Kubernetes', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Python'],
    link: '#',
    Anim: EquityMatchingAnim,
  },
  {
    title: 'Personal Finance Tracker',
    category: 'AI / MCP',
    description: 'Automated financial management via a custom MCP server that retrieves bank transactions, student loan balances, and tuition deadlines, enabling AI assistants to analyze finances and initiate bill payments using VoPay APIs.',
    technologies: ['MCP', 'VoPay API', 'Python', 'Claude API', 'Agent Skills'],
    link: '#',
    Anim: FinanceTrackerAnim,
  },
  {
    title: 'Campus Safety App',
    category: 'Mobile / Cloud',
    description: 'Campus safety app that lets students report issues and request Campus Walker escorts in real time, built with React Native and a Go backend on AWS EC2 with Mapbox for live location tracking.',
    technologies: ['React Native', 'Go', 'AWS EC2', 'Mapbox API', 'SQL', 'Docker'],
    link: 'https://github.com/svankadarii/Protox---Campus-Safety-App',
    Anim: CampusSafetyAnim,
  },
  {
    title: 'Amazon Price Tracker',
    category: 'Web Scraping / Data',
    description: 'Scrapes Amazon product pages and stores price history in a database, surfacing trends through an interactive D3.js chart and a Next.js frontend backed by a FastAPI service.',
    technologies: ['Python', 'BeautifulSoup', 'FastAPI', 'Next.js', 'D3.js', 'SQL'],
    link: 'https://github.com/svankadarii/AmazonPriceTracker',
    Anim: PriceTrackerAnim,
  },
]

// ── List animation variants ───────────────────────────────────────────────────
const listV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const itemV = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="py-20" style={{ background: 'var(--background)' }}>
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: 'var(--foreground)' } as React.CSSProperties}
        >
          things i&apos;ve made
        </motion.h2>

        <motion.div
          ref={ref}
          variants={listV}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemV}
              className="rounded-xl overflow-hidden flex flex-col"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              {/* Animation panel */}
              <div style={{ background: NB2, borderBottom: `1px solid ${NBR}` }}>
                <project.Anim />
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold leading-tight" style={{ color: 'var(--foreground)' }}>
                      {project.title}
                    </h3>
                    <p className="text-sm mt-0.5" style={{ color: 'var(--accent)' }}>{project.category}</p>
                  </div>
                  <span className="text-xs font-mono flex-shrink-0 ml-3 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-muted)' }}>
                  {project.description}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 500 }}>technologies used:</span>{' '}
                    {project.technologies.join(', ')}
                  </p>
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="ml-3 flex-shrink-0 text-sm transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent)')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}>
                      ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
