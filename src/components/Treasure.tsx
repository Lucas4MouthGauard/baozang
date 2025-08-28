import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Star, Sparkles, Crown, Gift, Zap, Heart, Target } from 'lucide-react'
import { GameState } from '../App'
import './Treasure.css'

interface TreasureProps {
  gameState: GameState
  updateGameState: (updates: Partial<GameState>) => void
}

const Treasure: React.FC<TreasureProps> = ({ gameState, updateGameState }) => {
  const [showTreasure, setShowTreasure] = useState(false)
  const [treasureUnlocked, setTreasureUnlocked] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [currentAchievement, setCurrentAchievement] = useState(0)

  const achievements = [
    "Master Meme Hunter",
    "Viral Content Creator",
    "Digital Culture Expert",
    "Internet Wisdom Keeper",
    "Legendary Treasure Finder"
  ]

  useEffect(() => {
    if (gameState.hasCompass && gameState.hasMap && gameState.hasKey && gameState.challengesCompleted >= 3) {
      setShowTreasure(true)
    }
  }, [gameState])

  const unlockTreasure = () => {
    setTreasureUnlocked(true)
    updateGameState({ hasTreasure: true })
    setShowConfetti(true)
    
    setTimeout(() => {
      setShowConfetti(false)
    }, 5000)
  }

  const canUnlockTreasure = () => {
    return gameState.hasCompass && gameState.hasMap && gameState.hasKey && gameState.challengesCompleted >= 3
  }

  const getProgressPercentage = () => {
    const totalItems = 4
    const completedItems = [gameState.hasCompass, gameState.hasMap, gameState.hasKey, gameState.hasTreasure].filter(Boolean).length
    return (completedItems / totalItems) * 100
  }

  return (
    <section id="treasure" className="treasure">
      <div className="treasure-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          The Legendary Meme Treasure
        </motion.h2>
        
        <motion.p 
          className="section-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          You've proven yourself worthy. Now claim your ultimate reward and become a legendary meme hunter!
        </motion.p>

        <div className="treasure-progress">
          <h3>Treasure Progress</h3>
          <div className="progress-container">
            <div className="progress-bar">
              <motion.div 
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage()}%` }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </div>
            <span className="progress-text">{Math.round(getProgressPercentage())}% Complete</span>
          </div>
          
          <div className="requirements-grid">
            <div className={`requirement ${gameState.hasCompass ? 'completed' : ''}`}>
              <Compass />
              <span>Meme Compass</span>
              {gameState.hasCompass && <CheckCircle />}
            </div>
            <div className={`requirement ${gameState.hasMap ? 'completed' : ''}`}>
              <Target />
              <span>Viral Map</span>
              {gameState.hasMap && <CheckCircle />}
            </div>
            <div className={`requirement ${gameState.hasKey ? 'completed' : ''}`}>
              <Gift />
              <span>Mystery Key</span>
              {gameState.hasKey && <CheckCircle />}
            </div>
            <div className={`requirement ${gameState.hasTreasure ? 'completed' : ''}`}>
              <Trophy />
              <span>Legendary Treasure</span>
              {gameState.hasTreasure && <CheckCircle />}
            </div>
          </div>
        </div>

        {showTreasure && !treasureUnlocked && (
          <motion.div 
            className="treasure-chamber"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="chamber-content">
              <motion.div 
                className="treasure-chest"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Trophy className="chest-icon" />
              </motion.div>
              
              <h3>The Sacred Vault</h3>
              <p>You have gathered all the required artifacts. The legendary meme treasure awaits!</p>
              
              <motion.button
                className="unlock-button"
                onClick={unlockTreasure}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Unlock Treasure
              </motion.button>
            </div>
          </motion.div>
        )}

        {treasureUnlocked && (
          <motion.div 
            className="treasure-revealed"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="treasure-content">
              <motion.div 
                className="treasure-icon"
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown />
              </motion.div>
              
              <h2>Congratulations!</h2>
              <p>You have successfully unlocked the legendary meme treasure!</p>
              
              <div className="achievements">
                <h3>Your Achievements</h3>
                <div className="achievement-list">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      className="achievement-item"
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <Star />
                      <span>{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="final-stats">
                <h3>Final Stats</h3>
                <div className="stats-grid">
                  <div className="stat">
                    <Zap />
                    <span>Challenges Completed</span>
                    <strong>{gameState.challengesCompleted}/{gameState.totalChallenges}</strong>
                  </div>
                  <div className="stat">
                    <Heart />
                    <span>Equipment Collected</span>
                    <strong>4/4</strong>
                  </div>
                  <div className="stat">
                    <Target />
                    <span>Adventure Progress</span>
                    <strong>100%</strong>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {!showTreasure && (
          <motion.div 
            className="treasure-locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="locked-content">
              <Target className="locked-icon" />
              <h3>Treasure Chamber Locked</h3>
              <p>Complete more challenges and collect all required artifacts to unlock the legendary treasure.</p>
              
              <div className="missing-requirements">
                <h4>Still Need:</h4>
                <ul>
                  {!gameState.hasCompass && <li>Meme Compass</li>}
                  {!gameState.hasMap && <li>Viral Map</li>}
                  {!gameState.hasKey && <li>Mystery Key</li>}
                  {gameState.challengesCompleted < 3 && <li>Complete at least 3 challenges</li>}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {showConfetti && (
            <div className="confetti-container">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="confetti"
                  style={{
                    left: `${Math.random() * 100}%`,
                    backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)]
                  }}
                  initial={{ y: -100, rotate: 0 }}
                  animate={{ 
                    y: window.innerHeight + 100, 
                    rotate: 360,
                    x: Math.random() * 200 - 100
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

const CheckCircle = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22,4 12,14.01 9,11.01"/>
  </svg>
)

export default Treasure
