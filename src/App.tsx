import React, { useState } from 'react'
import Hero from './components/Hero.tsx'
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

  console.log('App component rendered, gameState:', gameState)

  const updateGameState = (updates: Partial<GameState>) => {
    console.log('updateGameState called with:', updates)
    setGameState(prev => ({ ...prev, ...updates }))
  }

  const nextStage = () => {
    console.log('nextStage called')
    if (gameState.currentStage < 4) {
      updateGameState({ 
        currentStage: gameState.currentStage + 1,
        experiencePoints: gameState.experiencePoints + 25
      })
    }
  }

  return (
    <div className="App">
      {/* 调试信息 */}
      <div style={{ 
        position: 'fixed', 
        top: '10px', 
        left: '10px', 
        background: 'red', 
        color: 'white', 
        padding: '5px', 
        zIndex: 9999,
        fontSize: '12px'
      }}>
        App Rendered - Hero Only
      </div>
      
      <Hero 
        gameState={gameState} 
        onNextStage={nextStage}
        updateGameState={updateGameState}
      />
    </div>
  )
}

export default App
