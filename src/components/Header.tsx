import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Search, MapPin, Compass, Key, Trophy, Crown, Star, Brain, Target } from 'lucide-react'
import { GameState } from '../App'
import './Header.css'

interface HeaderProps {
  currentSection: string
  gameState: GameState
}

const Header: React.FC<HeaderProps> = ({ currentSection, gameState }) => {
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

  const handleMemeHunterClick = () => {
    // 目前按钮功能不可跳转，显示提示信息
    alert('$MemeHunter token coming soon! 🚀\n\nThis is a placeholder for future functionality.\nStay tuned for updates!')
  }

  const getCharacterIcon = (characterId: string | null) => {
    switch (characterId) {
      case 'hacker': return <Brain />
      case 'creator': return <Star />
      case 'analyst': return <Target />
      case 'explorer': return <Compass />
      default: return <Search />
    }
  }

  const getCharacterName = (characterId: string | null) => {
    switch (characterId) {
      case 'hacker': return 'Digital Hacker'
      case 'creator': return 'Meme Creator'
      case 'analyst': return 'Cultural Analyst'
      case 'explorer': return 'Digital Explorer'
      default: return 'Meme Hunter'
    }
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
          <Crown className="logo-icon" />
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

        {/* $MemeHunter Token Button */}
        <motion.button
          className="memehunter-token-btn"
          onClick={handleMemeHunterClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Crown className="token-icon" />
          <span>$MemeHunter</span>
        </motion.button>

        {/* Game Status Display */}
        {gameState.selectedCharacter && (
          <motion.div 
            className="game-status"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="character-info">
              <div className="character-icon">
                {getCharacterIcon(gameState.selectedCharacter)}
              </div>
              <div className="character-details">
                <span className="character-name">{getCharacterName(gameState.selectedCharacter)}</span>
                <span className="character-level">Level {gameState.characterLevel}</span>
              </div>
            </div>
            <div className="achievement-badge">
              {gameState.achievements.length > 0 && (
                <motion.div 
                  className="achievement-count"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Trophy />
                  <span>{gameState.achievements.length}</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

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
