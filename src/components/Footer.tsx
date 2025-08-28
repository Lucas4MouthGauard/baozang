import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Twitter, Github, Globe, Mail, Shield, Zap, Star, Crown } from 'lucide-react'
import './Footer.css'

const Footer: React.FC = () => {
  const handleMemeHunterClick = () => {
    // 目前按钮功能不可跳转，显示提示信息
    alert('$MemeHunter token coming soon! 🚀\n\nThis is a placeholder for future functionality.\nStay tuned for updates!')
  }

  const handleTwitterClick = () => {
    window.open('https://x.com/MemeHunter_dev', '_blank')
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Meme Hunter Adventure</h3>
          <p>Embark on an epic journey through the digital realm to discover the legendary meme treasure. Become a master of internet culture and viral content.</p>
        </div>

        <div className="footer-section">
          <h4>Adventure Features</h4>
          <ul>
            <li>Character Selection System</li>
            <li>Interactive Challenges</li>
            <li>Experience & Leveling</li>
            <li>Achievement System</li>
            <li>Story-driven Gameplay</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hunter's Tools</h4>
          <ul>
            <li>Meme Compass</li>
            <li>Viral Map</li>
            <li>Mystery Key</li>
            <li>Legendary Treasure</li>
            <li>Cultural Knowledge</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#hero">Begin Hunt</a></li>
            <li><a href="#adventure">Adventure</a></li>
            <li><a href="#challenges">Challenges</a></li>
            <li><a href="#treasure">Treasure</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect & Support</h4>
          <div className="social-links">
            <motion.a
              href="https://x.com/MemeHunter_dev"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link twitter"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTwitterClick}
            >
              <Twitter />
              <span>@MemeHunter_dev</span>
            </motion.a>
            
            <motion.button
              className="social-link memehunter-token"
              onClick={handleMemeHunterClick}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Crown />
              <span>$MemeHunter</span>
            </motion.button>
            
            <motion.a
              href="https://github.com/Lucas4MouthGauard/baozang"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link github"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github />
              <span>GitHub</span>
            </motion.a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <p>&copy; 2024 Meme Hunter Adventure. All rights reserved.</p>
            <p>Built with ❤️ for the meme community</p>
          </div>
          
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      {/* 浮动爱心动画 */}
      <div className="floating-hearts">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-heart"
            initial={{ opacity: 0, y: 100 }}
            animate={{ 
              opacity: [0, 1, 0], 
              y: [100, -100, -200],
              x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50]
            }}
            transition={{ 
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut"
            }}
          >
            <Heart />
          </motion.div>
        ))}
      </div>
    </footer>
  )
}

export default Footer
