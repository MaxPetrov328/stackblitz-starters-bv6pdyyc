import { motion } from 'framer-motion'

const steps = [
  { title: 'Detect', text: 'Continuous monitoring using AI models tuned for small environments.' },
  { title: 'Isolate', text: 'Automatic containment to stop lateral movement.' },
  { title: 'Remediate', text: 'Automated fixes and an expert review for complex incidents.' }
]

export default function HowItWorks(){
  return (
    <section id="how" className="py-12">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <h2 className="text-2xl font-bold">How NeuroShield Works</h2>
        <p className="text-neuro-100/80 mt-2">A simple 3-step flow combining automation with human verification.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, idx) => (
          <motion.div key={s.title} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay: idx * 0.12 }} className="p-6 rounded-xl bg-gradient-to-br from-white/2 to-white/3 border border-white/4">
            <div className="text-xl font-semibold">{s.title}</div>
            <p className="text-sm text-neuro-100/80 mt-3">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}