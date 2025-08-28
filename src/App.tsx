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
}

function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentStage: 0,
    hasCompass: false,
    hasMap: false,
    hasKey: false,
    hasTreasure: false,
    challengesCompleted: 0,
    totalChallenges: 5
  })

  const [currentSection, setCurrentSection] = useState('hero')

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
    setGameState(prev => ({ ...prev, ...updates }))
  }

  const nextStage = () => {
    if (gameState.currentStage < 4) {
      updateGameState({ currentStage: gameState.currentStage + 1 })
    }
  }

  return (
    <div className="App">
      <Header currentSection={currentSection} />
      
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
          />
          
          <Treasure 
            gameState={gameState}
            updateGameState={updateGameState}
          />
          
          <Footer />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
