export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_15px_rgba(0,194,255,0.8)]" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold tracking-widest text-white mb-6">ECLYPSE</h3>
          <p className="text-white/50 text-sm leading-relaxed">
            Sound redefined through structure. The pinnacle of luxury audio engineering.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold tracking-wide mb-6">Tech</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Acoustic Architecture</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Dynamic Drivers</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Active Noise Control</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Spatial Calibration</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold tracking-wide mb-6">Support</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">User Manual</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Firmware Updates</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Warranty Details</li>
            <li className="hover:text-cyan-400 transition-colors cursor-pointer">Contact Concierge</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold tracking-wide mb-6">Access</h4>
          <p className="text-white/50 text-sm mb-4">Join the priority list for exclusive product releases.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 w-full text-white text-sm outline-none focus:border-cyan-500/50 transition-colors"
            />
            <button className="bg-white/10 hover:bg-cyan-500/20 border border-white/10 border-l-0 rounded-r-md px-4 py-2 text-white text-sm transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
        <p>© {new Date().getFullYear()} ECLYPSE Audio. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms</span>
          <span className="hover:text-white transition-colors cursor-pointer">Legal</span>
        </div>
      </div>
    </footer>
  );
}
