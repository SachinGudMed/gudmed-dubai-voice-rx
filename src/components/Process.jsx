const steps = [
  {
    n: 1,
    title: 'Doctor Consults',
    desc: 'Doctor speaks naturally during consultation. GudMed listens passively via tablet or wall device. No interruption to clinical workflow.',
  },
  {
    n: 2,
    title: 'AI Captures & Structures',
    desc: 'Clinical NLP extracts medications, dosages, durations, diagnoses, and follow-up instructions. Cross-references UAE drug formulary in real time.',
  },
  {
    n: 3,
    title: 'Doctor Approves (5 sec)',
    desc: 'Structured prescription displayed on screen. Doctor reviews, edits if needed, and taps approve. Digital signature applied instantly.',
  },
  {
    n: 4,
    title: 'Patient Receives',
    desc: 'Prescription delivered via WhatsApp in Arabic + English. Pushed to HIS and insurance portal simultaneously.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-indigo-600 text-xs font-semibold tracking-widest uppercase mb-3">The Process</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          From Doctor's Mouth<br />to Patient's Phone
        </h2>
        <p className="text-gray-500 text-base max-w-xl mb-16">
          No typing. No waiting. GudMed's Voice AI works as the doctor speaks — in any language, any accent, any specialty.
        </p>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-8 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-px bg-gray-200 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 relative z-10">
            {steps.map(step => (
              <div key={step.n} className="flex flex-col items-center text-center lg:items-center">
                <div className="w-16 h-16 rounded-full bg-indigo-600 text-white font-bold text-xl flex items-center justify-center mb-5 shadow-lg shadow-indigo-200 border-4 border-white">
                  {step.n}
                </div>
                <h3 className="text-gray-900 font-semibold text-base mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
