import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import './MeditationContent.css';

// Array of emojis to float around
const emojis = [
  '😊', '😌', '🧘', '🌿', '🌸', '🌞', '🌼', '🌙', '✨', '🍃',
  '🌻', '🌺', '🌷', '🌱', '🌾', '🌞', '🌝', '🌍', '☮️', '💫',
  '🙏', '☯️', '🌊', '🌬️', '🔥', '💧', '🌎', '🌻', '🌺', '🌼'
];

const meditationContent = {
  'happy-meditation': {
    title: 'Joyful Flow',
    mood: 'Happy',
    emoji: '😊',
    color: '#4CAF50',
    duration: '15 min',
    description: 'Celebrate your happiness with this uplifting yoga sequence that enhances positive energy and gratitude.',
    videoId: 'ZbtVVYBLCug',
    steps: [
      { 
        title: 'Sun Salutations', 
        duration: '3 min', 
        description: 'Start with 3 rounds of sun salutations to energize your body.',
        videoId: 'ZbtVVYBLCug',
        videoStart: 10
      },
      { 
        title: 'Warrior Poses', 
        duration: '4 min', 
        description: 'Flow through warrior I, II, and III to build strength and confidence.',
        videoId: 'ZbtVVYBLCug',
        videoStart: 120
      },
      { 
        title: 'Backbends', 
        duration: '3 min', 
        description: 'Open your heart with gentle backbends like camel and bridge pose.',
        videoId: 'ZbtVVYBLCug',
        videoStart: 240
      },
      { 
        title: 'Balancing Poses', 
        duration: '3 min', 
        description: 'Practice tree pose and dancer pose to improve focus and balance.',
        videoId: 'ZbtVVYBLCug',
        videoStart: 360
      },
      { 
        title: 'Gratitude Meditation', 
        duration: '2 min', 
        description: 'Close with a gratitude meditation to amplify positive feelings.',
        videoId: 'ZbtVVYBLCug',
        videoStart: 480
      },
    ],
    tips: [
      'Smile throughout your practice to enhance the joyful energy.',
      'Play uplifting music to complement your practice.',
      'Dedicate your practice to someone or something you\'re grateful for.'
    ]
  },
  'sad-meditation': {
    title: 'Comforting Practice',
    mood: 'Sad',
    emoji: '😔',
    color: '#2196F3',
    duration: '20 min',
    description: 'Gentle movements and breathing exercises to lift your spirits and bring comfort.',
    videoId: 'inpok4MKVLM',
    steps: [
      { 
        title: 'Seated Meditation', 
        duration: '3 min', 
        description: 'Begin with a comfortable seated position and focus on your breath.',
        videoId: 'inpok4MKVLM',
        videoStart: 0
      },
      { 
        title: 'Gentle Forward Folds', 
        duration: '4 min', 
        description: 'Release tension with seated forward folds and gentle twists.',
        videoId: 'inpok4MKVLM',
        videoStart: 180
      },
      { 
        title: 'Supported Backbends', 
        duration: '3 min', 
        description: 'Use props to support your back in gentle backbends.',
        videoId: 'inpok4MKVLM',
        videoStart: 420
      },
      { 
        title: 'Legs Up the Wall', 
        duration: '5 min', 
        description: 'Rest with your legs up the wall to calm your nervous system.',
        videoId: 'inpok4MKVLM',
        videoStart: 600
      },
      { 
        title: 'Loving-Kindness Meditation', 
        duration: '5 min', 
        description: 'Close with a loving-kindness meditation.',
        videoId: 'inpok4MKVLM',
        videoStart: 900
      },
    ],
    tips: [
      'Be gentle with yourself and don\'t push too hard.',
      'Use props like blankets and blocks for extra support.',
      'Remember that it\'s okay to feel what you\'re feeling.'
    ]
  },
  'angry-meditation': {
    title: 'Calming Sequence',
    mood: 'Angry',
    emoji: '😠',
    color: '#F44336',
    duration: '25 min',
    description: 'Release tension and find your center with these calming poses and breathwork.',
    videoId: 'EwQkfoKxRvo',
    steps: [
      { 
        title: 'Deep Breathing', 
        duration: '5 min', 
        description: 'Begin with deep belly breathing to calm the nervous system.',
        videoId: 'EwQkfoKxRvo',
        videoStart: 30
      },
      { 
        title: 'Grounding Poses', 
        duration: '6 min', 
        description: 'Practice grounding poses like mountain and chair pose to feel more centered.',
        videoId: 'EwQkfoKxRvo',
        videoStart: 150
      },
      { 
        title: 'Hip Openers', 
        duration: '6 min', 
        description: 'Release stored tension with hip-opening poses like pigeon and lizard pose.',
        videoId: 'EwQkfoKxRvo',
        videoStart: 270
      },
      { 
        title: 'Twists', 
        duration: '5 min', 
        description: 'Detoxify and release with gentle spinal twists.',
        videoId: 'EwQkfoKxRvo',
        videoStart: 390
      },
      { 
        title: 'Final Relaxation', 
        duration: '3 min', 
        description: 'End with a calming savasana to integrate the practice.',
        videoId: 'EwQkfoKxRvo',
        videoStart: 480
      },
    ],
    tips: [
      'Focus on exhaling longer than inhaling to activate the relaxation response.',
      'Use your breath to release tension with each exhale.',
      'Visualize releasing anger with each movement.'
    ]
  },
  'neutral-meditation': {
    title: 'Balanced Practice',
    mood: 'Neutral',
    emoji: '😐',
    color: '#9C27B0',
    duration: '20 min',
    description: 'Maintain your equilibrium with this well-rounded yoga sequence for balance and focus.',
    videoId: 'v7AYKMP6rOE',
    steps: [
      { 
        title: 'Centering Breath', 
        duration: '3 min', 
        description: 'Begin with equal ratio breathing to find your center.',
        videoId: 'v7AYKMP6rOE',
        videoStart: 20
      },
      { 
        title: 'Balancing Poses', 
        duration: '5 min', 
        description: 'Practice balancing poses to improve focus and stability.',
        videoId: 'v7AYKMP6rOE',
        videoStart: 120
      },
      { 
        title: 'Gentle Flow', 
        duration: '6 min', 
        description: 'Move through a gentle vinyasa flow to connect breath with movement.',
        videoId: 'v7AYKMP6rOE',
        videoStart: 240
      },
      { 
        title: 'Hip & Shoulder Openers', 
        duration: '4 min', 
        description: 'Release tension in the hips and shoulders with targeted stretches.',
        videoId: 'v7AYKMP6rOE',
        videoStart: 360
      },
      { 
        title: 'Guided Meditation', 
        duration: '2 min', 
        description: 'Close with a short meditation on balance and presence.',
        videoId: 'v7AYKMP6rOE',
        videoStart: 480
      },
    ],
    tips: [
      'Maintain steady, even breathing throughout your practice.',
      'Focus on alignment and proper form in each pose.',
      'Listen to your body and modify as needed.'
    ]
  },
  'anxious-meditation': {
    title: 'Grounding Meditation',
    mood: 'Anxious',
    emoji: '😰',
    color: '#FF9800',
    duration: '15 min',
    description: 'Ease anxiety with grounding techniques and gentle movements to bring you back to the present.',
    videoId: 'z6X5oEIg6Ak',
    steps: [
      { 
        title: '5-4-3-2-1 Grounding', 
        duration: '3 min', 
        description: 'Use your senses to ground yourself in the present moment.',
        videoId: 'z6X5oEIg6Ak',
        videoStart: 15
      },
      { 
        title: 'Seated Forward Fold', 
        duration: '3 min', 
        description: 'Calm the nervous system with a gentle forward fold.',
        videoId: 'z6X5oEIg6Ak',
        videoStart: 90
      },
      { 
        title: 'Child\'s Pose', 
        duration: '3 min', 
        description: 'Find comfort and safety in child\'s pose with deep breathing.',
        videoId: 'z6X5oEIg6Ak',
        videoStart: 180
      },
      { 
        title: 'Legs Up the Wall', 
        duration: '4 min', 
        description: 'Rest with your legs elevated to calm the nervous system.',
        videoId: 'z6X5oEIg6Ak',
        videoStart: 270
      },
      { 
        title: 'Guided Relaxation', 
        duration: '2 min', 
        description: 'End with a body scan meditation to release tension.',
        videoId: 'z6X5oEIg6Ak',
        videoStart: 360
      },
    ],
    tips: [
      'Focus on extending your exhales to activate the relaxation response.',
      'Keep your eyes closed to turn inward and reduce stimulation.',
      'Use props like blankets and bolsters for extra support and comfort.'
    ]
  }
};

const MeditationContent = () => {
  const { id } = useParams();
  const [content, setContent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [videoKey, setVideoKey] = useState(0); // To force re-render of iframe
  const emojiContainerRef = useRef(null);
  
  // Create floating emojis effect
  useEffect(() => {
    const container = emojiContainerRef.current;
    if (!container) return;
    
    // Clear any existing emojis
    container.innerHTML = '';
    
    // Create emojis for background
    const emojiCount = window.innerWidth < 768 ? 15 : 30;
    
    for (let i = 0; i < emojiCount; i++) {
      const emojiElement = document.createElement('div');
      emojiElement.className = 'floating-emoji';
      emojiElement.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      
      // Random position (including more negative values to go off-screen)
      const startX = Math.random() * 120 - 10; // -10% to 110%
      const startY = Math.random() * 120 - 10; // -10% to 110%
      
      // Random animation properties
      const duration = 30 + Math.random() * 60; // 30-90 seconds
      const delay = Math.random() * 15; // 0-15 second delay
      const size = 14 + Math.random() * 30; // 14-44px
      const opacity = 0.1 + Math.random() * 0.4; // 0.1-0.5
      
      // Set styles
      emojiElement.style.left = `${startX}%`;
      emojiElement.style.top = `${startY}%`;
      emojiElement.style.fontSize = `${size}px`;
      emojiElement.style.opacity = opacity;
      emojiElement.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
      
      // Random movement range (more dynamic)
      const randomX = (Math.random() * 200 - 100) * (window.innerWidth / 1200);
      const randomY = (Math.random() * 200 - 100) * (window.innerHeight / 800);
      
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
        const randomX = (Math.random() * 200 - 100) * (window.innerWidth / 1200);
        const randomY = (Math.random() * 200 - 100) * (window.innerHeight / 800);
        emoji.style.setProperty('--random-x', `${randomX}px`);
        emoji.style.setProperty('--random-y', `${randomY}px`);
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      // Cleanup
      window.removeEventListener('resize', handleResize);
      if (container) container.innerHTML = '';
    };
  }, [content?.mood]); // Re-run when mood changes
  
  useEffect(() => {
    // Reset state when content changes
    setContent(meditationContent[id] || null);
    setIsPlaying(false);
    setCurrentStep(0);
  }, [id]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextStep = () => {
    if (content && currentStep < content.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setVideoKey(prev => prev + 1); // Force iframe reload
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setVideoKey(prev => prev + 1); // Force iframe reload
    }
  };
  
  const handleStepClick = (index) => {
    setCurrentStep(index);
    setVideoKey(prev => prev + 1); // Force iframe reload
  };

  if (!content) {
    return (
      <div className="meditation-content not-found">
        <h2>Content not found</h2>
        <Link to="/meditation" className="back-link">
          &larr; Back to Meditation
        </Link>
      </div>
    );
  }

  return (
    <div className="meditation-content" style={{ '--accent-color': content.color }}>
      <div className="emoji-container" ref={emojiContainerRef}></div>
      <div className="content-header">
        <Link to="/meditation" className="back-link">
          &larr; Back to Meditation
        </Link>
        <div className="mood-tag" style={{ backgroundColor: content.color }}>
          {content.mood}
        </div>
      </div>
      
      <div className="content-main">
        <div className="content-info">
          <h1>{content.title} <span className="emoji">{content.emoji}</span></h1>
          <p className="description">{content.description}</p>
          
          <div className="duration">
            <span>⏱️ {content.duration}</span>
          </div>
          
          {/* Video Player */}
          <div className="video-container">
            <iframe
              key={videoKey}
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${content.steps[currentStep]?.videoId || content.videoId}?start=${content.steps[currentStep]?.videoStart || 0}&autoplay=0&rel=0`}
              title="Yoga and Meditation Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="current-step">
            <h3>{content.steps[currentStep].title}</h3>
            <p>{content.steps[currentStep].description}</p>
            <div className="step-timer">
              <span>{content.steps[currentStep].duration}</span>
            </div>
          </div>
          
          <div className="controls">
            <button 
              className="control-button" 
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              ⏮️ Previous
            </button>
            <button 
              className="play-button" 
              onClick={togglePlay}
              style={{ backgroundColor: content.color }}
            >
              {isPlaying ? '⏸ Pause' : '▶️ Play'}
            </button>
            <button 
              className="control-button"
              onClick={nextStep}
              disabled={currentStep === content.steps.length - 1}
            >
              Next ⏭️
            </button>
          </div>
          
          <div className="progress-container">
            <div 
              className="progress-bar" 
              style={{ 
                width: `${((currentStep + 1) / content.steps.length) * 100}%`,
                backgroundColor: content.color
              }}
            ></div>
            <div className="step-indicators">
              {content.steps.map((_, index) => (
                <div 
                  key={index}
                  className={`step-dot ${index <= currentStep ? 'active' : ''}`}
                  style={index <= currentStep ? { backgroundColor: content.color } : {}}
                  onClick={() => setCurrentStep(index)}
                ></div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="content-tips">
          <h3>Tips for this practice:</h3>
          <ul>
            {content.tips.map((tip, index) => (
              <li key={index}>
                <span className="tip-icon" style={{ color: content.color }}>•</span>
                {tip}
              </li>
            ))}
          </ul>
          
          <div className="all-steps">
            <h3>Full Sequence:</h3>
            <ol>
              {content.steps.map((step, index) => (
                <li 
                  key={index} 
                  className={index === currentStep ? 'active' : ''}
                  onClick={() => setCurrentStep(index)}
                >
                  <span className="step-title">{step.title}</span>
                  <span className="step-duration">{step.duration}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeditationContent;
