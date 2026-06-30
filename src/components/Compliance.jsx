import { Building2, Shield, HeartPulse, Database, Network, Star } from 'lucide-react'

const badges = [
  { icon: Building2, label: 'DHA Dubai', sub: 'Clinical Standards' },
  { icon: Shield, label: 'HAAD / DOH', sub: 'Abu Dhabi Compliant' },
  { icon: HeartPulse, label: 'Daman / AXA', sub: 'TPA Ready' },
  { icon: Database, label: 'UAE Data Law', sub: 'Sovereign Storage' },
  { icon: Network, label: 'NABIDH', sub: 'DHA Exchange' },
]

const validators = ['AIIMS New Delhi', 'IIT Indore DRISHTI CPS', '95%+ Accuracy · Peer Reviewed']

export default function Compliance() {
  return (
    <section id="compliance" className="py-24 bg-[#0a0b14]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">Regulatory Compliance</p>
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
          Every Prescription Meets<br />UAE Healthcare Law
        </h2>
        <p className="text-gray-400 text-base max-w-2xl mx-auto mb-14">
          GudMed prescriptions are compliant with DHA, HAAD/DOH, and Ministry of Health regulations — by design, not by checklist.
        </p>

        {/* Badge grid */}
        <div className="flex flex-wrap justify-center gap-4 mb-5">
          {badges.map(b => (
            <div
              key={b.label}
              className="flex flex-col items-center gap-2 bg-gray-800/50 border border-gray-700/50 rounded-2xl px-8 py-5 min-w-[120px]"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-700/60 flex items-center justify-center">
                <b.icon className="text-gray-300" size={20} />
              </div>
              <p className="text-white font-semibold text-sm">{b.label}</p>
              <p className="text-gray-500 text-[11px]">{b.sub}</p>
            </div>
          ))}
        </div>

        {/* JCI Standards centered */}
        <div className="flex justify-center mb-14">
          <div className="flex flex-col items-center gap-2 bg-gray-800/50 border border-gray-700/50 rounded-2xl px-8 py-5 min-w-[120px]">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center">
              <Star className="text-amber-400" size={20} />
            </div>
            <p className="text-white font-semibold text-sm">JCI Standards</p>
            <p className="text-gray-500 text-[11px]">Audit Ready</p>
          </div>
        </div>

        {/* Validated by */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Validated by</p>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {validators.map((v, i) => (
              <span key={i} className="text-gray-300 text-sm font-medium">
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
