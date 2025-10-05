import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="py-20">
      <div className="container grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-6">
          <motion.h1 initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="text-4xl md:text-5xl font-extrabold leading-tight">
            Protect your business and home with <span className="bg-clip-text text-transparent bg-gradient-to-r from-neuro-600 to-neuro-500">AI-driven</span> cyber defense
          </motion.h1>
          <motion.p initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.15 }} className="text-lg text-neuro-100/90 max-w-xl">
            NeuroShield combines real-time machine intelligence with expert human oversight to detect, isolate, and remediate threats — instantly. Designed for small businesses and homeowners who want enterprise-grade protection without the complexity.
          </motion.p>

          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.3 }} className="flex gap-4">
            <a id="cta" href="#pricing" className="inline-block px-6 py-3 rounded-md font-semibold bg-gradient-to-r from-neuro-600 to-neuro-500 text-black">Buy Early Access</a>
            <a href="#how" className="inline-block px-6 py-3 rounded-md border border-white/6 text-sm">See How It Works</a>
          </motion.div>

          <div className="mt-6 text-sm text-neuro-100/70 max-w-lg">
            <strong>Demo:</strong> Try our simulated live threat detector below — or sign up for early access and receive setup support.
          </div>
        </div>

        <div className="md:col-span-5">
          <motion.div className="rounded-2xl p-6 bg-gradient-to-b from-white/2 to-white/3 backdrop-blur-sm border border-white/4" initial={{ scale:0.98 }} animate={{ scale:1 }} transition={{ delay:0.2 }}>
            <div className="h-56 flex flex-col justify-center items-center">
              <div className="text-sm text-neuro-100/70 mb-2">Live Threat Feed</div>
              <div className="w-full rounded-md bg-black/60 p-4">
                <div className="text-xs text-green-300">[INFO] System armed — monitoring 3 endpoints</div>
                <div className="text-xs mt-2 text-neuro-100/70">[ANALYTICS] Suspicious process: unknown_connection.exe</div>
                <div className="text-xs mt-2 text-red-300">[ALERT] Potential data exfiltration blocked</div>
                <div className="mt-3 text-[11px] text-neuro-100/60">This demo is a visual placeholder. Connect with us for a live trial of NeuroShield.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}