# YouTube IFrame Player API - POC

A comprehensive Proof of Concept demonstrating the YouTube IFrame Player API with full event tracking and Material UI components.

## 🎯 Features

### YouTube Player Integration
- Full YouTube IFrame Player API implementation
- Custom video loading by Video ID
- Responsive player with embedded controls

### Comprehensive Event Tracking
This POC tracks the following events:

#### Player Events
- **player_ready** - Player initialization and ready state
- **state_change** - All player state transitions
- **video_play** - Video playback started
- **video_pause** - Video playback paused
- **video_complete** - Video finished playing
- **buffering** - Video buffering events

#### User Interactions
- **manual_play** - User clicked play button
- **manual_pause** - User clicked pause button
- **manual_stop** - User clicked stop button
- **seek** - User seeked forward/backward with timestamps
- **volume_change** - Volume adjustments
- **mute/unmute** - Audio mute state changes
- **video_load** - New video loaded

#### Quality & Performance
- **quality_change** - Video quality selection (auto, 1080p, 720p, etc.)
- **playback_rate_change** - Playback speed changes (0.25x to 2x)
- **playback_progress** - Real-time progress updates with:
  - Current time
  - Total duration
  - Percentage watched

#### Error Tracking
- **player_error** - All player errors with:
  - Error codes
  - Error messages
  - Context information

### Material UI Components
- Modern, responsive UI design
- Custom themed components (YouTube red theme)
- Interactive controls and feedback
- Real-time tracking dashboard
- Event statistics and logs

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 What Gets Tracked

Every event includes:
- **Event name** - Type of event
- **Timestamp** - ISO 8601 timestamp
- **Video ID** - Current video identifier
- **Context data** - Event-specific information

### Event Data Examples

```json
{
  "event": "video_play",
  "timestamp": "2026-02-05T12:30:45.123Z",
  "videoId": "dQw4w9WgXcQ",
  "currentTime": 15.234
}

{
  "event": "playback_progress",
  "timestamp": "2026-02-05T12:30:46.123Z",
  "currentTime": 16.234,
  "duration": 213.0,
  "percentWatched": "7.62"
}

{
  "event": "seek",
  "timestamp": "2026-02-05T12:30:50.123Z",
  "videoId": "dQw4w9WgXcQ",
  "from": 16.234,
  "to": 26.234
}
```

## 🎮 Player Controls

### Playback Controls
- Play / Pause / Stop buttons
- Seek forward/backward (±5s, ±10s)
- Video ID input for loading different videos

### Audio Controls
- Volume slider (0-100%)
- Mute / Unmute toggle

### Player Information Display
- Current state (Playing, Paused, Buffering, etc.)
- Current time / Total duration
- Volume level and mute status
- Playback speed

## 📈 Tracking Dashboard

The real-time dashboard shows:
- **Event Statistics** - Count of each event type
- **Events Log** - Chronological list of all events
- **Event Details** - Complete event data for each tracked event
- Color-coded event types for easy identification

## 🔧 Technical Stack

- **React** 19.2.0
- **Vite** 7.2.4
- **Material UI** (MUI) v6
- **YouTube IFrame Player API**
- **Emotion** (CSS-in-JS)

## 📝 Usage Example

```javascript
// Load a different video
// Enter YouTube video ID (e.g., dQw4w9WgXcQ) in the input field
// Click "Load Video" button

// All events are automatically tracked and logged to:
// 1. Browser console (with 🎯 prefix)
// 2. Tracking Dashboard component
// 3. Event statistics counter
```

## 🎨 Customization

### Changing Default Video
Edit `src/Components/YouTubePlayer.jsx`:
```javascript
const [videoId, setVideoId] = useState('YOUR_VIDEO_ID_HERE');
```

### Modifying Player Size
Edit `src/Components/YouTubePlayer.jsx`:
```javascript
playerRef.current = new window.YT.Player(playerDivRef.current, {
  height: '390',  // Change this
  width: '640',   // Change this
  // ...
});
```

### Adding Custom Tracking
Add to the `trackEvent` function in `YouTubePlayer.jsx`:
```javascript
const trackEvent = (eventName, data) => {
  const trackingData = { event: eventName, timestamp: new Date().toISOString(), ...data };
  
  // Add your custom tracking here
  // e.g., send to analytics service
  // analytics.track(trackingData);
  
  console.log('🎯 Tracking Event:', trackingData);
  if (onTrackingUpdate) {
    onTrackingUpdate(trackingData);
  }
};
```

## 📖 YouTube IFrame Player API Events

This POC implements all major YouTube IFrame Player API events:
- `onReady` - Player is ready
- `onStateChange` - Player state changed
- `onPlaybackQualityChange` - Quality changed
- `onPlaybackRateChange` - Playback rate changed
- `onError` - Player error occurred

## 🐛 Error Handling

The POC tracks and displays the following error types:
- Error 2: Invalid video ID
- Error 5: HTML5 player error
- Error 100: Video not found
- Error 101/150: Video not embeddable

## 📄 License

MIT

## 👨‍💻 Author

Created as a POC for YouTube IFrame Player API tracking demonstration.
