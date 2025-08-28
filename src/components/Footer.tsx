import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Github, Twitter, Mail, Star } from 'lucide-react'
import './Footer.css'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-section">
            <h3>Meme Hunter Adventure</h3>
            <p>Embark on an epic quest to become the ultimate meme hunter and discover legendary treasures in the digital realm.</p>
            <div className="social-links">
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github />
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter />
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail />
              </motion.a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Adventure Features</h4>
            <ul>
              <li>Digital Wilderness Exploration</li>
              <li>Viral Challenge Trials</li>
              <li>Meme Knowledge Quests</li>
              <li>Legendary Treasure Hunt</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Hunter's Tools</h4>
            <ul>
              <li>Meme Compass</li>
              <li>Viral Map</li>
              <li>Mystery Key</li>
              <li>Legendary Treasure</li>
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
        </motion.div>
        
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Meme Hunter Adventure. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="floating-hearts"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5
            }}
          >
            <Heart />
          </motion.div>
        ))}
      </motion.div>
    </footer>
  )
}

export default Footer
