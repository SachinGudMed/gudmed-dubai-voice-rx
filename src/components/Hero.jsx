import { Play, ArrowRight } from 'lucide-react'

function Waveform() {
  const bars = [3, 6, 9, 14, 10, 18, 12, 20, 16, 24, 18, 28, 20, 24, 16, 20, 14, 18, 10, 14, 8, 12, 6, 10, 4]
  return (
    <div className="flex items-center gap-0.5 h-10">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-indigo-400 opacity-80"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}

function PrescriptionCard() {
  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-700/60 shadow-2xl overflow-hidden w-full max-w-md">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-gray-700/50 bg-gray-900/80">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-gray-400 text-xs font-medium">GudMed Voice AI — Live Session</span>
      </div>

      <div className="p-4 space-y-3">
        {/* Waveform */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center shrink-0">
            <div className="w-2 h-2 rounded-full bg-indigo-400" />
          </div>
          <Waveform />
        </div>

        {/* Doctor quote */}
        <p className="text-gray-300 text-xs leading-relaxed italic border-l-2 border-indigo-500 pl-3">
          "Prescribe Metformin 500mg twice daily after meals, Amlodipine 5mg at
          night — recheck in two weeks, low-sodium diet…"
        </p>

        {/* AI Generated badge */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 px-2 py-0.5 rounded">
            AI Generated
          </span>
        </div>

        {/* Medication cards */}
        <div className="space-y-2">
          <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/40">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white text-sm font-semibold">Metformin 500mg</p>
                <p className="text-gray-400 text-xs mt-0.5">Twice daily · After meals · 30 days</p>
              </div>
            </div>
            <div className="flex gap-1.5 mt-2">
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/30">ICD-10</span>
              <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full border border-orange-500/30">E11 · Diabetes Type 2</span>
            </div>
          </div>

          <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/40">
            <div>
              <p className="text-white text-sm font-semibold">Amlodipine 5mg</p>
              <p className="text-gray-400 text-xs mt-0.5">Once nightly · 30 days</p>
            </div>
            <div className="flex gap-1.5 mt-2">
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">I10 · Essential Hypertension</span>
            </div>
          </div>
        </div>

        {/* Follow up */}
        <p className="text-gray-500 text-[11px]">
          Follow-up: 2 weeks · Diet: Low sodium · Pharmacy: UAE formulary verified ✓
        </p>

        {/* Footer bar */}
        <div className="bg-indigo-600/20 border border-indigo-500/30 rounded-lg px-3 py-2 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-indigo-200 font-medium">
            Delivered to Patient · Arabic + English · 14 sec after consultation
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0a0b14] pt-16 flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full px-4 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span className="text-indigo-300 text-xs font-medium tracking-wide">Voice AI for Clinical Prescriptions</span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Doctor Speaks.
              </h1>
              <h1 className="text-5xl lg:text-6xl font-bold text-amber-400 leading-tight">
                AI Prescribes.
              </h1>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-base leading-relaxed max-w-lg">
              GudMed's Voice AI captures what the doctor says during consultation
              and instantly generates a structured, DHA-compliant prescription —
              delivered to the patient's phone before they leave the clinic.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: '✓ DHA Compliant' },
                { label: '✓ Arabic & English' },
                { label: '✓ 14 Seconds to Delivery' },
                { label: '✓ WhatsApp Native' },
              ].map(tag => (
                <span
                  key={tag.label}
                  className="text-xs text-gray-300 bg-gray-800/60 border border-gray-700/50 rounded-full px-3 py-1.5 font-medium"
                >
                  {tag.label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 pt-2">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors">
                <Play size={16} fill="white" />
                See It Live
              </button>
              <button className="text-gray-300 hover:text-white font-medium flex items-center gap-1.5 transition-colors">
                How It Works <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right — mock UI */}
          <div className="flex justify-center lg:justify-end">
            <PrescriptionCard />
          </div>
        </div>
      </div>
    </section>
  )
}
