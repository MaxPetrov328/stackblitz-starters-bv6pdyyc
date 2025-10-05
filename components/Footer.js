export default function Footer(){
    return (
      <footer className="py-8 mt-12 border-t border-white/6">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-neuro-100/80">&copy; {new Date().getFullYear()} NeuroShield Ltd — All rights reserved.</div>
          <div className="flex items-center gap-3">
            <a href="#" className="text-sm text-neuro-100/80">Privacy</a>
            <a href="#" className="text-sm text-neuro-100/80">Terms</a>
            <a href="#" className="text-sm text-neuro-100/80">Contact</a>
          </div>
        </div>
      </footer>
    )
  }