import { Globe, ShieldCheck, AlertCircle, FileCode, MessageCircle, Layers } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'Arabic, English & 12 Languages',
    desc: 'Doctor speaks naturally, patient receives Arabic. GudMed handles the translation, transliteration, and cultural context of drug instructions automatically.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: ShieldCheck,
    title: 'UAE Formulary Verification',
    desc: 'Every medication cross-checked against UAE Ministry of Health formulary. DHA-licensed drugs only. Generic alternatives suggested. Price transparent.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: AlertCircle,
    title: 'Drug Interaction Checking',
    desc: 'Real-time interaction alerts before the prescription is finalised. Allergy warnings from patient record. Dose range validation for renal/hepatic patients.',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
  {
    icon: FileCode,
    title: 'ICD-10 Auto-Coding',
    desc: 'Diagnosis extracted from voice. ICD-10-CM code auto-attached. Insurance pre-authorisation package built in seconds — ready for Daman, AXA, MetLife.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp + Secure Portal Delivery',
    desc: 'Patient receives Rx on WhatsApp before leaving the clinic. Secure patient link included. PDF also generated for pharmacy and records.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: Layers,
    title: 'HIS Integration',
    desc: 'Rx written back into Cerner, Epic, or your custom HIS via HL7 FHIR. NABIDH submission automated. Zero duplicate data entry across systems.',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-indigo-600 text-xs font-semibold tracking-widest uppercase mb-3">Capabilities</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Built for UAE Clinical Reality</h2>
        <p className="text-gray-500 text-base max-w-2xl mb-14">
          Every feature designed for the multi-lingual, high-volume, compliance-driven environment of Dubai and Abu Dhabi hospitals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                <f.icon className={f.color} size={22} />
              </div>
              <h3 className="text-gray-900 font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
