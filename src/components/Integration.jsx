import { ArrowRight, Mic, MessageSquare, Server, FileText } from 'lucide-react'

export default function Integration() {
  return (
    <section id="integration" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-indigo-600 text-xs font-semibold tracking-widest uppercase mb-3">Integration</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          GudMed Flows Into<br />Your Hospital System
        </h2>
        <p className="text-gray-500 text-base max-w-xl mb-14">
          Voice AI output pushes into your HIS, insurance portals, and NABIDH — automatically. No double entry. No workflow disruption.
        </p>

        {/* Data flow diagram */}
        <div className="bg-gray-50 rounded-3xl border border-gray-100 p-10">
          <p className="text-gray-400 text-[10px] font-semibold tracking-widest uppercase mb-8">Data Flow Architecture</p>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4">
            {/* Doctor Voice */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center border border-indigo-200">
                <Mic className="text-indigo-600" size={28} />
              </div>
              <p className="text-gray-700 text-sm font-semibold text-center">Doctor Voice</p>
              <p className="text-gray-400 text-xs text-center">Any language · Any device</p>
            </div>

            <ArrowRight className="text-gray-300 rotate-90 lg:rotate-0" size={24} />

            {/* GudMed AI */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 border-2 border-indigo-500">
                <div className="text-center">
                  <p className="text-white font-bold text-sm leading-none">GudMed</p>
                  <p className="text-indigo-200 text-[10px] mt-0.5">AI</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm font-semibold text-center">GudMed AI</p>
              <p className="text-gray-400 text-xs text-center">NLP + Formulary + ICD</p>
            </div>

            <ArrowRight className="text-gray-300 rotate-90 lg:rotate-0" size={24} />

            {/* Outputs */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm min-w-[180px]">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <MessageSquare className="text-emerald-600" size={16} />
                </div>
                <div>
                  <p className="text-gray-800 text-xs font-semibold">Patient WhatsApp</p>
                  <p className="text-gray-400 text-[10px]">Arabic + English</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm min-w-[180px]">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Server className="text-blue-600" size={16} />
                </div>
                <div>
                  <p className="text-gray-800 text-xs font-semibold">HIS (Cerner/Epic)</p>
                  <p className="text-gray-400 text-[10px]">HL7 FHIR API</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm min-w-[180px]">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                  <FileText className="text-purple-600" size={16} />
                </div>
                <div>
                  <p className="text-gray-800 text-xs font-semibold">Insurance Portal</p>
                  <p className="text-gray-400 text-[10px]">Daman · AXA · MetLife</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
