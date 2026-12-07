import { About } from './components/About'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { PROFILE } from './content'

const YEAR = new Date().getFullYear()

const App = () => (
  <>
    <a className="skip" href="#work">
      Skip to my work
    </a>
    <Header />
    <main>
      <Hero />
      <Work />
      <About />
      <Background />
      <Contact />
    </main>
    <footer className="footer wrap">
      <p>
        © {YEAR} {PROFILE.name}
      </p>
      <a href="#top">Back to top ↑</a>
    </footer>
  </>
)

export default App
