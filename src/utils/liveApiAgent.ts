import { GoogleGenAI, Modality } from '@google/genai';
import { PROFILE_KNOWLEDGE } from '../assets/profileKnowledge';

// The real API key lives server-side; the browser only ever receives a
// single-use, short-lived ephemeral token minted by /api/live-token.
async function getEphemeralToken(): Promise<string> {
  const response = await fetch('/api/live-token', { method: 'POST' });
  if (!response.ok) {
    throw new Error('Failed to obtain a voice session token from the server.');
  }
  const data = await response.json();
  if (!data.token) {
    throw new Error('Voice session token missing from server response.');
  }
  return data.token;
}

interface LiveSession {
  session: unknown;
  disconnect: () => void;
}

interface AudioProcessor {
  processor: ScriptProcessorNode | null;
  source: MediaStreamAudioSourceNode | null;
  context: AudioContext | null;
  stream: MediaStream | null;
}

export async function startLiveAgent({ 
  onStatus, 
  onAudioLevel 
}: { 
  onStatus: (status: 'idle' | 'listening' | 'responding') => void;
  onAudioLevel?: (level: number) => void;
}): Promise<LiveSession> {
  
  const apiKey = await getEphemeralToken();

  const audioProcessor: AudioProcessor = {
    processor: null,
    source: null,
    context: null,
    stream: null
  };

  let audioPlaybackContext: AudioContext | null = null;
  
  // Audio buffering for sequential playback
  let audioQueue: string[] = [];
  let isPlayingAudio = false;
  let currentAudioSource: AudioBufferSourceNode | null = null;
  let isConnected = false;

  const ai = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: 'v1alpha' } });
  const model = 'gemini-2.5-flash-native-audio-preview-12-2025';
  
  const config = {
    responseModalities: [Modality.AUDIO],
    systemInstruction: `${PROFILE_KNOWLEDGE}

VOICE-SPECIFIC INSTRUCTIONS: You are speaking out loud. Keep answers short (two or three sentences unless asked for more), natural and conversational. Spell out nothing; say numbers naturally.`,
    speechConfig: { 
      voiceConfig: { 
        prebuiltVoiceConfig: { 
          voiceName: "Kore" 
        } 
      } 
    }
  };

  try {
    console.log('Connecting to Google Live API...');
    console.log('API Key present:', !!apiKey);
    console.log('Model:', model);
    console.log('Config:', JSON.stringify(config, null, 2));
    
    onStatus('listening');
    
    // Add connection timeout
    let connectionTimeout: NodeJS.Timeout | null = null;
    let sessionInstance: any = null; // eslint-disable-line @typescript-eslint/no-explicit-any
    
    connectionTimeout = setTimeout(() => {
      console.error('Connection timeout after 30 seconds');
      onStatus('idle');
      if (sessionInstance) {
        try {
          sessionInstance.close();
        } catch (e) {
          console.error('Error closing timed out session:', e);
        }
      }
    }, 30000);
    
    const session = await ai.live.connect({
      model: model,
      callbacks: {
        onopen: function () {
          console.log('✅ Live API connection opened successfully');
          if (connectionTimeout) {
            clearTimeout(connectionTimeout);
            connectionTimeout = null;
          }
          isConnected = true;
          // Session is now available through sessionInstance
          
          // Start audio capture
          startAudioCapture().then(() => {
            console.log('Audio capture started successfully');
            
            // Send initial greeting to start conversation
            setTimeout(() => {
              console.log('Sending initial greeting...');
              try {
                if (sessionInstance) {
                  sessionInstance.sendClientContent({ 
                    turns: [{ 
                      role: "user", 
                      parts: [{ text: "Hello! Please introduce yourself and tell me how you can help." }] 
                    }],
                    turnComplete: true 
                  });
                  console.log('Initial greeting sent');
                }
              } catch (error) {
                console.error('Error sending initial greeting:', error);
              }
            }, 1000);
          }).catch((error) => {
            console.error('Failed to start audio capture:', error);
            onStatus('idle');
          });
        },
        onmessage: function (message: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
          console.log('📨 Received message:', message);
          
          // Handle audio output - queue chunks instead of playing immediately
          if (message.data) {
            console.log('🎵 Received audio chunk, length:', message.data.length);
            audioQueue.push(message.data);
            
            // Start playback if not already playing
            if (!isPlayingAudio) {
              onStatus('responding');
              playQueuedAudio();
            }
          }
          
          // Handle text responses (for debugging)
          if (message.text) {
            console.log('📝 Received text:', message.text);
          }
          
          // Update status based on message type
          if (message.serverContent) {
            if (message.serverContent.turnComplete) {
              console.log('✅ Turn complete - ready for next input');
              // Don't change status here - let audio finish playing first
            }
            if (message.serverContent.modelTurn) {
              console.log('🤖 Model is generating response');
              onStatus('responding');
            }
            if (message.serverContent.interrupted) {
              console.log('⚠️ Generation was interrupted');
              stopCurrentAudio();
              onStatus('listening');
            }
          }
          
          // Handle setup completion
          if (message.setupComplete) {
            console.log('✅ Setup completed');
          }
        },
        onerror: function (e) {
          console.error('❌ Live API error:', e);
          if (connectionTimeout) {
            clearTimeout(connectionTimeout);
            connectionTimeout = null;
          }
          isConnected = false;
          onStatus('idle');
        },
        onclose: function (e) {
          console.log('🔌 Live API connection closed:', e.reason);
          if (connectionTimeout) {
            clearTimeout(connectionTimeout);
            connectionTimeout = null;
          }
          isConnected = false;
          onStatus('idle');
          cleanup();
        },
      },
      config: config,
    });

    // Store the session instance for use in callbacks
    sessionInstance = session;
    console.log('✅ Live API session created, waiting for connection...');

    async function startAudioCapture(): Promise<void> {
      try {
        console.log('🎤 Requesting microphone access...');
        
        // Check if navigator.mediaDevices is available
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('WebRTC is not supported in this browser');
        }
        
        // Request microphone access
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: {
            sampleRate: 16000,
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          } 
        });
        
        console.log('✅ Microphone access granted');
        audioProcessor.stream = stream;
        
        // Create audio context for processing
        audioProcessor.context = new (window.AudioContext || (window as any).webkitAudioContext)({ // eslint-disable-line @typescript-eslint/no-explicit-any
          sampleRate: 16000
        });
        
        // Resume audio context if suspended
        if (audioProcessor.context.state === 'suspended') {
          await audioProcessor.context.resume();
        }
        
        audioProcessor.source = audioProcessor.context.createMediaStreamSource(stream);
        audioProcessor.processor = audioProcessor.context.createScriptProcessor(4096, 1, 1);
        
        audioProcessor.processor.onaudioprocess = (event) => {
          const inputBuffer = event.inputBuffer;
          const inputData = inputBuffer.getChannelData(0);
          
          // Calculate audio level for visual feedback
          let sum = 0;
          for (let i = 0; i < inputData.length; i++) {
            sum += inputData[i] * inputData[i];
          }
          const audioLevel = Math.sqrt(sum / inputData.length);
          if (onAudioLevel) {
            onAudioLevel(audioLevel);
          }
          
          // Just send all audio continuously and let Live API handle voice activity detection
          // Convert float32 to int16 PCM
          const pcmData = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            pcmData[i] = Math.max(-32768, Math.min(32767, inputData[i] * 32768));
          }
          
          // Convert to base64
          const base64Audio = arrayBufferToBase64(pcmData.buffer);
          
          // Send to Live API with connection state check
          if (isConnected && sessionInstance) {
            try {
              sessionInstance.sendRealtimeInput({
                audio: {
                  data: base64Audio,
                  mimeType: "audio/pcm;rate=16000"
                }
              });
            } catch (sendError) {
              console.error('Error sending audio:', sendError);
              // Connection may have been closed
              if (sendError.message && sendError.message.includes('CLOSED')) {
                console.log('WebSocket closed, stopping audio capture');
                isConnected = false;
              }
            }
          }
        };
        
        audioProcessor.source.connect(audioProcessor.processor);
        audioProcessor.processor.connect(audioProcessor.context.destination);
        
        console.log('Audio capture started');
        
      } catch (error) {
        console.error('Error starting audio capture:', error);
        throw new Error('Failed to access microphone. Please ensure microphone permissions are granted.');
      }
    }

    function cleanup() {
      // Reset connection state
      sessionInstance = null;
      isConnected = false;
      
      // Clean up audio playback state
      stopCurrentAudio();
      
      // Clean up audio resources
      if (audioProcessor.processor) {
        audioProcessor.processor.disconnect();
        audioProcessor.processor = null;
      }
      if (audioProcessor.source) {
        audioProcessor.source.disconnect();
        audioProcessor.source = null;
      }
      if (audioProcessor.context) {
        audioProcessor.context.close();
        audioProcessor.context = null;
      }
      if (audioProcessor.stream) {
        audioProcessor.stream.getTracks().forEach(track => track.stop());
        audioProcessor.stream = null;
      }
      if (audioPlaybackContext) {
        audioPlaybackContext.close();
        audioPlaybackContext = null;
      }
    }

    function stopCurrentAudio() {
      if (currentAudioSource) {
        currentAudioSource.stop();
        currentAudioSource = null;
      }
      audioQueue = [];
      isPlayingAudio = false;
    }

    async function playQueuedAudio() {
      if (isPlayingAudio || audioQueue.length === 0) {
        return;
      }

      isPlayingAudio = true;
      console.log('🎵 Starting sequential audio playback, queue length:', audioQueue.length);

      try {
        // Create or reuse audio context for playback
        if (!audioPlaybackContext || audioPlaybackContext.state === 'closed') {
          audioPlaybackContext = new (window.AudioContext || (window as any).webkitAudioContext)({ // eslint-disable-line @typescript-eslint/no-explicit-any
            sampleRate: 24000
          });
        }
        
        // Resume context if suspended
        if (audioPlaybackContext.state === 'suspended') {
          await audioPlaybackContext.resume();
        }

        // Combine all audio chunks into a single buffer
        const combinedAudioData = combineAudioChunks(audioQueue);
        console.log('Combined audio data length:', combinedAudioData.byteLength);

        // Clear the queue since we're processing all chunks
        audioQueue = [];

        // For PCM data, we need to create an audio buffer manually
        const pcmData = new Int16Array(combinedAudioData);
        const audioBuffer = audioPlaybackContext.createBuffer(1, pcmData.length, 24000);
        const channelData = audioBuffer.getChannelData(0);
        
        // Convert Int16 PCM to Float32
        for (let i = 0; i < pcmData.length; i++) {
          channelData[i] = pcmData[i] / 32768.0;
        }
        
        currentAudioSource = audioPlaybackContext.createBufferSource();
        currentAudioSource.buffer = audioBuffer;
        currentAudioSource.connect(audioPlaybackContext.destination);
        
        currentAudioSource.onended = () => {
          console.log('✅ Sequential audio playback completed');
          currentAudioSource = null;
          isPlayingAudio = false;
          
          // Check if there are more chunks that arrived during playback
          if (audioQueue.length > 0) {
            console.log('🎵 More audio chunks arrived, continuing playback...');
            playQueuedAudio();
          } else {
            onStatus('listening');
          }
        };
        
        currentAudioSource.start();
        console.log('🎵 Sequential audio playback started');
        
      } catch (error) {
        console.error('❌ Error playing queued audio:', error);
        isPlayingAudio = false;
        currentAudioSource = null;
        onStatus('listening');
      }
    }

    function combineAudioChunks(chunks: string[]): ArrayBuffer {
      // Convert all base64 chunks to array buffers and combine them
      const buffers = chunks.map(chunk => base64ToArrayBuffer(chunk));
      const totalLength = buffers.reduce((sum, buffer) => sum + buffer.byteLength, 0);
      
      const combined = new Uint8Array(totalLength);
      let offset = 0;
      
      for (const buffer of buffers) {
        combined.set(new Uint8Array(buffer), offset);
        offset += buffer.byteLength;
      }
      
      return combined.buffer;
    }

    return {
      session: sessionInstance,
      disconnect: () => {
        cleanup();
        if (sessionInstance) {
          sessionInstance.close();
        }
        onStatus('idle');
      }
    };
    
  } catch (err) {
    console.error('❌ Live API connection error:', err);
    onStatus('idle');
    
    // Provide more helpful error messages
    if (err instanceof Error) {
      console.error('Error details:', {
        message: err.message,
        name: err.name,
        stack: err.stack
      });
      
      if (err.message.includes('api key') || err.message.includes('API_KEY') || err.message.includes('unauthorized') || err.message.includes('403')) {
        throw new Error('Invalid Google API key. Please check your Google API key configuration and ensure it has Live API access.');
      } else if (err.message.includes('permission') || err.message.includes('microphone')) {
        throw new Error('Permission denied. Please check your microphone permissions.');
      } else if (err.message.includes('timeout')) {
        throw new Error('Connection timeout. Please check your internet connection and try again.');
      } else if (err.message.includes('WebRTC')) {
        throw new Error('WebRTC not supported. Please use a modern browser like Chrome or Firefox.');
      } else if (err.message.includes('model') || err.message.includes('not found')) {
        throw new Error('Model not available. The Live API model may not be accessible with your API key.');
      } else {
        throw new Error(`Connection failed: ${err.message}`);
      }
    }
    throw err;
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}