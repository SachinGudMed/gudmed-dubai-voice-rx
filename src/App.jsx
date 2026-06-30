import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Process from './components/Process'
import Capabilities from './components/Capabilities'
import Compliance from './components/Compliance'
import Integration from './components/Integration'
import Stats from './components/Stats'
import Demo from './components/Demo'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <Process />
      <Capabilities />
      <Compliance />
      <Integration />
      <Stats />
      <Demo />
      <Footer />
    </div>
  )
}
