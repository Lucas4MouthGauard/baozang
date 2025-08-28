import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Zap, Target, Star, CheckCircle, XCircle, Timer, Trophy, Crown, Heart, Shield, Sword } from 'lucide-react'
import { GameState } from '../App'
import './Challenges.css'

interface ChallengesProps {
  gameState: GameState
  updateGameState: (updates: Partial<GameState>) => void
  onChallengeComplete: (challengeId: string, difficulty: 'easy' | 'medium' | 'hard') => void
}

interface Challenge {
  id: string
  title: string
  description: string
  type: 'quiz' | 'puzzle' | 'timing' | 'creative' | 'battle'
  difficulty: 'easy' | 'medium' | 'hard'
  completed: boolean
  question?: string
  options?: string[]
  correctAnswer?: number
  timeLimit?: number
  expReward: number
  storyContext: string
  hints: string[]
  specialReward?: string
}

const Challenges: React.FC<ChallengesProps> = ({ gameState, updateGameState, onChallengeComplete }) => {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null)
  const [showChallenge, setShowChallenge] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [challengeResult, setChallengeResult] = useState<'success' | 'fail' | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [currentHint, setCurrentHint] = useState(0)

  const challenges: Challenge[] = [
    {
      id: 'meme-origins',
      title: "Meme Origins Quiz",
      description: "Test your knowledge of classic meme origins and evolution. This challenge will test your understanding of internet culture history.",
      type: 'quiz',
      difficulty: 'easy',
      completed: false,
      question: "Which meme format originated from a 2007 YouTube video and became one of the most famous internet phenomena?",
      options: ["Doge", "Nyan Cat", "Rickroll", "Pepe the Frog"],
      correctAnswer: 2,
      expReward: 15,
      storyContext: "The ancient scrolls speak of a legendary video that changed the internet forever. Only those who understand its origins can proceed.",
      hints: ["This meme involves unexpected content", "It's named after a famous musician", "The video was uploaded in 2007"]
    },
    {
      id: 'viral-patterns',
      title: "Viral Pattern Recognition",
      description: "Identify the pattern that makes content go viral. This is a test of your analytical skills and cultural understanding.",
      type: 'puzzle',
      difficulty: 'medium',
      completed: false,
      question: "What's the common element in these viral memes: Grumpy Cat, Success Kid, Bad Luck Brian, and Distracted Boyfriend?",
      options: ["Animals", "Emotions", "Relatability", "Humor"],
      correctAnswer: 2,
      expReward: 25,
      storyContext: "The Algorithm Council has hidden a pattern in the chaos. Your analytical mind must decipher it to unlock the next chamber.",
      hints: ["Think about human experiences", "What connects these memes emotionally?", "Consider universal feelings"]
    },
    {
      id: 'speed-creation',
      title: "Speed Meme Creation",
      description: "Create a meme caption under time pressure. This challenge tests your creativity and quick thinking.",
      type: 'timing',
      difficulty: 'hard',
      completed: false,
      timeLimit: 45,
      expReward: 40,
      storyContext: "The Viral Storm approaches! You must create compelling content before the digital winds carry it away.",
      hints: ["Be authentic", "Think about current trends", "Use humor effectively"]
    },
    {
      id: 'cultural-mastery',
      title: "Cultural Reference Mastery",
      description: "Connect memes to their cultural and historical contexts. This is the ultimate test of your internet wisdom.",
      type: 'quiz',
      difficulty: 'hard',
      completed: false,
      question: "The 'This is fine' meme represents what cultural phenomenon that became especially relevant during the 2020s?",
      options: ["Optimism", "Denial", "Acceptance", "Resilience"],
      correctAnswer: 1,
      expReward: 35,
      storyContext: "Deep in the Cultural Labyrinth, ancient knowledge awaits. Only those who understand the deeper meanings can proceed.",
      hints: ["Think about how people cope with difficult situations", "Consider the context of the 2020s", "What does the dog's behavior represent?"]
    },
    {
      id: 'evolution-puzzle',
      title: "Meme Evolution Puzzle",
      description: "Understand how memes transform and adapt over time. This puzzle reveals the secrets of digital evolution.",
      type: 'puzzle',
      difficulty: 'medium',
      completed: false,
      question: "What drives meme evolution in the digital age, and how do they spread across different platforms?",
      options: ["Technology", "Creativity", "Community", "All of the above"],
      correctAnswer: 3,
      expReward: 30,
      storyContext: "The Evolution Chamber holds the secrets of how memes adapt and survive. Your wisdom will guide you through.",
      hints: ["Consider multiple factors", "Think about social media", "Remember human nature"]
    },
    {
      id: 'battle-royale',
      title: "Meme Battle Royale",
      description: "Face off against other meme hunters in a creative battle. Create the most viral content to win!",
      type: 'battle',
      difficulty: 'hard',
      completed: false,
      expReward: 50,
      storyContext: "The Battle Arena awaits! Only the strongest meme hunter can claim the ultimate prize and prove their worth.",
      hints: ["Be original", "Think about your audience", "Use trending formats wisely"]
    }
  ]

  const startChallenge = (challenge: Challenge) => {
    setCurrentChallenge(challenge)
    setShowChallenge(true)
    setSelectedAnswer(null)
    setChallengeResult(null)
    setShowHint(false)
    setCurrentHint(0)
    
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
      onChallengeComplete(currentChallenge.id, currentChallenge.difficulty)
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

  const showNextHint = () => {
    if (currentChallenge && currentHint < currentChallenge.hints.length - 1) {
      setCurrentHint(currentHint + 1)
    }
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
      case 'battle': return <Sword />
      default: return <Star />
    }
  }

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return <Shield />
      case 'medium': return <Heart />
      case 'hard': return <Crown />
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
          Prove your worth as a true meme hunter by completing these legendary trials. Each challenge will test different aspects of your meme mastery.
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
                  {getDifficultyIcon(challenge.difficulty)}
                  <span>{challenge.difficulty}</span>
                </div>
              </div>
              
              <h3 className="challenge-title">{challenge.title}</h3>
              <p className="challenge-description">{challenge.description}</p>
              
              <div className="challenge-rewards">
                <div className="exp-reward">
                  <Star />
                  <span>+{challenge.expReward} XP</span>
                </div>
                {challenge.specialReward && (
                  <div className="special-reward">
                    <Trophy />
                    <span>{challenge.specialReward}</span>
                  </div>
                )}
              </div>
              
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
          
          <div className="achievement-preview">
            <h4>Recent Achievements</h4>
            <div className="achievement-list">
              {gameState.achievements.slice(-3).map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Trophy />
                  <span>{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>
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
                  <div className="challenge-meta">
                    {currentChallenge.timeLimit && (
                      <div className="timer">
                        <Timer />
                        <span>{timeLeft}s</span>
                      </div>
                    )}
                    <div className="exp-reward-display">
                      <Star />
                      <span>+{currentChallenge.expReward} XP</span>
                    </div>
                  </div>
                </div>
                
                <div className="story-context">
                  <p>{currentChallenge.storyContext}</p>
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
                  
                  {currentChallenge.type === 'battle' && (
                    <div className="battle-challenge">
                      <p>Create the most viral meme to defeat your opponents!</p>
                      <div className="battle-options">
                        <button className="battle-option">Use Classic Format</button>
                        <button className="battle-option">Create New Format</button>
                        <button className="battle-option">Trending Topic</button>
                      </div>
                    </div>
                  )}
                  
                  <div className="hint-system">
                    <button 
                      className="hint-button"
                      onClick={() => setShowHint(!showHint)}
                    >
                      💡 Need a hint?
                    </button>
                    {showHint && currentChallenge.hints[currentHint] && (
                      <div className="hint-content">
                        <p>{currentChallenge.hints[currentHint]}</p>
                        {currentChallenge.hints.length > 1 && (
                          <button 
                            className="next-hint-btn"
                            onClick={showNextHint}
                            disabled={currentHint >= currentChallenge.hints.length - 1}
                          >
                            Next Hint ({currentHint + 1}/{currentChallenge.hints.length})
                          </button>
                        )}
                      </div>
                    )}
                  </div>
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
                  
                  {currentChallenge.type === 'battle' && (
                    <button
                      className="submit-btn"
                      onClick={() => handleChallengeComplete(true)}
                    >
                      Launch Attack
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
