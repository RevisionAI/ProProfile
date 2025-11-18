# Voice Agent Troubleshooting Guide

## "Stuck on Connecting" Issue

If the voice agent is stuck on "Connecting...", here are the steps to diagnose and fix the issue:

### 1. Check Browser Console
Open your browser's Developer Tools (F12) and check the Console tab for detailed error messages. Look for:

- `❌ Live API connection error:` - Shows the specific connection error
- `API Key present: true/false` - Confirms if your API key is loaded
- `Connection timeout after 30 seconds` - Indicates network/API issues

### 2. Verify Google API Key Setup

**Check if you have the correct environment variable:**
```bash
# In your .env file:
VITE_GOOGLE_API_KEY=your_actual_google_api_key_here
```

**Common API Key Issues:**
- ❌ Using OpenAI API key instead of Google API key
- ❌ API key doesn't have Live API access enabled
- ❌ API key is expired or invalid
- ❌ Wrong environment variable name (should be `VITE_GOOGLE_API_KEY`)

### 3. Verify Live API Access

**Get your Google API key from:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key or use existing one
3. Make sure the key has Live API access enabled

**Test your API key:**
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     https://generativelanguage.googleapis.com/v1beta/models
```

### 4. Check Browser Compatibility

**Supported Browsers:**
- ✅ Chrome 66+
- ✅ Firefox 62+
- ✅ Safari 14+
- ✅ Edge 79+

**Required Features:**
- WebRTC support
- MediaDevices API
- WebAudio API

### 5. Network and Firewall Issues

**Check if these domains are accessible:**
- `generativelanguage.googleapis.com`
- `ai.google.dev`

**Corporate/School Networks:**
- WebRTC may be blocked
- WebSocket connections may be restricted
- Try on a different network (mobile hotspot)

### 6. Microphone Permissions

**Check microphone access:**
1. Click the microphone icon in your browser's address bar
2. Ensure microphone permission is granted
3. Try refreshing the page and granting permission again

### 7. Console Error Analysis

**Common Error Messages and Solutions:**

| Error Message | Solution |
|---------------|----------|
| `Invalid Google API key` | Verify your API key is correct and has Live API access |
| `Connection timeout` | Check internet connection and firewall settings |
| `WebRTC not supported` | Use a modern browser (Chrome, Firefox, Safari, Edge) |
| `Permission denied` | Grant microphone permissions in browser |
| `Model not available` | API key may not have Live API access enabled |

### 8. Development Mode Debugging

**Add this to your browser console for detailed logging:**
```javascript
// Enable verbose logging
localStorage.setItem('debug', '*');
```

### 9. Alternative Testing

**Test with a simple API call first:**
```javascript
// Test basic Google Generative AI access
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });
```

### 10. Get Help

If you're still having issues:

1. **Check the browser console** for specific error messages
2. **Verify your API key** works with other Google AI services
3. **Test on a different network** to rule out firewall issues
4. **Try a different browser** to rule out browser compatibility

### Recent Fixes Applied

**🔧 Fixed Issue #1**: `Cannot access 'session' before initialization`
- Resolved JavaScript closure issue with session variable
- Improved connection flow and error handling
- Added proper session lifecycle management

**🔧 Fixed Issue #2**: `WebSocket is already in CLOSING or CLOSED state`
- Added connection state tracking to prevent sending data to closed connections
- Removed manual activity control that conflicted with automatic VAD
- Simplified audio processing to rely on Live API's built-in voice detection

### Common Solutions Summary

1. ✅ **Use the correct API key**: Google API key (not OpenAI)
2. ✅ **Check environment variable**: `VITE_GOOGLE_API_KEY` in `.env`
3. ✅ **Enable Live API access** on your Google API key
4. ✅ **Use supported browser**: Chrome, Firefox, Safari, or Edge
5. ✅ **Grant microphone permissions** when prompted
6. ✅ **Check network restrictions** (corporate/school firewalls)
7. ✅ **Session initialization fix applied**: No more closure errors

The detailed console logs will help identify the exact issue preventing connection.