import React from 'react';
import MoodAnalyzer from '../components/MoodAnalyzer';
import { Link } from 'react-router-dom';
import './MoodAnalyzerPage.css';

const MoodAnalyzerPage = () => {
  return (
    <div className="mood-analyzer-page">
      <div className="container">
        <Link to="/" className="back-button">
          &larr; Back to Home
        </Link>
        <h1>Daily Mood Tracker</h1>
        <MoodAnalyzer />
      </div>
    </div>
  );
};

export default MoodAnalyzerPage;
