'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

interface ExperienceItem {
  logoSrc?: string;
  title: string;
  company: string;
  location: string;
  dates: string;
  description: string;
  technologies?: string[];
  skills?: string[];
}

interface ExperienceData {
  professional: ExperienceItem[];
  leadership: ExperienceItem[];
}

const experienceData: ExperienceData = {
  professional: [
    {
      logoSrc: '/Interac.png',
      title: 'Software Developer Intern',
      company: 'Interac Corp.',
      location: 'Toronto, ON · On-site',
      dates: 'Sep 2026 – Dec 2026',
      description: 'Cloud Ops — serverless FinOps automation to cut non-production compute costs by up to 65% across 16,000+ AWS resources.',
      technologies: ['Python', 'AWS Lambda', 'CloudWatch', 'Boto3', 'Terraform', 'Sentinel', 'AWS Config'],
    },
    {
      logoSrc: '/bmo.jpg',
      title: 'Software Developer Intern',
      company: 'BMO',
      location: 'Toronto, ON',
      dates: 'May 2026 – Aug 2026',
      description: 'Market Data & Streaming — Java replay tool on EKS streaming 10,000+ Kafka price updates; regulatory disclosure POC in Databricks with Azure OpenAI.',
      technologies: ['Java', 'Apache Kafka', 'Amazon EKS', 'Databricks', 'Azure OpenAI', 'Kubernetes'],
    },
    {
      logoSrc: '/bmo.jpg',
      title: 'Software Developer Intern',
      company: 'BMO',
      location: 'Toronto, ON · Hybrid',
      dates: 'May 2025 – Aug 2025',
      description: 'Modernization & Data Engineering — Python ETL pipeline for 1,000+ mainframe records; migrated CI/CD to Jenkins, Ansible, and Kubernetes.',
      technologies: ['Python', 'Pandas', 'IBM Assembler', 'Jenkins', 'Ansible', 'Kubernetes', 'Git'],
    },
    {
      logoSrc: '/momentummind_research_logo.jpg',
      title: 'Full Stack Developer Intern',
      company: 'MomentumMind',
      location: 'Remote',
      dates: 'May 2024 – Aug 2024',
      description: 'Software & Data — React/Node.js payment automation with Stripe Webhooks, replacing 10 hrs/week of manual transaction verification.',
      technologies: ['React', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Stripe', 'GitHub Actions'],
    },
  ],
  leadership: [
    {
      logoSrc: '/wcs.jpg',
      title: 'Project Manager',
      company: 'Western Cyber Society',
      location: 'London, ON',
      dates: 'Oct 2024 – Apr 2026',
      description: 'Led a team of 5 to build a real-time credit risk platform (FastAPI + XGBoost + ONNX, <50ms latency) and a full-stack IBM z/OS banking simulator — presented to RBC, TD, BMO, IBM, and Morgan Stanley.',
      technologies: ['FastAPI', 'XGBoost', 'ONNX', 'Docker', 'IBM Db2', 'SHAP', 'Node.js', 'Python'],
    },
    {
      logoSrc: '/morrissette.jpg',
      title: 'Entrepreneurship Ambassador',
      company: 'Morrissette Institute',
      location: 'London, ON',
      dates: 'Oct 2024 – Mar 2025',
      description: 'Planned and executed entrepreneurship workshops and events, tracking engagement and driving student participation across campus.',
      skills: ['Event Planning', 'Presenting', 'Organization', 'Communication'],
    },
  ],
}

const tabVariants = {
  active: { backgroundColor: 'var(--surface-2)', color: 'var(--accent)', borderColor: 'var(--accent)' },
  inactive: { backgroundColor: 'transparent', color: 'var(--text-muted)', borderColor: 'transparent' },
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
}

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'professional' | 'leadership'>('professional')

  return (
    <section id="experience" className="pt-10 pb-20" style={{ background: 'var(--background)' }}>
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12"
          style={{ color: 'var(--foreground)' } as React.CSSProperties}
        >
          where i&apos;ve worked
        </motion.h2>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="p-1 rounded-xl flex space-x-1" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            {(['professional', 'leadership'] as const).map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-1.5 rounded-lg text-sm font-medium transition-colors border capitalize"
                animate={activeTab === tab ? 'active' : 'inactive'}
                variants={tabVariants}
                initial={false}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </div>

        {/* 2-column grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {experienceData[activeTab].map((item, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                variants={itemVariants}
                className="rounded-xl p-5 flex flex-col justify-between"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                {/* Top row: number + arrow */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.logoSrc && (
                    <div
                      className="rounded-md overflow-hidden relative"
                      style={{ width: 44, height: 44, background: 'white', flexShrink: 0 }}
                    >
                      <Image src={item.logoSrc} alt={`${item.company} logo`} fill style={{ objectFit: 'contain' }} />
                    </div>
                  )}
                </div>

                {/* Company + role */}
                <div className="mb-3">
                  <h3 className="text-base font-bold leading-tight mb-0.5" style={{ color: 'var(--foreground)' }}>
                    {item.company}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--accent)' }}>
                    {item.title}
                  </p>
                </div>

                {/* Dates + location */}
                <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                  {item.dates} · {item.location}
                </p>

                {/* Short description */}
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-muted)' }}>
                  {item.description}
                </p>

                {/* Technologies */}
                {(item.technologies || item.skills) && (
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 500 }}>
                      {item.technologies ? 'technologies used:' : 'skills:'}
                    </span>{' '}
                    {(item.technologies || item.skills || []).join(', ')}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
