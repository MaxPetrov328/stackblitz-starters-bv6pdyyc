import { motion } from 'framer-motion'

export default function Pricing(){
  return (
    <section id="pricing" className="py-16">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <h2 className="text-2xl font-bold">Early access pricing</h2>
        <p className="text-neuro-100/80 mt-2">Sign up now for a discounted lifetime early-access rate. Includes setup assistance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="p-6 rounded-xl bg-gradient-to-br from-white/2 to-white/3 border border-white/4">
          <div className="text-sm text-neuro-100/80">Starter</div>
          <div className="text-3xl font-bold mt-4">£9<span className="text-sm">/mo</span></div>
          <ul className="mt-4 text-sm space-y-2 text-neuro-100/80">
            <li>Basic endpoint protection</li>
            <li>Email alerts</li>
            <li>Community support</li>
          </ul>
          <a href="#cta" className="mt-6 inline-block px-4 py-2 rounded-md bg-gradient-to-r from-neuro-600 to-neuro-500 text-black font-medium">Get Starter</a>
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.06 }} className="p-6 rounded-xl bg-gradient-to-br from-neuro-600/10 to-neuro-500/12 border border-neuro-600">
          <div className="text-sm text-neuro-100/80">Pro (Most Popular)</div>
          <div className="text-3xl font-bold mt-4">£29<span className="text-sm">/mo</span></div>
          <ul className="mt-4 text-sm space-y-2 text-neuro-100/80">
            <li>Full AI detection</li>
            <li>Automated remediation</li>
            <li>Priority support</li>
          </ul>
          <a href="#cta" className="mt-6 inline-block px-4 py-2 rounded-md bg-black text-neuro-100 font-medium border border-white/6">Get Pro</a>
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.12 }} className="p-6 rounded-xl bg-gradient-to-br from-white/2 to-white/3 border border-white/4">
          <div className="text-sm text-neuro-100/80">Enterprise</div>
          <div className="text-3xl font-bold mt-4">Custom</div>
          <ul className="mt-4 text-sm space-y-2 text-neuro-100/80">
            <li>Hardware integration</li>
            <li>Dedicated remediation team</li>
            <li>On-site options</li>
          </ul>
          <a href="#cta" className="mt-6 inline-block px-4 py-2 rounded-md bg-gradient-to-r from-neuro-600 to-neuro-500 text-black font-medium">Contact Sales</a>
        </motion.div>
      </div>
    </section>
  )
}