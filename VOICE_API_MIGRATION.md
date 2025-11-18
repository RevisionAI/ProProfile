# Voice API Migration to Google Live API

## Overview
This project has been migrated from OpenAI Realtime API to Google's Live API for speech-to-speech functionality.

## Changes Made

### 1. Package Dependencies
- **Removed**: `@openai/agents`
- **Added**: `@google/genai`

### 2. Environment Variables
- **Old**: `VITE_OPENAI_API_KEY`
- **New**: `VITE_GOOGLE_API_KEY`

### 3. Implementation Details
- **Model**: `gemini-2.0-flash-live-001`
- **Voice**: "Kore" (Google Live API voice)
- **Audio Format**: 16-bit PCM, 16kHz mono (input), 24kHz (output)
- **Features**:
  - Real-time speech-to-speech conversation
  - Native audio processing without transcription
  - Built-in voice activity detection (VAD)
  - Low-latency WebSocket communication

### 4. Files Modified
- `src/utils/liveApiAgent.ts` - New Google Live API implementation
- `src/components/VoiceAgentChat.tsx` - Updated to use Live API
- `package.json` - Updated dependencies
- `.env.example` - Updated environment variable documentation

### 5. Files Removed
- `src/utils/voiceAgent.ts` - Old OpenAI implementation

## Setup Instructions

1. Get a Google API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a `.env` file with:
   ```
   VITE_GOOGLE_API_KEY=your_google_api_key_here
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Features
- **Speech-to-Speech**: Direct audio input and output without text transcription
- **Low Latency**: Real-time conversation with minimal delay
- **Voice Activity Detection**: Automatically detects when user starts/stops speaking
- **Error Handling**: Comprehensive error messages and status indicators
- **Microphone Permissions**: Automatic permission handling
- **Visual Audio Indicators**: 
  - Real-time audio level visualization while speaking (green bars)
  - Speaking activity animation while AI is responding (orange pulses)
  - Clear status indicators for connection states

## Technical Notes
- The Live API uses WebSocket connections for real-time communication
- Audio is processed in 16-bit PCM format at 16kHz for input and 24kHz for output
- The implementation includes automatic audio capture and playback
- All audio processing happens client-side for optimal performance
- **Voice Activity Detection (VAD)**: 
  - Automatically detects when user starts speaking (activity start)
  - Uses 1.5-second silence timer to detect when user stops speaking (activity end)
  - Sends proper turn management signals to Live API
  - Includes speech threshold detection to filter out background noise
- **Audio Streaming & Buffering**:
  - Handles chunked audio responses from Live API
  - Implements sequential audio playback to prevent overlapping voices
  - Combines multiple audio chunks into single coherent response
  - Proper audio queue management and cleanup

## Troubleshooting
- Ensure microphone permissions are granted in your browser
- Check that your Google API key has Live API access enabled
- Verify your internet connection for WebSocket connectivity