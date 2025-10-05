import { ShieldCheck, Cpu, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

const data = [
  { icon: ShieldCheck, title: 'Comprehensive Protection', text: 'Endpoint, network and cloud-level shields working together.' },
  { icon: Cpu, title: 'AI Threat Detection', text: 'Adaptive models spot anomalies and zero-day behavior.' },
  { icon: Clock, title: 'Real-time Remediation', text: 'Automated rules + expert escalation to reduce dwell time.' }
]

export default function Features(){
  return (
    <section id="features" className="py-12">
      <div className="max-w-4xl mx-auto text-center mb-8">
        <h2 className="text-2xl font-bold">Key Capabilities</h2>
        <p className="text-neuro-100/80 mt-2">Built for non-experts and power users alike — powerful protection without complexity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((d, i) => (
          <motion.div key={d.title} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay: 0.08 * i }} className="p-6 rounded-xl bg-gradient-to-br from-white/2 to-white/3 border border-white/4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-md bg-black/50">
                <d.icon size={24} />
              </div>
              <div>
                <h3 className="font-semibold">{d.title}</h3>
                <p className="text-sm text-neuro-100/80 mt-2">{d.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}