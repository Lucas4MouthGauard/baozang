import React, { useState, useEffect } from 'react'
import { Compass, Map, Key, Trophy, Search, Target, Zap, Star, Eye, Brain, Crown, Sword, Shield } from 'lucide-react'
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
    "In the vast digital realm of the Internet...",
    "Where memes flow like digital rivers and viral content storms rage...",
    "A legendary treasure lies hidden, protected by ancient algorithms...",
    "Only the most skilled Meme Hunters can navigate this chaotic wilderness...",
    "You are chosen to embark on this epic quest...",
    "Are you ready to become a legendary Meme Hunter?"
  ]

  useEffect(() => {
    if (showIntro) {
      const timer = setTimeout(() => {
        if (currentText < introTexts.length - 1) {
          setCurrentText(currentText + 1)
        } else {
          setShowStartButton(true)
        }
      }, 2500)

      return () => clearTimeout(timer)
    }
  }, [currentText, showIntro, introTexts.length])

  const handleStartAdventure = () => {
    setShowIntro(false)
    updateGameState({ currentStage: 1 })
    onNextStage()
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
          <div className="intro-container">
            <div className="hero-logo">
              <Crown className="logo-crown" />
              <span className="logo-text">Meme Hunter</span>
            </div>
            
            <h1 className="hero-title">
              Meme Hunter Adventure
            </h1>
            
            <h2 className="hero-subtitle">
              Quest for the Legendary Meme Treasure
            </h2>

            <div className="intro-text">
              {introTexts[currentText]}
            </div>

            {showStartButton && (
              <button
                className="start-button"
                onClick={handleStartAdventure}
              >
                Begin Your Quest
              </button>
            )}
          </div>
        ) : (
          <div className="stage-info">
            <h2 className="stage-title">Current Stage</h2>
            <p className="stage-description">Digital Awakening - Begin your journey</p>
            
            <div className="progress-container">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '25%' }}></div>
              </div>
              <span className="progress-text">1/4</span>
            </div>

            <div className="inventory">
              <h3>Your Equipment</h3>
              <div className="inventory-items">
                <div className="inventory-item">
                  <Compass />
                  <span>Meme Compass</span>
                  <small>Guides you to viral content</small>
                </div>
                <div className="inventory-item">
                  <Map />
                  <span>Viral Map</span>
                  <small>Shows trending patterns</small>
                </div>
                <div className="inventory-item">
                  <Key />
                  <span>Mystery Key</span>
                  <small>Unlocks hidden chambers</small>
                </div>
                <div className="inventory-item">
                  <Trophy />
                  <span>Legendary Treasure</span>
                  <small>Ultimate achievement</small>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="floating-elements">
        <div className="floating-search">
          <Search />
        </div>
        <div className="floating-target">
          <Target />
        </div>
        <div className="floating-zap">
          <Zap />
        </div>
      </div>
    </section>
  )
}

export default Hero
