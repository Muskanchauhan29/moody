import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MeditationCard from '../components/MeditationCard';
import './MeditationPage.css';

const moodCategories = [
  {
    mood: 'happy',
    title: 'Joyful Flow',
    description: 'Celebrate your happiness with this uplifting yoga sequence that enhances positive energy and gratitude.',
    duration: '15 min',
    color: '#4CAF50',
    emoji: '😊',
    content: 'happy-meditation'
  },
  {
    mood: 'sad',
    title: 'Comforting Practice',
    description: 'Gentle movements and breathing exercises to lift your spirits and bring comfort.',
    duration: '20 min',
    color: '#2196F3',
    emoji: '😔',
    content: 'sad-meditation'
  },
  {
    mood: 'angry',
    title: 'Calming Sequence',
    description: 'Release tension and find your center with these calming poses and breathwork.',
    duration: '25 min',
    color: '#F44336',
    emoji: '😠',
    content: 'angry-meditation'
  },
  {
    mood: 'neutral',
    title: 'Balanced Practice',
    description: 'Maintain your equilibrium with this well-rounded yoga sequence for balance and focus.',
    duration: '20 min',
    color: '#9C27B0',
    emoji: '😐',
    content: 'neutral-meditation'
  },
  {
    mood: 'anxious',
    title: 'Grounding Meditation',
    description: 'Ease anxiety with grounding techniques and gentle movements to bring you back to the present.',
    duration: '15 min',
    color: '#FF9800',
    emoji: '😰',
    content: 'anxious-meditation'
  }
];

const MeditationPage = () => {
  const navigate = useNavigate();

  return (
    <div className="meditation-page">
      <div className="container">
        <div className="page-header">
          <Link to="/" className="back-button">
            &larr; Back to Home
          </Link>
          <h1>Mind & Body Wellness</h1>
          <p className="subtitle">Choose a practice that matches your current mood</p>
        </div>
        
        <div className="mood-grid">
          {moodCategories.map((item) => (
            <MeditationCard
              key={item.mood}
              mood={item.mood}
              title={item.title}
              description={item.description}
              duration={item.duration}
              color={item.color}
              emoji={item.emoji}
              to={`/meditation/${item.content}`}
            />
          ))}
        </div>
        
        <div className="info-section">
          <h2>Why Practice Yoga & Meditation?</h2>
          <p>Regular practice can help reduce stress, improve flexibility, and enhance overall well-being. Choose a session that aligns with your current emotional state for the most beneficial experience.</p>
        </div>
      </div>
    </div>
  );
};

export default MeditationPage;
