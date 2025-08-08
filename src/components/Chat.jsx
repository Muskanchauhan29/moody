import React, { useState, useEffect, useRef, useCallback } from 'react';
import ChatSession from './ChatSession';
import Sidebar from './Sidebar';
import './Chat.css';

const Chat = ({ apiKey, onClose }) => {
  // System message for the AI
  const systemMessage = {
    role: 'system',
    content: `You are an incredibly positive and supportive AI companion. Your role is to help people feel better and more uplifted. 
    
    Always respond with:
    1. Empathetic understanding of their feelings
    2. Positive reframing of their situation
    3. Encouraging and uplifting message
    4. A helpful suggestion or activity to improve their mood
    
    Keep your response warm, friendly, and conversational. Use emojis to make it more engaging. 
    Always maintain a hopeful and optimistic tone, no matter what the user shares.`
  };

  const [chatSessions, setChatSessions] = useState(() => {
    const savedSessions = localStorage.getItem('chatSessions');
    return savedSessions ? JSON.parse(savedSessions) : [];
  });
  
  const [activeSessionId, setActiveSessionId] = useState(() => {
    return localStorage.getItem('activeSessionId') || null;
  });
  
  const [isNewChat, setIsNewChat] = useState(false);

  // Initialize or load chat sessions
  useEffect(() => {
    const savedSessions = JSON.parse(localStorage.getItem('chatSessions') || '[]');
    
    if (savedSessions.length === 0) {
      startNewChat();
    } else if (!activeSessionId || !savedSessions.some(session => session.id === activeSessionId)) {
      // If no active session or saved session doesn't exist, use the first one
      const newActiveId = savedSessions[0]?.id || null;
      setActiveSessionId(newActiveId);
      localStorage.setItem('activeSessionId', newActiveId);
    }
  }, []);

  // Save chat sessions and active session ID to localStorage whenever they change
  useEffect(() => {
    if (chatSessions.length > 0) {
      localStorage.setItem('chatSessions', JSON.stringify(chatSessions));
      if (activeSessionId) {
        localStorage.setItem('activeSessionId', activeSessionId);
      }
    }
  }, [chatSessions, activeSessionId]);

  // Generate a unique ID for chat sessions
  const generateUniqueId = useCallback(() => {
    return `chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Start a new chat session
  const startNewChat = useCallback(() => {
    const newSessionId = generateUniqueId();
    const newSession = {
      id: newSessionId,
      title: 'New Chat',
      messages: [{ role: 'assistant', content: 'Hello! How can I help you today? 😊' }],
      timestamp: new Date().toISOString()
    };
    
    setChatSessions(prevSessions => [newSession, ...prevSessions]);
    setActiveSessionId(newSessionId);
    localStorage.setItem('activeSessionId', newSessionId);
    setIsNewChat(true);
  }, [generateUniqueId]);

  // Update chat title based on first user message
  const updateChatTitle = useCallback((sessionId, firstMessage) => {
    const newTitle = firstMessage.length > 30 
      ? firstMessage.substring(0, 30) + '...' 
      : firstMessage;
    
    setChatSessions(prev => 
      prev.map(session => 
        session.id === sessionId 
          ? { ...session, title: newTitle }
          : session
      )
    );
  }, []);

  // Handle sending a message with streaming response
  const handleSendMessage = useCallback(async (message, sessionId) => {
    const sessionIndex = chatSessions.findIndex(s => s.id === sessionId);
    if (sessionIndex === -1) return;

    const userMessage = { role: 'user', content: message };
    const updatedSessions = [...chatSessions];
    
    // Add user message to the session
    updatedSessions[sessionIndex] = {
      ...updatedSessions[sessionIndex],
      messages: [...updatedSessions[sessionIndex].messages, userMessage, { role: 'assistant', content: '' }]
    };
    
    // If this is a new chat, update the title
    if (isNewChat && message.trim()) {
      updateChatTitle(sessionId, message);
      setIsNewChat(false);
    }
    
    setChatSessions(updatedSessions);

    try {
      // Call Gemini API (non-streaming)
      // System prompt to make the assistant more positive, playful, and emoji-filled
      const systemPrompt = `You are Moody, a super friendly and positive AI assistant! 😊 Your personality is:
- Always use lots of fun emojis and expressive language! 🎉
- Be super positive and uplifting in every response! 🌟
- Use playful and casual language like a cheerful friend! 👯‍♀️
- Show lots of enthusiasm and energy! ⚡
- Be supportive, kind, and understanding always! 💖
- Keep responses relatively short and engaging! ✨
- Use creative formatting like *emphasis* for extra fun! 🎨
- End messages with relevant emojis! 🎯`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: systemPrompt + "\n\n" + message
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.9,  // Increased for more creativity
            topP: 0.9,
            topK: 50,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_NONE'
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_NONE'
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_NONE'
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_NONE'
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 
        "I'm sorry, I couldn't generate a response. Please try again.";
      
      // Update the chat with the AI's response
      setChatSessions(prevSessions => {
        const newSessions = [...prevSessions];
        const assistantMessageIndex = newSessions[sessionIndex].messages.findIndex(
          msg => msg.role === 'assistant' && msg.content === ''
        );
        
        if (assistantMessageIndex !== -1) {
          newSessions[sessionIndex] = {
            ...newSessions[sessionIndex],
            messages: [
              ...newSessions[sessionIndex].messages.slice(0, assistantMessageIndex),
              { 
                ...newSessions[sessionIndex].messages[assistantMessageIndex], 
                content: aiResponse 
              },
              ...newSessions[sessionIndex].messages.slice(assistantMessageIndex + 1)
            ]
          };
        }
        
        return newSessions;
      });
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      
      // Add error message to the chat
      setChatSessions(prevSessions => {
        const newSessions = [...prevSessions];
        const assistantMessageIndex = newSessions[sessionIndex].messages.findIndex(
          msg => msg.role === 'assistant' && msg.content === ''
        );
        
        if (assistantMessageIndex !== -1) {
          newSessions[sessionIndex] = {
            ...newSessions[sessionIndex],
            messages: [
              ...newSessions[sessionIndex].messages.slice(0, assistantMessageIndex),
              { 
                ...newSessions[sessionIndex].messages[assistantMessageIndex],
                content: "I'm having trouble connecting to the AI service. Please try again later."
              },
              ...newSessions[sessionIndex].messages.slice(assistantMessageIndex + 1)
            ]
          };
        }
        
        return newSessions;
      });
    }
  }, [apiKey, chatSessions, isNewChat, systemMessage, updateChatTitle]);

  // Start a new session
  const startNewSession = useCallback(() => {
    startNewChat();
  }, [startNewChat]);

  // Delete a chat session
  const handleDeleteSession = useCallback((sessionId) => {
    const updatedSessions = chatSessions.filter(session => session.id !== sessionId);
    setChatSessions(updatedSessions);
    
    if (sessionId === activeSessionId) {
      setActiveSessionId(updatedSessions[0]?.id || null);
      if (updatedSessions.length === 0) {
        startNewChat();
      }
    }
  }, [activeSessionId, chatSessions, startNewChat]);

  // Select a session
  const selectSession = useCallback((sessionId) => {
    setActiveSessionId(sessionId);
    setIsNewChat(false);
  }, []);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to bottom when active session changes
  useEffect(() => {
    scrollToBottom();
  }, [activeSessionId, chatSessions]);

  // Get the active session
  const activeSession = chatSessions.find(session => session.id === activeSessionId) || chatSessions[0];

  if (!activeSession) {
    return (
      <div className="chat-interface">
        <div className="no-chat-selected">
          <p>No chat session found. Please create a new chat.</p>
          <button onClick={startNewSession} className="new-chat-btn">
            New Chat
          </button>
        </div>
      </div>
    );
  }

  // Handle click on chat interface to prevent closing when clicking inside
  const handleChatClick = (e) => {
    // Prevent click from bubbling up to parent elements
    e.stopPropagation();
  };

  return (
    <div className="chat-interface" onClick={handleChatClick}>
      <div className="chat-container">
        <Sidebar 
          chatSessions={chatSessions}
          activeSessionId={activeSessionId}
          onNewChat={startNewSession}
          onSelectSession={selectSession}
          onDeleteSession={handleDeleteSession}
        />
        
        <div className="main-chat-area">
          <div className="chat-header">
            <div className="header-left">
              <button className="back-button" onClick={onClose}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Back to Home</span>
              </button>
            </div>
            <h3>Chat with Moddy</h3>
            <button className="close-chat-button" onClick={onClose} aria-label="Close chat">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="chat-messages-container">
            {chatSessions.map(session => (
              <ChatSession
                key={session.id}
                sessionId={session.id}
                messages={session.messages}
                onSendMessage={handleSendMessage}
                isActive={session.id === activeSessionId}
                onActivate={() => selectSession(session.id)}
                onDelete={() => handleDeleteSession(session.id)}
                systemMessage={systemMessage}
                apiKey={apiKey}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
