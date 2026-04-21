import { Nav } from './Components/ui/Nav'
import { Hero } from './Components/sections/Hero'
import { About } from './Components/sections/About'
import { Experience } from './Components/sections/Experience'
import { Skills } from './Components/sections/Skills'
import { Listening } from './Components/sections/Listening'

function App() {
  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Listening />
    </div>
  )
}

export default App