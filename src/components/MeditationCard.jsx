import React from 'react';
import { Link } from 'react-router-dom';
import './MeditationCard.css';

const MeditationCard = ({ mood, title, description, duration, color, emoji, to }) => {
  return (
    <Link to={to} className="meditation-card" style={{ '--card-color': color }}>
      <div className="card-content">
        <div className="card-emoji">{emoji}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-duration">
          <span>⏱️ {duration}</span>
        </div>
      </div>
      <div className="card-footer">
        <span className="mood-tag">{mood}</span>
        <span className="start-button">Start →</span>
      </div>
    </Link>
  );
};

export default MeditationCard;
