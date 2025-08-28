import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Map, Search, Target, Zap, Star, Eye, Brain } from 'lucide-react'
import { GameState } from '../App'
import './Adventure.css'

interface AdventureProps {
  gameState: GameState
  updateGameState: (updates: Partial<GameState>) => void
}

const Adventure: React.FC<AdventureProps> = ({ gameState, updateGameState }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [showReward, setShowReward] = useState(false)

  const adventureSteps = [
    {
      title: "Digital Wilderness",
      description: "Navigate through the chaotic realm of internet memes, where viral content flows like digital rivers.",
      icon: Search,
      challenge: "Find the hidden meme pattern in the chaos",
      reward: "Meme Compass - guides you to viral content"
    },
    {
      title: "Viral Storm",
      description: "Face the unpredictable nature of trending topics and meme evolution.",
      icon: Zap,
      challenge: "Predict which meme will go viral next",
      reward: "Viral Map - shows trending patterns"
    },
    {
      title: "Meme Labyrinth",
      description: "Enter the complex maze of meme references, inside jokes, and cultural contexts.",
      icon: Brain,
      challenge: "Solve the meme riddle using cultural knowledge",
      reward: "Mystery Key - unlocks hidden meme chambers"
    },
    {
      title: "Legendary Chamber",
      description: "Reach the sacred vault where the most legendary memes are preserved.",
      icon: Star,
      challenge: "Prove your worth as a true meme hunter",
      reward: "Legendary Meme Treasure - ultimate achievement"
    }
  ]

  const handleStepComplete = (stepIndex: number) => {
    if (stepIndex === 0 && !gameState.hasCompass) {
      updateGameState({ hasCompass: true })
      setShowReward(true)
    } else if (stepIndex === 1 && !gameState.hasMap) {
      updateGameState({ hasMap: true })
      setShowReward(true)
    } else if (stepIndex === 2 && !gameState.hasKey) {
      updateGameState({ hasKey: true })
      setShowReward(true)
    }
    
    setTimeout(() => setShowReward(false), 3000)
  }

  const getStepStatus = (stepIndex: number) => {
    if (stepIndex === 0) return gameState.hasCompass ? 'completed' : 'available'
    if (stepIndex === 1) return gameState.hasMap ? 'completed' : (gameState.hasCompass ? 'available' : 'locked')
    if (stepIndex === 2) return gameState.hasKey ? 'completed' : (gameState.hasMap ? 'available' : 'locked')
    if (stepIndex === 3) return gameState.hasTreasure ? 'completed' : (gameState.hasKey ? 'available' : 'locked')
    return 'locked'
  }

  return (
    <section id="adventure" className="adventure">
      <div className="adventure-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          The Meme Hunter's Journey
        </motion.h2>
        
        <motion.p 
          className="section-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Embark on an epic quest through the digital wilderness, facing challenges that test your meme knowledge and internet wisdom.
        </motion.p>

        <div className="adventure-steps">
          {adventureSteps.map((step, index) => {
            const Icon = step.icon
            const status = getStepStatus(index)
            
            return (
              <motion.div
                key={index}
                className={`adventure-step ${status}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="step-header">
                  <div className="step-icon">
                    <Icon />
                  </div>
                  <div className="step-number">{index + 1}</div>
                </div>
                
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                  
                  <div className="step-challenge">
                    <h4>Challenge:</h4>
                    <p>{step.challenge}</p>
                  </div>
                  
                  <div className="step-reward">
                    <h4>Reward:</h4>
                    <p>{step.reward}</p>
                  </div>
                  
                  {status === 'available' && (
                    <motion.button
                      className="complete-button"
                      onClick={() => handleStepComplete(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Complete Challenge
                    </motion.button>
                  )}
                  
                  {status === 'completed' && (
                    <div className="completed-badge">
                      <Star />
                      <span>Completed!</span>
                    </div>
                  )}
                  
                  {status === 'locked' && (
                    <div className="locked-badge">
                      <Eye />
                      <span>Locked</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {showReward && (
          <motion.div
            className="reward-notification"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Star className="reward-icon" />
            <span>Challenge Completed! New equipment unlocked!</span>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Adventure
