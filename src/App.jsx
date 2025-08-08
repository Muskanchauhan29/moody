import { useEffect, useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import Chat from './components/Chat';
import MoodAnalyzerPage from './pages/MoodAnalyzerPage';
import MeditationPage from './pages/MeditationPage';
import MeditationContent from './pages/MeditationContent';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Array of emojis to float around - expanded with more music and mood-related emojis
const emojis = [
  // Smileys & Emotion
  '😊', '😃', '😄', '😁', '😆', 
  '😅', '😂', '🤣', '😍', '🥰',
  '😘', '😋', '😙', '😚', '😜',
  '😝', '😛', '😳', '😩', '😨',
  '😱', '😭', '😢', '😥', '😰',
  '😠', '😡', '😤', '😫', '😐',
  
  // Music & Entertainment
  '🎵', '🎶', '🎷', '🎸', '🎹',
  '🎺', '🎻', '🎼', '🎤', '🎧',
  '🎳', '🎲', '🎮', '🎯', '🎱',
  '🎰', '🎭', '🎬', '🎨', '🎩',
  
  // Objects
  '✨', '⭐', '🌟', '🌠', '💫',
  '🌝', '🌞', '🌈', '🎉', '🎊',
  '🎎', '🎍', '🎏', '🎒', '🎓',
  
  // Nature
  '🌻', '🌼', '🌸', '🌹', '🌺',
  '🌾', '🌿', '🍀', '🍁', '🍃',
  '🍅', '🍆', '🍇', '🍈', '🍉',
  
  // Activity
  '🏀', '🏁', '🏃', '🏄', '🏆',
  '🏈', '🏉', '🏊', '🏋', '🏌',
  
  // Symbols
  '❤️', '💛', '💚', '💙', '💜',
  '💖', '💕', '💗', '💓', '💞',
  '💘', '💝', '💟', '💯', '👍',
  '👎', '👌', '👏', '👊', '👋'
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="logo">Moody</div>
        
        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About Us</a>
          <a href="#contact" className="nav-link">Contact Us</a>
          <div className="auth-buttons">
            <button className="login-btn">Login</button>
            <button className="signup-btn">Sign Up</button>
          </div>
        </div>
        
        <button 
          className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

function AppContent() {
  const [showChat, setShowChat] = useState(() => {
    // Initialize from localStorage if available
    const saved = localStorage.getItem('chatVisible');
    return saved === 'true';
  });
  // Using the provided Gemini API key
  const [apiKey] = useState('AIzaSyBJ28oCDobuBPTAEFvQ-Ig4PaP4iVl_II8');
  // Using gemini-pro model for chat
  const chatButtonRef = useRef(null);
  useEffect(() => {
    // Create floating emojis
    const container = document.querySelector('.emoji-container');
    if (!container) return;
    
    // Clear any existing emojis
    container.innerHTML = '';
    
    // Create more emojis for better coverage
    const emojiCount = window.innerWidth < 768 ? 50 : 100; // More emojis for a richer background
    
    for (let i = 0; i < emojiCount; i++) {
      const emojiElement = document.createElement('div');
      emojiElement.className = 'floating-emoji';
      emojiElement.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      
      // Random position (including more negative values to go off-screen)
      const startX = Math.random() * 140 - 20; // -20% to 120%
      const startY = Math.random() * 140 - 20; // -20% to 120%
      
      // Random animation properties
      const duration = 30 + Math.random() * 60; // 30-90 seconds
      const delay = Math.random() * 15; // 0-15 second delay
      const size = 14 + Math.random() * 30; // 14-44px
      const opacity = 0.3 + Math.random() * 0.6; // 0.3-0.9
      
      // Set styles
      emojiElement.style.left = `${startX}%`;
      emojiElement.style.top = `${startY}%`;
      emojiElement.style.fontSize = `${size}px`;
      emojiElement.style.opacity = opacity;
      emojiElement.style.animation = `float ${duration}s linear ${delay}s infinite`;
      
      // Random movement range (more dynamic)
      const randomX = (Math.random() * 300 - 150) * (window.innerWidth / 1200); // Scale with viewport
      const randomY = (Math.random() * 300 - 150) * (window.innerHeight / 800); // Scale with viewport
      
      emojiElement.style.setProperty('--random-x', `${randomX}px`);
      emojiElement.style.setProperty('--random-y', `${randomY}px`);
      
      // Random rotation
      const rotation = Math.random() * 30 - 15; // -15 to 15 degrees
      emojiElement.style.setProperty('--rotation', `${rotation}deg`);
      
      container.appendChild(emojiElement);
    }
    
    // Handle window resize
    const handleResize = () => {
      const emojiElements = document.querySelectorAll('.floating-emoji');
      emojiElements.forEach(emoji => {
        const randomX = (Math.random() * 300 - 150) * (window.innerWidth / 1200);
        const randomY = (Math.random() * 300 - 150) * (window.innerHeight / 800);
        emoji.style.setProperty('--random-x', `${randomX}px`);
        emoji.style.setProperty('--random-y', `${randomY}px`);
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      // Cleanup
      window.removeEventListener('resize', handleResize);
      container.innerHTML = '';
    };
  }, []);

  // Toggle chat visibility
  const toggleChat = () => {
    const newState = !showChat;
    setShowChat(newState);
    localStorage.setItem('chatVisible', newState);
  };

  // Close chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatButtonRef.current && !chatButtonRef.current.contains(event.target) && 
          showChat && !event.target.closest('.chat-container')) {
        setShowChat(false);
        localStorage.setItem('chatVisible', false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showChat]);

  return (
    <div className="app">
      <Navbar />
      <div className="emoji-container"></div>
      
      {/* Chat Button */}
      <button 
        ref={chatButtonRef}
        className="chat-button" 
        onClick={toggleChat}
        aria-label="Open chat"
      >
        {showChat ? '✕' : '💬'}
      </button>
      
      {/* Chat Component */}
      {showChat && (
        <Chat 
          apiKey={apiKey} 
          onClose={() => {
            setShowChat(false);
            localStorage.setItem('chatVisible', false);
          }} 
        />
      )}
      <div className="content">
        <h1>Welcome to <span className="gradient-text">Moody</span></h1>
        <p className="tagline">Your personal emotion analysis and mood companion</p>
        <p className="description">Analyze emotions in your chats and discover content that matches your mood.</p>
        <Link to="/login" className="cta-button" style={{ textDecoration: 'none' }}>
          Get Started
          <span className="arrow">→</span>
        </Link>
      </div>
      <div className="features">
        <Link to="/mood-analyzer" className="feature mood-analyzer-card" style={{ textDecoration: 'none' }}>
          <div className="feature-icon">📅</div>
          <h3>Mood Tracker</h3>
          <p>Track your daily mood and emotions</p>
        </Link>
        <div className="feature" onClick={toggleChat} style={{ cursor: 'pointer' }}>
          <div className="feature-icon">💬</div>
          <h3>Chat Emotions Analyzer</h3>
          <p>Analyze emotions in your conversations in real-time</p>
        </div>
        <Link to="/meditation" className="feature" style={{ textDecoration: 'none' }}>
          <div className="feature-icon">🧘</div>
          <h3>Meditation & Yoga</h3>
          <p>Guided sessions tailored to your current mood</p>
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/mood-analyzer" element={<MoodAnalyzerPage />} />
        <Route path="/meditation" element={<MeditationPage />} />
        <Route path="/meditation/:id" element={<MeditationContent />} />
      </Routes>
    </Router>
  );
}

export default App
