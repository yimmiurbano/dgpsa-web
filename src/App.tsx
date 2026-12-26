import About from './components/About'
import Clients from './components/Clients'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Preloader from './components/Preloader'
import Services from './components/Services'
import { useLoaded } from './hooks/useLoaded'

export default function App() {
  const loaded = useLoaded()

  return (
    <>
      <Preloader hidden={loaded} />
      <Header />
      <main>
        <Hero ready={loaded} />
        <About />
        <Services />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
