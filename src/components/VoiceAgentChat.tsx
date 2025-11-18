import React, { useState, useRef } from 'react';
import { startLiveAgent } from '../utils/liveApiAgent';

interface VoiceAgentChatProps {
  position?: 'fixed' | 'inline';
}

const VoiceAgentChat: React.FC<VoiceAgentChatProps> = ({ position = 'fixed' }) => {
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'listening' | 'responding'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const sessionRef = useRef<unknown>(null);

  const handleStart = async () => {
    setIsConnecting(true);
    setError(null);
    setActive(true);
    
    try {
      // Request microphone permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      sessionRef.current = await startLiveAgent({
        onStatus: (s) => setStatus(s),
        onAudioLevel: (level) => setAudioLevel(level),
      });
      setIsConnecting(false);
    } catch (err) {
      console.error('Voice agent error:', err);
      setStatus('idle');
      setActive(false);
      setIsConnecting(false);
      
      const errorMessage = (err as Error).message;
      setError(errorMessage);
      
      // Auto-clear error after 5 seconds
      setTimeout(() => setError(null), 5000);
    }
  };

  const handleStop = () => {
    const session = sessionRef.current as { disconnect?: () => void };
    if (session && typeof session.disconnect === 'function') {
      session.disconnect();
      setStatus('idle');
      setActive(false);
      setError(null);
      setAudioLevel(0);
    }
  };

  const getStatusDisplay = () => {
    if (isConnecting) return 'Connecting...';
    if (status === 'listening') return '🎤 Listening...';
    if (status === 'responding') return '🗣️ Responding...';
    return 'Ready';
  };

  const getAudioIndicator = () => {
    if (status === 'responding') {
      return (
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-orange-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      );
    }
    
    if (status === 'listening' && audioLevel > 0.01) {
      const intensity = Math.min(audioLevel * 10, 1);
      return (
        <div className="flex items-center gap-1">
          <div 
            className="w-2 h-6 bg-green-500 rounded-full transition-all duration-100"
            style={{ height: `${Math.max(8, intensity * 24)}px` }}
          ></div>
          <div 
            className="w-2 h-6 bg-green-400 rounded-full transition-all duration-100"
            style={{ height: `${Math.max(8, intensity * 20)}px` }}
          ></div>
          <div 
            className="w-2 h-6 bg-green-300 rounded-full transition-all duration-100"
            style={{ height: `${Math.max(8, intensity * 16)}px` }}
          ></div>
        </div>
      );
    }
    
    return null;
  };

  const containerClass = position === 'fixed' 
    ? "fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2"
    : "flex flex-col items-center gap-2";

  return (
    <div className={containerClass}>
      {error && (
        <div className="px-4 py-2 rounded bg-red-500/90 text-white text-sm max-w-xs">
          {error}
        </div>
      )}
      
      {!active ? (
        <button
          onClick={handleStart}
          disabled={isConnecting}
          className={`px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold shadow-lg transition-all ${
            isConnecting 
              ? 'opacity-50 cursor-not-allowed' 
              : 'hover:scale-105 hover:shadow-xl'
          }`}
        >
          {isConnecting ? 'Connecting...' : 'Talk to my bot'}
        </button>
      ) : (
        <div className={`flex flex-col gap-2 ${position === 'fixed' ? 'items-end' : 'items-center'}`}>
          <div className="px-4 py-2 rounded bg-black/80 text-white border border-yellow-400 min-w-[120px] text-center flex items-center justify-center gap-2">
            <span>{getStatusDisplay()}</span>
            {getAudioIndicator()}
          </div>
          <button
            onClick={handleStop}
            className="px-4 py-2 rounded-full bg-red-500 text-white font-bold shadow hover:bg-red-600 transition-colors"
          >
            Stop
          </button>
        </div>
      )}
    </div>
  );
};

export default VoiceAgentChat; 