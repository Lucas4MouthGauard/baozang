import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Search, MapPin, Compass, Key, Trophy } from 'lucide-react'
import './Header.css'

interface HeaderProps {
  currentSection: string
}

const Header: React.FC<HeaderProps> = ({ currentSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'hero', label: 'Begin Hunt', icon: Search },
    { id: 'adventure', label: 'Adventure', icon: Compass },
    { id: 'challenges', label: 'Challenges', icon: MapPin },
    { id: 'treasure', label: 'Treasure', icon: Trophy }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.header 
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="header-content">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Search className="logo-icon" />
          <span className="logo-text">Meme Hunter</span>
        </motion.div>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <motion.li 
                  key={item.id}
                  className={`nav-item ${currentSection === item.id ? 'active' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button 
                    className="nav-link"
                    onClick={() => scrollToSection(item.id)}
                  >
                    <Icon className="nav-icon" />
                    <span>{item.label}</span>
                  </button>
                </motion.li>
              )
            })}
          </ul>
        </nav>

        <motion.button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </motion.button>
      </div>
    </motion.header>
  )
}

export default Header
