import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Zap, Target, Star, CheckCircle, XCircle, Timer, Trophy } from 'lucide-react'
import { GameState } from '../App'
import './Challenges.css'

interface ChallengesProps {
  gameState: GameState
  updateGameState: (updates: Partial<GameState>) => void
}

interface Challenge {
  id: number
  title: string
  description: string
  type: 'quiz' | 'puzzle' | 'timing' | 'creative'
  difficulty: 'easy' | 'medium' | 'hard'
  completed: boolean
  question?: string
  options?: string[]
  correctAnswer?: number
  timeLimit?: number
}

const Challenges: React.FC<ChallengesProps> = ({ gameState, updateGameState }) => {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null)
  const [showChallenge, setShowChallenge] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [challengeResult, setChallengeResult] = useState<'success' | 'fail' | null>(null)

  const challenges: Challenge[] = [
    {
      id: 1,
      title: "Meme Origins Quiz",
      description: "Test your knowledge of classic meme origins and evolution.",
      type: 'quiz',
      difficulty: 'easy',
      completed: false,
      question: "Which meme format originated from a 2007 YouTube video?",
      options: ["Doge", "Nyan Cat", "Rickroll", "Pepe"],
      correctAnswer: 2
    },
    {
      id: 2,
      title: "Viral Pattern Recognition",
      description: "Identify the pattern that makes content go viral.",
      type: 'puzzle',
      difficulty: 'medium',
      completed: false,
      question: "What's the common element in these viral memes: Grumpy Cat, Success Kid, Bad Luck Brian?",
      options: ["Animals", "Emotions", "Relatability", "Humor"],
      correctAnswer: 2
    },
    {
      id: 3,
      title: "Speed Meme Creation",
      description: "Create a meme caption under time pressure.",
      type: 'timing',
      difficulty: 'hard',
      completed: false,
      timeLimit: 30
    },
    {
      id: 4,
      title: "Cultural Reference Mastery",
      description: "Connect memes to their cultural and historical contexts.",
      type: 'quiz',
      difficulty: 'hard',
      completed: false,
      question: "The 'This is fine' meme represents what cultural phenomenon?",
      options: ["Optimism", "Denial", "Acceptance", "Resilience"],
      correctAnswer: 1
    },
    {
      id: 5,
      title: "Meme Evolution Puzzle",
      description: "Understand how memes transform and adapt over time.",
      type: 'puzzle',
      difficulty: 'medium',
      completed: false,
      question: "What drives meme evolution in the digital age?",
      options: ["Technology", "Creativity", "Community", "All of the above"],
      correctAnswer: 3
    }
  ]

  const startChallenge = (challenge: Challenge) => {
    setCurrentChallenge(challenge)
    setShowChallenge(true)
    setSelectedAnswer(null)
    setChallengeResult(null)
    
    if (challenge.timeLimit) {
      setTimeLeft(challenge.timeLimit)
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            handleChallengeComplete(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleChallengeComplete = (success: boolean) => {
    setChallengeResult(success ? 'success' : 'fail')
    
    if (success && currentChallenge) {
      const updatedChallenges = challenges.map(c => 
        c.id === currentChallenge.id ? { ...c, completed: true } : c
      )
      updateGameState({ 
        challengesCompleted: gameState.challengesCompleted + 1 
      })
    }
    
    setTimeout(() => {
      setShowChallenge(false)
      setCurrentChallenge(null)
      setChallengeResult(null)
    }, 2000)
  }

  const submitAnswer = () => {
    if (selectedAnswer === null || !currentChallenge) return
    
    const isCorrect = selectedAnswer === currentChallenge.correctAnswer
    handleChallengeComplete(isCorrect)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#4ade80'
      case 'medium': return '#fbbf24'
      case 'hard': return '#f87171'
      default: return '#6b7280'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return <Brain />
      case 'puzzle': return <Target />
      case 'timing': return <Timer />
      case 'creative': return <Zap />
      default: return <Star />
    }
  }

  return (
    <section id="challenges" className="challenges">
      <div className="challenges-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Meme Hunter Trials
        </motion.h2>
        
        <motion.p 
          className="section-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Prove your worth as a true meme hunter by completing these challenging trials.
        </motion.p>

        <div className="challenges-grid">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              className={`challenge-card ${challenge.completed ? 'completed' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="challenge-header">
                <div className="challenge-type">
                  {getTypeIcon(challenge.type)}
                </div>
                <div 
                  className="difficulty-badge"
                  style={{ backgroundColor: getDifficultyColor(challenge.difficulty) }}
                >
                  {challenge.difficulty}
                </div>
              </div>
              
              <h3 className="challenge-title">{challenge.title}</h3>
              <p className="challenge-description">{challenge.description}</p>
              
              {challenge.completed ? (
                <div className="completed-badge">
                  <CheckCircle />
                  <span>Completed!</span>
                </div>
              ) : (
                <motion.button
                  className="start-challenge-btn"
                  onClick={() => startChallenge(challenge)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Challenge
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        <div className="progress-summary">
          <h3>Challenge Progress</h3>
          <div className="progress-bar">
            <motion.div 
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${(gameState.challengesCompleted / gameState.totalChallenges) * 100}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <span>{gameState.challengesCompleted} / {gameState.totalChallenges} Completed</span>
        </div>

        <AnimatePresence>
          {showChallenge && currentChallenge && (
            <motion.div
              className="challenge-modal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h3>{currentChallenge.title}</h3>
                  {currentChallenge.timeLimit && (
                    <div className="timer">
                      <Timer />
                      <span>{timeLeft}s</span>
                    </div>
                  )}
                </div>
                
                <div className="modal-body">
                  {currentChallenge.question && (
                    <div className="question">
                      <p>{currentChallenge.question}</p>
                      {currentChallenge.options && (
                        <div className="options">
                          {currentChallenge.options.map((option, index) => (
                            <button
                              key={index}
                              className={`option ${selectedAnswer === index ? 'selected' : ''}`}
                              onClick={() => handleAnswerSelect(index)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  
                  {currentChallenge.type === 'timing' && (
                    <div className="timing-challenge">
                      <p>Create a funny caption for this meme in {currentChallenge.timeLimit} seconds!</p>
                      <textarea 
                        placeholder="Type your caption here..."
                        className="caption-input"
                      />
                    </div>
                  )}
                </div>
                
                <div className="modal-footer">
                  {currentChallenge.type === 'quiz' && (
                    <button
                      className="submit-btn"
                      onClick={submitAnswer}
                      disabled={selectedAnswer === null}
                    >
                      Submit Answer
                    </button>
                  )}
                  
                  {currentChallenge.type === 'timing' && (
                    <button
                      className="submit-btn"
                      onClick={() => handleChallengeComplete(true)}
                    >
                      Submit Caption
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {challengeResult && (
          <motion.div
            className={`result-notification ${challengeResult}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
          >
            {challengeResult === 'success' ? (
              <>
                <CheckCircle />
                <span>Challenge Completed Successfully!</span>
              </>
            ) : (
              <>
                <XCircle />
                <span>Challenge Failed! Try Again!</span>
              </>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Challenges
