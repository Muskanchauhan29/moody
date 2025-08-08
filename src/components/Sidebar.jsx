import React from 'react';
import './Sidebar.css';

const Sidebar = ({ 
  chatSessions, 
  activeSessionId, 
  onNewChat, 
  onSelectSession,
  onDeleteSession
}) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn" onClick={onNewChat}>
          <span>+</span> New chat
        </button>
      </div>
      
      <div className="chat-history">
        <div className="history-header">Chat History</div>
        <div className="chat-list">
          {chatSessions.map((session) => (
            <div 
              key={session.id} 
              className={`chat-item ${session.id === activeSessionId ? 'active' : ''}`}
              onClick={() => onSelectSession(session.id)}
            >
              <span className="chat-icon">💬</span>
              <span className="chat-title">
                {session.title || 'New Chat'}
              </span>
              <button 
                className="delete-chat"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteSession(session.id);
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
