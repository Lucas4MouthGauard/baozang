import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Adventure from './components/Adventure'
import Challenges from './components/Challenges'
import Treasure from './components/Treasure'
import Footer from './components/Footer'
import './App.css'

export type GameState = {
  currentStage: number
  hasCompass: boolean
  hasMap: boolean
  hasKey: boolean
  hasTreasure: boolean
  challengesCompleted: number
  totalChallenges: number
  selectedCharacter: string | null
  characterLevel: number
  experiencePoints: number
  achievements: string[]
  currentQuest: string
  questProgress: number
  questTarget: number
}

function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentStage: 0,
    hasCompass: false,
    hasMap: false,
    hasKey: false,
    hasTreasure: false,
    challengesCompleted: 0,
    totalChallenges: 5,
    selectedCharacter: null,
    characterLevel: 1,
    experiencePoints: 0,
    achievements: [],
    currentQuest: "Begin your journey as a Meme Hunter",
    questProgress: 0,
    questTarget: 100
  })

  const [currentSection, setCurrentSection] = useState('hero')
  const [showNotifications, setShowNotifications] = useState<string[]>([])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      
      if (scrollPosition < windowHeight * 0.5) {
        setCurrentSection('hero')
      } else if (scrollPosition < windowHeight * 1.5) {
        setCurrentSection('adventure')
      } else if (scrollPosition < windowHeight * 2.5) {
        setCurrentSection('challenges')
      } else if (scrollPosition < windowHeight * 3.5) {
        setCurrentSection('treasure')
      } else {
        setCurrentSection('footer')
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => {
      const newState = { ...prev, ...updates }
      
      // Check for level up
      if (newState.experiencePoints >= newState.characterLevel * 100) {
        newState.characterLevel += 1
        newState.experiencePoints = 0
        addNotification(`🎉 Level Up! You are now level ${newState.characterLevel}!`)
      }
      
      // Check for achievements
      if (newState.challengesCompleted === 1 && !newState.achievements.includes('First Steps')) {
        newState.achievements.push('First Steps')
        addNotification('🏆 Achievement Unlocked: First Steps')
      }
      
      if (newState.challengesCompleted === 3 && !newState.achievements.includes('Halfway There')) {
        newState.achievements.push('Halfway There')
        addNotification('🏆 Achievement Unlocked: Halfway There')
      }
      
      if (newState.challengesCompleted === 5 && !newState.achievements.includes('Master Hunter')) {
        newState.achievements.push('Master Hunter')
        addNotification('🏆 Achievement Unlocked: Master Hunter')
      }
      
      return newState
    })
  }

  const addNotification = (message: string) => {
    setShowNotifications(prev => [...prev, message])
    setTimeout(() => {
      setShowNotifications(prev => prev.filter(n => n !== message))
    }, 5000)
  }

  const nextStage = () => {
    if (gameState.currentStage < 4) {
      updateGameState({ 
        currentStage: gameState.currentStage + 1,
        experiencePoints: gameState.experiencePoints + 25
      })
    }
  }

  const completeChallenge = (challengeId: string, difficulty: 'easy' | 'medium' | 'hard') => {
    const expReward = {
      easy: 10,
      medium: 20,
      hard: 35
    }
    
    updateGameState({
      challengesCompleted: gameState.challengesCompleted + 1,
      experiencePoints: gameState.experiencePoints + expReward[difficulty],
      questProgress: Math.min(gameState.questProgress + 20, gameState.questTarget)
    })
    
    addNotification(`✅ Challenge completed! +${expReward[difficulty]} XP`)
  }

  return (
    <div className="App">
      <Header currentSection={currentSection} gameState={gameState} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Hero 
            gameState={gameState} 
            onNextStage={nextStage}
            updateGameState={updateGameState}
          />
          
          <Adventure 
            gameState={gameState}
            updateGameState={updateGameState}
          />
          
          <Challenges 
            gameState={gameState}
            updateGameState={updateGameState}
            onChallengeComplete={completeChallenge}
          />
          
          <Treasure 
            gameState={gameState}
            updateGameState={updateGameState}
          />
          
          <Footer />
        </motion.div>
      </AnimatePresence>

      {/* Notifications */}
      <div className="notifications-container">
        {showNotifications.map((notification, index) => (
          <motion.div
            key={index}
            className="notification"
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ duration: 0.3 }}
          >
            {notification}
          </motion.div>
        ))}
      </div>

      {/* Game Stats Overlay */}
      {gameState.selectedCharacter && (
        <motion.div 
          className="game-stats-overlay"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <div className="stats-content">
            <div className="character-level">
              <span className="level-badge">Lv.{gameState.characterLevel}</span>
              <span className="character-name">
                {gameState.selectedCharacter === 'hacker' && 'Digital Hacker'}
                {gameState.selectedCharacter === 'creator' && 'Meme Creator'}
                {gameState.selectedCharacter === 'analyst' && 'Cultural Analyst'}
                {gameState.selectedCharacter === 'explorer' && 'Digital Explorer'}
              </span>
            </div>
            <div className="exp-bar">
              <div className="exp-fill" style={{ width: `${(gameState.experiencePoints / (gameState.characterLevel * 100)) * 100}%` }}></div>
              <span className="exp-text">{gameState.experiencePoints}/{gameState.characterLevel * 100} XP</span>
            </div>
            <div className="quest-info">
              <span className="quest-title">{gameState.currentQuest}</span>
              <div className="quest-progress">
                <div className="quest-bar">
                  <div className="quest-fill" style={{ width: `${(gameState.questProgress / gameState.questTarget) * 100}%` }}></div>
                </div>
                <span>{gameState.questProgress}/{gameState.questTarget}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default App
