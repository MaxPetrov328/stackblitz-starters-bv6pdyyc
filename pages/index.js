import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>NeuroShield — AI-Driven Cyber Defense</title>
        <meta name="description" content="NeuroShield — AI-driven cybersecurity for small businesses & homeowners. Real-time threat detection, automated remediation, and human oversight." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <div className="container">
            <Features />
            <HowItWorks />
            <Pricing />
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}