import React, { useState } from 'react';
import './MoodAnalyzer.css';

const MoodAnalyzer = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [moodData, setMoodData] = useState(() => {
    // Load mood data from localStorage on initial render
    const savedMoodData = localStorage.getItem('moodData');
    return savedMoodData ? JSON.parse(savedMoodData) : {};
  });
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😕', label: 'Average' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😠', label: 'Angry' }
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const handleMoodSelect = (mood) => {
    const dateKey = selectedDate.toDateString();
    const newMoodData = {
      ...moodData,
      [dateKey]: mood
    };
    setMoodData(newMoodData);
    // Save to localStorage whenever mood data changes
    localStorage.setItem('moodData', JSON.stringify(newMoodData));
  };

  const handleRemoveMood = () => {
    const dateKey = selectedDate.toDateString();
    if (moodData[dateKey]) {
      const { [dateKey]: _, ...remainingMoods } = moodData;
      setMoodData(remainingMoods);
      localStorage.setItem('moodData', JSON.stringify(remainingMoods));
    }
  };

  const handleDateClick = (day) => {
    const newDate = new Date(currentYear, currentMonth, day);
    setSelectedDate(newDate);
  };

  const changeMonth = (increment) => {
    let newMonth = currentMonth + increment;
    let newYear = currentYear;
    
    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }
    
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = new Date(currentYear, currentMonth, day).toDateString();
      const hasMood = moodData[dateKey];
      const isSelected = selectedDate.getDate() === day && 
                        selectedDate.getMonth() === currentMonth && 
                        selectedDate.getFullYear() === currentYear;
      
      days.push(
        <div 
          key={day} 
          className={`calendar-day ${isSelected ? 'selected' : ''}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
          {hasMood && (
            <span className="mood-emoji">
              {moods.find(m => m.label === moodData[dateKey])?.emoji}
            </span>
          )}
        </div>
      );
    }

    return (
      <div className="calendar">
        <div className="calendar-header">
          <button onClick={() => changeMonth(-1)}>&lt;</button>
          <h3>{monthNames[currentMonth]} {currentYear}</h3>
          <button onClick={() => changeMonth(1)}>&gt;</button>
        </div>
        <div className="weekdays">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="weekday">{day}</div>
          ))}
        </div>
        <div className="days">{days}</div>
      </div>
    );
  };

  const dateKey = selectedDate.toDateString();
  const currentMood = moodData[dateKey] || 'No mood recorded';
  const currentMoodEmoji = moods.find(m => m.label === currentMood)?.emoji || '';

  return (
    <div className="mood-analyzer">
      <h2>Daily Mood Tracker</h2>
      <div className="mood-layout">
        <div className="calendar-container">
          {renderCalendar()}
          <div className="selected-date">
            <h3>{selectedDate.toDateString()}</h3>
            <div className="current-mood">
              Current Mood: {currentMood} {currentMoodEmoji}
            </div>
          </div>
        </div>
        
        <div className="mood-selection">
          <div className="mood-options">
            <p>How are you feeling today?</p>
            <div className="mood-buttons">
              {moods.map((mood) => (
                <button
                  key={mood.label}
                  className={`mood-button ${currentMood === mood.label ? 'selected' : ''}`}
                  onClick={() => handleMoodSelect(mood.label)}
                  aria-label={mood.label}
                >
                  {mood.emoji}
                </button>
              ))}
            </div>
            {currentMood !== 'No mood recorded' && (
              <button 
                className="remove-mood-button"
                onClick={handleRemoveMood}
                aria-label="Remove mood"
              >
                Remove Mood
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodAnalyzer;
