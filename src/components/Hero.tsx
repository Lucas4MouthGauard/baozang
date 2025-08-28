import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, Map, Key, Trophy, Search, Target, Zap, Star, Eye, Brain, Ship, Anchor, Wind, Crown, Sword, Shield } from 'lucide-react'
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
  const [showStoryMode, setShowStoryMode] = useState(false)
  const [currentStoryChapter, setCurrentStoryChapter] = useState(0)
  const [showCharacterSelect, setShowCharacterSelect] = useState(false)
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null)

  const introTexts = [
    "In the vast digital realm of the Internet...",
    "Where memes flow like digital rivers and viral content storms rage...",
    "A legendary treasure lies hidden, protected by ancient algorithms...",
    "Only the most skilled Meme Hunters can navigate this chaotic wilderness...",
    "You are chosen to embark on this epic quest...",
    "Are you ready to become a legendary Meme Hunter?"
  ]

  const storyChapters = [
    {
      title: "The Digital Awakening",
      content: "In the year 2024, the Internet has evolved beyond human comprehension. Memes have become the currency of digital culture, and those who master them gain unimaginable power. You, a humble internet user, have been chosen by the ancient Algorithm Council to become a Meme Hunter.",
      icon: Eye
    },
    {
      title: "The Council's Prophecy",
      content: "The Council has foreseen a great disruption in the meme ecosystem. A legendary treasure, containing the first meme ever created, has been hidden in the deepest corners of the digital realm. Only a true Meme Hunter can find it and restore balance to the internet.",
      icon: Crown
    },
    {
      title: "Your Destiny Awaits",
      content: "You will face five legendary trials, each testing different aspects of meme mastery. From pattern recognition to creative generation, from cultural knowledge to viral prediction - only the most skilled will succeed. The fate of the digital realm rests in your hands.",
      icon: Sword
    }
  ]

  const characters = [
    {
      id: 'hacker',
      name: 'The Digital Hacker',
      description: 'A master of code and algorithms, skilled at finding hidden patterns in the chaos of the internet.',
      stats: { intelligence: 9, creativity: 7, speed: 6, wisdom: 8 },
      icon: Brain,
      color: '#00ff88'
    },
    {
      id: 'creator',
      name: 'The Meme Creator',
      description: 'A born artist with an innate understanding of what makes content go viral and capture hearts.',
      stats: { intelligence: 6, creativity: 10, speed: 8, wisdom: 7 },
      icon: Star,
      color: '#ff6b6b'
    },
    {
      id: 'analyst',
      name: 'The Cultural Analyst',
      description: 'A scholar of internet culture, able to decode the deepest meanings behind every meme reference.',
      stats: { intelligence: 8, creativity: 6, speed: 5, wisdom: 10 },
      icon: Target,
      color: '#4ecdc4'
    },
    {
      id: 'explorer',
      name: 'The Digital Explorer',
      description: 'A fearless adventurer who has seen every corner of the internet and lived to tell the tale.',
      stats: { intelligence: 7, creativity: 8, speed: 9, wisdom: 6 },
      icon: Compass,
      color: '#feca57'
    }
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
    setShowStoryMode(true)
  }

  const handleStoryComplete = () => {
    setShowStoryMode(false)
    setShowCharacterSelect(true)
  }

  const handleCharacterSelect = (characterId: string) => {
    setSelectedCharacter(characterId)
    updateGameState({ 
      currentStage: 1,
      selectedCharacter: characterId 
    })
    onNextStage()
  }

  const getStageDescription = () => {
    const stages = [
      "Digital Awakening - Choose your character and begin your journey",
      "The First Trial - Navigate the chaotic meme wilderness",
      "Viral Storm - Face the unpredictable nature of trending content",
      "Cultural Labyrinth - Decode the deepest meme references",
      "Legendary Chamber - Claim your ultimate reward"
    ]
    return stages[gameState.currentStage] || "Unknown Stage"
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="stars"></div>
        <div className="clouds"></div>
        <div className="waves"></div>
        <div className="digital-particles"></div>
      </div>

      <div className="hero-content">
        {showIntro ? (
          <motion.div 
            className="intro-container"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="hero-logo"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <Crown className="logo-crown" />
              <span className="logo-text">Meme Hunter</span>
            </motion.div>
            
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
                Begin Your Quest
              </motion.button>
            )}
          </motion.div>
        ) : showStoryMode ? (
          <motion.div 
            className="story-mode"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="story-container">
              <motion.div 
                className="story-chapter"
                key={currentStoryChapter}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
              >
                <div className="chapter-header">
                  {(() => {
                    const Icon = storyChapters[currentStoryChapter].icon
                    return <Icon className="chapter-icon" />
                  })()}
                  <h3>{storyChapters[currentStoryChapter].title}</h3>
                </div>
                <p>{storyChapters[currentStoryChapter].content}</p>
              </motion.div>
              
              <div className="story-navigation">
                <button 
                  className="nav-btn"
                  onClick={() => setCurrentStoryChapter(Math.max(0, currentStoryChapter - 1))}
                  disabled={currentStoryChapter === 0}
                >
                  Previous
                </button>
                <span className="chapter-indicator">
                  {currentStoryChapter + 1} / {storyChapters.length}
                </span>
                <button 
                  className="nav-btn"
                  onClick={() => {
                    if (currentStoryChapter < storyChapters.length - 1) {
                      setCurrentStoryChapter(currentStoryChapter + 1)
                    } else {
                      handleStoryComplete()
                    }
                  }}
                >
                  {currentStoryChapter === storyChapters.length - 1 ? 'Continue' : 'Next'}
                </button>
              </div>
            </div>
          </motion.div>
        ) : showCharacterSelect ? (
          <motion.div 
            className="character-select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Choose Your Character</h2>
            <p>Select the character that best represents your meme hunting style</p>
            
            <div className="character-grid">
              {characters.map((character) => {
                const Icon = character.icon
                return (
                  <motion.div
                    key={character.id}
                    className="character-card"
                    whileHover={{ scale: 1.05, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCharacterSelect(character.id)}
                  >
                    <div className="character-icon" style={{ color: character.color }}>
                      <Icon />
                    </div>
                    <h3>{character.name}</h3>
                    <p>{character.description}</p>
                    <div className="character-stats">
                      {Object.entries(character.stats).map(([stat, value]) => (
                        <div key={stat} className="stat-bar">
                          <span className="stat-name">{stat}</span>
                          <div className="stat-bar-fill" style={{ width: `${value * 10}%` }}></div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            className="stage-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="character-info">
              <h2>Welcome, {selectedCharacter ? characters.find(c => c.id === selectedCharacter)?.name : 'Hunter'}!</h2>
              <p>Your journey has begun. Complete challenges to unlock new abilities and progress through the digital realm.</p>
            </div>
            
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
                  <small>Guides you to viral content</small>
                </div>
                <div className={`inventory-item ${gameState.hasMap ? 'obtained' : ''}`}>
                  <Map />
                  <span>Viral Map</span>
                  <small>Shows trending patterns</small>
                </div>
                <div className={`inventory-item ${gameState.hasKey ? 'obtained' : ''}`}>
                  <Key />
                  <span>Mystery Key</span>
                  <small>Unlocks hidden chambers</small>
                </div>
                <div className={`inventory-item ${gameState.hasTreasure ? 'obtained' : ''}`}>
                  <Trophy />
                  <span>Legendary Treasure</span>
                  <small>Ultimate achievement</small>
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
        <motion.div 
          className="floating-sword"
          animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 3 }}
        >
          <Sword />
        </motion.div>
        <motion.div 
          className="floating-shield"
          animate={{ y: [8, -8, 8], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 4 }}
        >
          <Shield />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
