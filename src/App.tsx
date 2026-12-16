import { MotionConfig } from 'framer-motion'
import type { ComponentType } from 'react'
import { ErrorBoundary } from './components/layout/ErrorBoundary'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Menu } from './components/sections/Menu'
import { Reservations } from './components/sections/Reservations'
import { Signatures } from './components/sections/Signatures'
import { Specials } from './components/sections/Specials'
import { Story } from './components/sections/Story'
import { Testimonials } from './components/sections/Testimonials'

const sections: [string, ComponentType][] = [
  ['Hero', Hero],
  ['Story', Story],
  ['Signatures', Signatures],
  ['Menu', Menu],
  ['Experience', Experience],
  ['Specials', Specials],
  ['Reservations', Reservations],
  ['Testimonials', Testimonials],
  ['Contact', Contact],
]

export default function App() {
  return (
    // "user" disables transform animations for visitors who ask for reduced motion
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main">
        {sections.map(([name, Section]) => (
          <ErrorBoundary key={name} name={name}>
            <Section />
          </ErrorBoundary>
        ))}
      </main>
      <ErrorBoundary name="Footer">
        <Footer />
      </ErrorBoundary>
    </MotionConfig>
  )
}
