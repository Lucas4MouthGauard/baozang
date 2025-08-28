import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Compass, Map, Key, Trophy, Search, Target, Zap } from 'lucide-react'
import { GameState } from '../App'
import './Hero.css'

interface HeroProps {
  gameState: GameState
  onNextStage: () => void
  updateGameState: (updates: Partial<GameState>) => void
}

const Hero: React.FC<HeroProps> = ({ gameState, onNextStage, updateGameState }) => {
  const [showIntro, setShowIntro] = useState(true)
  const [currentText, setCurrentText] = useState(0)
  const [showStartButton, setShowStartButton] = useState(false)

  const introTexts = [
    "In the vast digital realm...",
    "Legends speak of a legendary meme treasure...",
    "But the path is filled with viral challenges...",
    "You need wit, creativity, and internet wisdom...",
    "Ready to begin your meme hunting adventure?"
  ]

  useEffect(() => {
    if (showIntro) {
      const timer = setTimeout(() => {
        if (currentText < introTexts.length - 1) {
          setCurrentText(currentText + 1)
        } else {
          setShowStartButton(true)
        }
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [currentText, showIntro, introTexts.length])

  const handleStartAdventure = () => {
    setShowIntro(false)
    updateGameState({ currentStage: 1 })
    onNextStage()
  }

  const getStageDescription = () => {
    const stages = [
      "Begin Hunt - Prepare your meme hunting tools",
      "Adventure - Explore the viral wilderness",
      "Challenges - Face the toughest meme trials",
      "Treasure - Claim your legendary meme treasure"
    ]
    return stages[gameState.currentStage] || "Unknown Stage"
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="stars"></div>
        <div className="clouds"></div>
        <div className="waves"></div>
      </div>

      <div className="hero-content">
        {showIntro ? (
          <motion.div 
            className="intro-container"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="hero-title"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Meme Hunter Adventure
            </motion.h1>
            
            <motion.h2 
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Quest for the Legendary Meme Treasure
            </motion.h2>

            <motion.div 
              className="intro-text"
              key={currentText}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
            >
              {introTexts[currentText]}
            </motion.div>

            {showStartButton && (
              <motion.button
                className="start-button"
                onClick={handleStartAdventure}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Begin Hunt
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div 
            className="stage-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="stage-title">Current Stage</h2>
            <p className="stage-description">{getStageDescription()}</p>
            
            <div className="progress-container">
              <div className="progress-bar">
                <motion.div 
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${(gameState.currentStage / 4) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <span className="progress-text">{gameState.currentStage}/4</span>
            </div>

            <div className="inventory">
              <h3>Your Equipment</h3>
              <div className="inventory-items">
                <div className={`inventory-item ${gameState.hasCompass ? 'obtained' : ''}`}>
                  <Compass />
                  <span>Meme Compass</span>
                </div>
                <div className={`inventory-item ${gameState.hasMap ? 'obtained' : ''}`}>
                  <Map />
                  <span>Viral Map</span>
                </div>
                <div className={`inventory-item ${gameState.hasKey ? 'obtained' : ''}`}>
                  <Key />
                  <span>Mystery Key</span>
                </div>
                <div className={`inventory-item ${gameState.hasTreasure ? 'obtained' : ''}`}>
                  <Trophy />
                  <span>Legendary Treasure</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <motion.div 
        className="floating-elements"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <motion.div 
          className="floating-search"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Search />
        </motion.div>
        <motion.div 
          className="floating-target"
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          <Target />
        </motion.div>
        <motion.div 
          className="floating-zap"
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        >
          <Zap />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
