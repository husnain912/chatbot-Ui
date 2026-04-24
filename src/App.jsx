import { useState, useRef, useEffect, useCallback } from 'react';
import './index.css';

// ── Config ────────────────────────────────────────────────────
const N8N_CHAT_NODE_URL = 'https://vmi3182494.contaboserver.net/webhook/9f3019e8-5392-4da0-9065-aea3ff1e3113/chat';
const N8N_EMAIL_WEBHOOK = 'https://vmi3182494.contaboserver.net/webhook/email';
const getTime = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

// ── Voice Recognition Hook ────────────────────────────────────
function useVoiceInput(onResult) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const toggleListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onstart = () => {
        console.log('Voice recognition started');
        setIsListening(true);
      };

      recognition.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          alert('Microphone permission denied. Please allow it in browser settings.');
        } else if (event.error === 'no-speech') {
          console.log('No speech detected.');
        } else {
          alert(`Speech recognition error: ${event.error}`);
        }
      };

      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        console.log('Transcript received:', transcript);
        onResult(transcript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Error starting recognition:', err);
      setIsListening(false);
    }
  }, [isListening, onResult]);

  return { isListening, toggleListening };
}

// ── SVG Icon Library ──────────────────────────────────────────
const Icon = {
  Logo: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
    </svg>
  ),
  Home: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Chat: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    </svg>
  ),
  Sheets: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>
    </svg>
  ),
  Email: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  Settings: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  ),
  History: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  Sparkle: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
  Attach: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/>
    </svg>
  ),
  Brain: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2A2.5 2.5 0 017 4.5v.5H5.5A3.5 3.5 0 002 8.5a3.5 3.5 0 002.7 3.4A3 3 0 007 15h.5a3 3 0 005 0H13a3 3 0 002.3-3.1A3.5 3.5 0 0018 5h-1.5v-.5A2.5 2.5 0 0014 2h-4.5z"/>
    </svg>
  ),
  Image: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>
  ),
  Research: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
    </svg>
  ),
  Mic: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  MicOff: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6"/><path d="M17 16.95A7 7 0 015 12v-2m14 0v2a7 7 0 01-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
    </svg>
  ),
  Bot: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/>
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Wrench: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  DollarSign: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Zap: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  BarChart: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  Menu: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  Grid: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  ),
  SendMail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
};

// ── Robot SVG Illustration ─────────────────────────────────────
function RobotIllustration({ size = 130 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <rect x="30" y="65" width="70" height="52" rx="14" fill="url(#bodyGrad)" />
      {/* Head */}
      <rect x="35" y="22" width="60" height="50" rx="16" fill="url(#headGrad)" />
      {/* Antenna */}
      <rect x="62" y="10" width="6" height="16" rx="3" fill="#c7d2fe" />
      <circle cx="65" cy="8" r="5" fill="url(#antGrad)" />
      {/* Eyes */}
      <rect x="46" y="38" width="14" height="10" rx="5" fill="#1e1b4b" />
      <rect x="70" y="38" width="14" height="10" rx="5" fill="#1e1b4b" />
      <circle cx="52" cy="42" r="3" fill="url(#eyeGrad)" />
      <circle cx="76" cy="42" r="3" fill="url(#eyeGrad)" />
      {/* Mouth */}
      <rect x="50" y="58" width="30" height="6" rx="3" fill="#c7d2fe" />
      {/* Chest panel */}
      <rect x="42" y="78" width="46" height="28" rx="10" fill="rgba(255,255,255,0.12)" />
      <circle cx="55" cy="92" r="6" fill="url(#pulseGrad)" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="75" cy="92" r="6" fill="url(#pulseGrad2)" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="2s" begin="0.5s" repeatCount="indefinite"/>
      </circle>
      {/* Arms */}
      <rect x="8" y="68" width="20" height="36" rx="10" fill="url(#armGrad)" />
      <rect x="102" y="68" width="20" height="36" rx="10" fill="url(#armGrad)" />
      {/* Feet */}
      <rect x="38" y="113" width="22" height="12" rx="6" fill="url(#footGrad)" />
      <rect x="70" y="113" width="22" height="12" rx="6" fill="url(#footGrad)" />
      <defs>
        <linearGradient id="bodyGrad" x1="30" y1="65" x2="100" y2="117" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8"/><stop offset="1" stopColor="#6366f1"/>
        </linearGradient>
        <linearGradient id="headGrad" x1="35" y1="22" x2="95" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e0e7ff"/><stop offset="1" stopColor="#c7d2fe"/>
        </linearGradient>
        <linearGradient id="antGrad" x1="60" y1="3" x2="70" y2="13" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a78bfa"/><stop offset="1" stopColor="#6366f1"/>
        </linearGradient>
        <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
          <stop stopColor="#a5f3fc"/><stop offset="1" stopColor="#06b6d4"/>
        </radialGradient>
        <radialGradient id="pulseGrad" cx="50%" cy="50%" r="50%">
          <stop stopColor="#6ee7b7"/><stop offset="1" stopColor="#10b981"/>
        </radialGradient>
        <radialGradient id="pulseGrad2" cx="50%" cy="50%" r="50%">
          <stop stopColor="#fde68a"/><stop offset="1" stopColor="#f59e0b"/>
        </radialGradient>
        <linearGradient id="armGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#a5b4fc"/><stop offset="1" stopColor="#818cf8"/>
        </linearGradient>
        <linearGradient id="footGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#6366f1"/><stop offset="1" stopColor="#4f46e5"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// ── Quick Action Chips data ────────────────────────────────────

const QUICK_CHIPS = [
  { label: 'Book Repair', icon: <Icon.Wrench /> },
  { label: 'Buy Device', icon: <Icon.Phone /> },
  { label: 'Trade-In', icon: <Icon.DollarSign /> },
  { label: 'Find Us', icon: <Icon.MapPin /> },
  { label: 'Warranty', icon: <Icon.Shield /> },
  { label: 'Troubleshoot', icon: <Icon.Zap /> },
];

// ── Shared Input Shell ────────────────────────────────────────
function InputShell({ value, onChange, onSend, placeholder = "Initiate a query or send a command to the AI..." }) {
  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(value); } };
  
  const handleVoiceResult = useCallback((transcript) => {
    onChange(transcript);
  }, [onChange]);

  const { isListening, toggleListening } = useVoiceInput(handleVoiceResult);

  return (
    <div className="input-shell">
      <div className="pro-banner">
        <div className="pro-banner-left">
          <Icon.Grid />
          Unlock more with Pro Plan
        </div>
        <button className="pro-badge-btn">Upgrade Now</button>
      </div>
      <div className="input-row">
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKey}
          placeholder={isListening ? 'Listening... speak now' : placeholder}
        />
        <div className="input-actions">
          <button
            className={`input-icon-btn mic-btn ${isListening ? 'mic-active' : ''}`}
            onClick={toggleListening}
            aria-label={isListening ? 'Stop recording' : 'Start voice input'}
            title={isListening ? 'Stop recording' : 'Voice input'}
          >
            {isListening ? <Icon.MicOff /> : <Icon.Mic />}
          </button>
          <button className="send-btn" onClick={() => onSend(value)} aria-label="Send">
            <Icon.Send />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Home View ─────────────────────────────────────────────────
function HomeView({ input, setInput, onSend }) {
  return (
    <div className="home-view anim-up">
      <div className="home-hero">
        <h1 className="home-title anim-up">
          Hi there, Ready to<br />
          <span className="gradient-text">Achieve Great Things?</span>
        </h1>

        <div className="robot-scene anim-up anim-up-delay-1">
          <div className="bubble-left">
            <span className="bubble-dot" />
            Need a device repaired?
          </div>
          <div className="bubble-right">
            <span className="bubble-dot" />
            Check live inventory
          </div>
          <div className="robot-svg-wrap">
            <RobotIllustration size={130} />
          </div>
        </div>

        <div className="anim-up anim-up-delay-2" style={{ width: '100%', maxWidth: 740 }}>
          <InputShell value={input} onChange={setInput} onSend={onSend} />
        </div>

        <div className="quick-chips-row anim-up anim-up-delay-3">
          {QUICK_CHIPS.map(c => (
            <button key={c.label} className="quick-chip" onClick={() => onSend(`I want to know about ${c.label}`)}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Chat View ─────────────────────────────────────────────────
function ChatView({ messages, input, setInput, onSend, loading, scrollRef }) {
  return (
    <div className="chat-view">
      <div className="chat-messages-area">
        {messages.map((m, i) => (
          <div key={i} className={`msg-row ${m.role === 'user' ? 'user' : ''}`} style={{ animationDelay: `${i * 0.03}s` }}>
            <div className={`msg-avatar ${m.role === 'user' ? 'user-avatar' : ''}`}>
              {m.role === 'user' ? <Icon.User /> : <Icon.Bot />}
            </div>
            <div className="msg-body">
              <div className="msg-name">{m.role === 'user' ? 'You' : 'Alex AI'}</div>
              <div className="msg-bubble">{m.text}</div>
              {m.time && <div className="msg-time">{m.time}</div>}
            </div>
          </div>
        ))}
        {loading && (
          <div className="msg-row">
            <div className="msg-avatar"><Icon.Bot /></div>
            <div className="msg-body">
              <div className="msg-name">Alex AI</div>
              <div className="typing-bubble">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>
      <div className="chat-input-footer">
        <InputShell value={input} onChange={setInput} onSend={onSend} placeholder="Ask anything..." />
      </div>
    </div>
  );
}

// ── Dashboard View ────────────────────────────────────────────
function DashboardView({ onStartChat }) {
  const cards = [
    { title: 'Repair Hub', desc: 'Automate repair bookings and track device status in real-time via Google Sheets.', icon: <Icon.Wrench />, type: 'repair' },
    { title: 'Smart Store', desc: 'Browse live inventory, manage stock levels, and generate invoices instantly.', icon: <Icon.Phone />, type: 'buy' },
    { title: 'Valuation Engine', desc: 'Provide instant trade-in quotes for used devices based on market pricing.', icon: <Icon.DollarSign />, type: 'sell' },
  ];
  return (
    <div className="dashboard-view anim-up">
      <div className="page-header">
        <h2>Business Dashboard</h2>
        <p>Welcome back. Here's your Fonetech AI overview.</p>
      </div>

      <div className="stats-row">
        {[{ label: 'Leads Today', val: '42', delta: '+12%' }, { label: 'Repairs Done', val: '128', delta: '+8%' }, { label: 'Revenue', val: '$9.4k', delta: '+5%' }, { label: 'Active Tickets', val: '17', delta: '' }].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}{s.delta && <span>{s.delta}</span>}</div>
          </div>
        ))}
      </div>

      <div className="ai-status-card" style={{ marginBottom: 28 }}>
        <div className="ai-status-icon"><Icon.Bot /></div>
        <div className="ai-status-text">
          <h3>Alex AI is Online &amp; Synchronized</h3>
          <p>Neural network connected · Google Sheets live · All systems operational</p>
        </div>
      </div>

      <div className="cards-grid">
        {cards.map(c => (
          <div key={c.title} className="card" onClick={() => onStartChat(c.type)}>
            <div className="card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Sheet Manager ─────────────────────────────────────────────
function SheetManager({ sheets, onUpdateUrl }) {
  const [activeSheet, setActiveSheet] = useState('inventory');
  const [showConfig, setShowConfig] = useState(false);
  return (
    <div className="sheets-view anim-up">
      <div className="page-header">
        <h2>Live Sheets</h2>
        <p>Connect and view your Google Sheets data in real-time.</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div className="tabs-row">
          {Object.keys(sheets).map(s => (
            <button key={s} className={`tab-btn ${activeSheet === s ? 'active' : ''}`} onClick={() => setActiveSheet(s)}>
              {s}
            </button>
          ))}
        </div>
        <button className="action-chip" onClick={() => setShowConfig(!showConfig)}>
          <Icon.Settings /> Configure URLs
        </button>
      </div>

      {showConfig && (
        <div className="config-card">
          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: 14 }}>
            Paste direct Google Sheet links (must be set to "Anyone with link can edit").
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {Object.keys(sheets).map(s => (
              <div key={s}>
                <label>{s}</label>
                <input className="config-input" placeholder={`https://docs.google.com/…`} value={sheets[s]} onChange={e => onUpdateUrl(s, e.target.value)} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="iframe-container">
        {sheets[activeSheet] ? (
          <iframe src={sheets[activeSheet].replace('/edit', '/edit?rm=minimal')} style={{ width: '100%', height: '100%', border: 'none' }} title="Google Sheet" />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-dim)', flexDirection: 'column', gap: 12 }}>
            <Icon.Sheets />
            <p>Configure the URL above to view this sheet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Email Engine ──────────────────────────────────────────────
function EmailEngine({ onSend }) {
  const [to, setTo] = useState('');
  const [sub, setSub] = useState('');
  const [body, setBody] = useState('');
  return (
    <div className="email-view anim-up">
      <div className="page-header" style={{ maxWidth: 700, width: '100%' }}>
        <h2>Email Broadcast Engine</h2>
        <p>Send targeted communications to your clients directly.</p>
      </div>
      <div className="email-card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          <div className="email-field-group">
            <label>Recipient</label>
            <input className="email-input" placeholder="client@email.com" value={to} onChange={e => setTo(e.target.value)} />
          </div>
          <div className="email-field-group">
            <label>Subject</label>
            <input className="email-input" placeholder="Repair Status Update" value={sub} onChange={e => setSub(e.target.value)} />
          </div>
        </div>
        <div className="email-field-group">
          <label>Message</label>
          <textarea className="email-input email-textarea" placeholder="Dear Client, your repair is ready..." value={body} onChange={e => setBody(e.target.value)} />
        </div>
        <button className="send-email-btn" onClick={() => onSend(to, sub, body)}>
          <Icon.SendMail />
          Send Email
        </button>
      </div>
    </div>
  );
}

function SettingsView({ emailUrl, onUpdateEmailUrl }) {
  return (
    <div className="settings-view anim-up">
      <div className="page-header">
        <h2>Settings & Profile</h2>
        <p>Manage your account preferences and connection settings.</p>
      </div>

      <div className="settings-grid">
        <section className="settings-section">
          <h3 className="section-title"><Icon.Email /> Webhook Configuration</h3>
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-label">
                <span>Email Webhook URL</span>
                <p>The n8n endpoint responsible for sending emails.</p>
              </div>
              <input 
                className="config-input" 
                style={{ width: '100%', maxWidth: '400px' }} 
                value={emailUrl} 
                onChange={e => onUpdateEmailUrl(e.target.value)} 
                placeholder="https://..."
              />
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="section-title"><Icon.User /> My Profile</h3>
          <div className="profile-card">
            <div className="profile-avatar-large">FT</div>
            <div className="profile-info">
              <h4>Umer Shaheen</h4>
              <p>Pro Member Since March 2024</p>
              <button className="text-btn">Edit Profile</button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="section-title"><Icon.Zap /> Account Preferences</h3>
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-label">
                <span>Display Language</span>
                <p>Choose your preferred interface language.</p>
              </div>
              <select className="config-input" style={{ width: 'auto' }}>
                <option>English (US)</option>
                <option>Urdu</option>
                <option>Spanish</option>
              </select>
            </div>
            <div className="setting-item">
              <div className="setting-label">
                <span>Dark Mode</span>
                <p>Toggle system theme.</p>
              </div>
              <div className="toggle-switch active" />
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h3 className="section-title"><Icon.Shield /> Security</h3>
          <div className="settings-list">
            <div className="setting-item">
              <div className="setting-label">
                <span>Two-Factor Authentication</span>
                <p>Add an extra layer of security to your account.</p>
              </div>
              <button className="action-chip">Enable</button>
            </div>
            <div className="setting-item">
              <div className="setting-label">
                <span>Change Password</span>
                <p>Regularly update your password for safety.</p>
              </div>
              <button className="text-btn">Update</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ── Nav config ────────────────────────────────────────────────
const NAV = [
  { id: 'home', label: 'Home', icon: <Icon.Home /> },
  { id: 'chat', label: 'AI Chat', icon: <Icon.Chat /> },
  { id: 'dashboard', label: 'Dashboard', icon: <Icon.BarChart /> },
  { id: 'sheets', label: 'Live Sheets', icon: <Icon.Sheets /> },
  { id: 'email', label: 'Email Engine', icon: <Icon.Email /> },
];

const BOTTOM_NAV = [
  { id: 'search', label: 'Search', icon: <Icon.Search /> },
  { id: 'history', label: 'History', icon: <Icon.History /> },
  { id: 'settings', label: 'Settings', icon: <Icon.Settings /> },
];

// ── Main App ─────────────────────────────────────────────────
export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [messages, setMessages] = useState([{
    role: 'bot',
    text: "Welcome to Fonetech AI. I'm Alex, your intelligent business assistant connected to your live inventory and repair sheets. How can I help you today?",
    time: getTime()
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sheets, setSheets] = useState({
    inventory: 'https://docs.google.com/spreadsheets/d/1_YOUR_ID/edit',
    repair: '', buy: '', sell: '', faqs: ''
  });
  const [emailWebhook, setEmailWebhook] = useState('https://vmi3182494.contaboserver.net/webhook/email');

  const scrollRef = useRef(null);
  const sessionId = useRef(`session_${Date.now()}`);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || loading) return;
    setMessages(p => [...p, { role: 'user', text: text.trim(), time: getTime() }]);
    setInput('');
    setLoading(true);
    setActiveNav('chat');
    setMobileSidebarOpen(false);

    try {
      const res = await fetch(N8N_CHAT_NODE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'sendMessage', chatInput: text, sessionId: sessionId.current }),
      });
      const data = await res.json();
      const reply = data?.output || data?.text || data?.message || "I've processed your request. Is there anything else I can help with?";
      setMessages(p => [...p, { role: 'bot', text: reply, time: getTime() }]);
    } catch {
      setMessages(p => [...p, { role: 'bot', text: "Connection issue detected. Please check your network and try again.", time: getTime() }]);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const handleSendEmail = async (to, subject, body) => {
    if (!to || !body) return alert('Please fill in the recipient and message.');
    try {
      setLoading(true);
      const res = await fetch(emailWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, body }),
      });
      if (res.ok) {
        alert('Email dispatched successfully! ✅');
      } else {
        const errData = await res.text();
        alert(`Failed to send email. Server responded with: ${res.status}`);
        console.error('Email error:', errData);
      }
    } catch (e) {
      alert('Network error: Could not reach the email webhook. Check if the URL in Settings is correct and active.');
      console.error('Fetch error:', e);
    }
    finally { setLoading(false); }
  };

  const navigate = (id) => { setActiveNav(id); setMobileSidebarOpen(false); };

  return (
    <div className="app-shell">
      {/* Mobile Overlay */}
      <div className={`sidebar-overlay ${mobileSidebarOpen ? 'open' : ''}`} onClick={() => setMobileSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo">
          <Icon.Logo />
        </div>

        <nav className="sidebar-nav">
          {NAV.map(n => (
            <button key={n.id} className={`nav-btn ${activeNav === n.id ? 'active' : ''}`} onClick={() => navigate(n.id)} aria-label={n.label}>
              {n.icon}
              <span className="tooltip">{n.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-divider" />

        <div className="sidebar-footer">
          {BOTTOM_NAV.map(n => (
            <button key={n.id} className={`nav-btn ${activeNav === n.id ? 'active' : ''}`} onClick={() => navigate(n.id)} aria-label={n.label}>
              {n.icon}
              <span className="tooltip">{n.label}</span>
            </button>
          ))}
          <div className="status-dot" title="n8n Core Online" />
        </div>
      </aside>

      {/* Main Stage */}
      <div className="main-stage">
        {/* Top Header */}
        <header className="top-header">
          <div className="header-left">
            <button className="mobile-menu-btn" onClick={() => setMobileSidebarOpen(true)} aria-label="Open menu">
              <Icon.Menu />
            </button>
            <button className="model-select-btn">
              <Icon.Sparkle />
              <span>Fonetech AI 2.0 Pro</span>
              <span className="chevron"><Icon.ChevronDown /></span>
            </button>
          </div>

          <div className="header-center">Fonetech AI</div>

          <div className="header-right">
            <button className="icon-btn" aria-label="Search"><Icon.Search /></button>
            <button className="upgrade-btn">
              <Icon.Sparkle />
              <span>Upgrade</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-content">
          {activeNav === 'home' && (
            <HomeView input={input} setInput={setInput} onSend={sendMessage} />
          )}
          {activeNav === 'chat' && (
            <ChatView messages={messages} input={input} setInput={setInput} onSend={sendMessage} loading={loading} scrollRef={scrollRef} />
          )}
          {activeNav === 'dashboard' && (
            <DashboardView onStartChat={(type) => sendMessage(`I want to talk about ${type}`)} />
          )}
          {activeNav === 'sheets' && (
            <SheetManager sheets={sheets} onUpdateUrl={(k, v) => setSheets(p => ({ ...p, [k]: v }))} />
          )}
          {activeNav === 'email' && (
            <EmailEngine onSend={handleSendEmail} />
          )}
          {activeNav === 'settings' && (
            <SettingsView emailUrl={emailWebhook} onUpdateEmailUrl={setEmailWebhook} />
          )}
        </div>
      </div>
    </div>
  );
}
