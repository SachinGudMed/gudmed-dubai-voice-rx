const stats = [
  { value: '14 sec', label: 'Prescription to Patient Delivery' },
  { value: 'Zero', label: 'Manual Transcription' },
  { value: '12+', label: 'Languages Supported' },
  { value: '100%', label: 'DHA Compliant Output' },
]

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-700 via-violet-700 to-indigo-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.value} className="text-center">
              <p className="text-4xl lg:text-5xl font-bold text-white mb-2">{s.value}</p>
              <p className="text-indigo-200 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
