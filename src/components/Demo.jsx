import { ArrowRight, Mail, Phone, Globe } from 'lucide-react'

export default function Demo() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">See GudMed Voice AI Live</h2>
        <p className="text-gray-500 text-base mb-10">
          Schedule a 30-minute demo with our Dubai clinical team. Bring your own prescription scenarios — we'll show you live output in under 30 seconds.
        </p>

        {/* Email form */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          <input
            type="email"
            placeholder="Your hospital email"
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap">
            Book Demo <ArrowRight size={16} />
          </button>
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <a href="mailto:Rajeev.bajpai@gudmed.in" className="flex items-center gap-1.5 hover:text-gray-600 transition-colors">
            <Mail size={14} />
            Rajeev.bajpai@gudmed.in
          </a>
          <a href="tel:+919219422435" className="flex items-center gap-1.5 hover:text-gray-600 transition-colors">
            <Phone size={14} />
            +91-9219422435
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-gray-600 transition-colors">
            <Globe size={14} />
            www.gudmed.in
          </a>
        </div>
      </div>
    </section>
  )
}
