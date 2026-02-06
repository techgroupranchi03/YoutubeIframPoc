// import React, { useEffect, useRef, useState } from 'react';
// import {
//     Box,
//     Button,
//     Stack,
//     Typography,
//     Grid,
//     IconButton,
//     Container,
// } from '@mui/material';
// import PlayArrowIcon from '@mui/icons-material/PlayArrow';
// import PauseIcon from '@mui/icons-material/Pause';
// import StopIcon from '@mui/icons-material/Stop';
// import YouTubeIcon from '@mui/icons-material/YouTube';
// import FileDownloadIcon from '@mui/icons-material/FileDownload';
// import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

// const YouTubePlayer = () => {
//     const playerRef = useRef(null);
//     const playerDivRef = useRef(null);
//     const [videoId, setVideoId] = useState('dQw4w9WgXcQ');
//     const [playerState, setPlayerState] = useState('');
//     const [currentTime, setCurrentTime] = useState(0);
//     const [duration, setDuration] = useState(0);
//     const [playbackRate, setPlaybackRate] = useState(1);
//     const [trackingEvents, setTrackingEvents] = useState([]);

//     // Initialize YouTube Player
//     useEffect(() => {
//         const initPlayer = () => {
//             if (window.YT && window.YT.Player) {
//                 playerRef.current = new window.YT.Player(playerDivRef.current, {
//                     videoId: videoId,
//                     playerVars: {
//                         autoplay: 0,
//                         controls: 1,
//                         rel: 0,
//                         modestbranding: 1,
//                     },
//                     events: {
//                         onReady: onPlayerReady,
//                         onStateChange: onPlayerStateChange,
//                         onPlaybackQualityChange: onPlaybackQualityChange,
//                         onPlaybackRateChange: onPlaybackRateChange,
//                         onError: onPlayerError,
//                     },
//                 });
//             }
//         };

//         if (window.YT) {
//             initPlayer();
//         } else {
//             window.onYouTubeIframeAPIReady = initPlayer;
//         }

//         return () => {
//             if (playerRef.current && playerRef.current.destroy) {
//                 playerRef.current.destroy();
//             }

//         };
//     }, [videoId]);

//     // Update current time periodically
//     useEffect(() => {
//         const interval = setInterval(() => {
//             if (playerRef.current && playerRef.current.getCurrentTime) {
//                 const time = playerRef.current.getCurrentTime();
//                 setCurrentTime(time);
//             }
//         }, 1000);

//         return () => clearInterval(interval);
//     }, []);

//     const onPlayerReady = (event) => {
//         trackEvent('Player Ready', {
//             message: `Video loaded: ${videoId}`,
//         });
//         setDuration(event.target.getDuration());
//     };

//     const onPlayerStateChange = (event) => {
//         const states = {
//             '-1': 'Unstarted',
//             0: 'Ended',
//             1: 'Playing',
//             2: 'Paused',
//             3: 'Buffering',
//             5: 'Cued',
//         };

//         const state = states[event.data];
//         setPlayerState(state);

//         trackEvent('State Change', {
//             message: `Player state: ${state}`,
//         });

//         if (event.data === 1) {
//             trackEvent('playVideo()', {
//                 message: `Started playback at ${event.target.getCurrentTime().toFixed(2)}s`,
//             });
//         } else if (event.data === 2) {
//             trackEvent('pauseVideo()', {
//                 message: `Paused at ${event.target.getCurrentTime().toFixed(2)}s`,
//             });
//         } else if (event.data === 0) {
//             trackEvent('Video Complete', {
//                 message: `Video finished (${event.target.getDuration().toFixed(2)}s)`,
//             });
//         }
//     };

//     const onPlaybackQualityChange = (event) => {
//         trackEvent('Quality Change', {
//             message: `Quality: ${event.data}`,
//         });
//     };

//     const onPlaybackRateChange = (event) => {
//         const rate = event.data;
//         setPlaybackRate(rate);
//         trackEvent('Playback Rate Change', {
//             message: `Speed: ${rate}x`,
//         });
//     };

//     const onPlayerError = (event) => {
//         const errors = {
//             2: 'Invalid video ID',
//             5: 'HTML5 player error',
//             100: 'Video not found',
//             101: 'Video not allowed to be played in embedded players',
//             150: 'Video not allowed to be played in embedded players',
//         };

//         trackEvent('Player Error', {
//             message: errors[event.data] || 'Unknown error',
//             errorCode: event.data,
//         });
//     };

//     const trackEvent = (eventName, data) => {
//         const trackingData = {
//             event: eventName,
//             timestamp: new Date().toISOString(),
//             ...data,
//         };

//         console.log('🎯 Tracking Event:', trackingData);
//         setTrackingEvents((prev) => [...prev, trackingData]);
//     };

//     const handlePlay = () => {
//         if (playerRef.current && playerRef.current.playVideo) {
//             playerRef.current.playVideo();
//         }
//     };

//     const handlePause = () => {
//         if (playerRef.current && playerRef.current.pauseVideo) {
//             playerRef.current.pauseVideo();
//         }
//     };

//     const handleStop = () => {
//         if (playerRef.current && playerRef.current.stopVideo) {
//             playerRef.current.stopVideo();
//             trackEvent('stopVideo()', { message: 'Video stopped' });
//         }
//     };

//     const handleSeek = (seconds) => {
//         if (playerRef.current && playerRef.current.seekTo) {
//             const newTime = Math.max(0, Math.min(currentTime + seconds, duration));
//             playerRef.current.seekTo(newTime, true);
//             trackEvent('seekTo()', {
//                 message: `Jumped to ${newTime.toFixed(2)}s`,
//             });
//         }
//     };

//     const loadNewVideo = () => {
//         if (playerRef.current && playerRef.current.loadVideoById) {
//             playerRef.current.loadVideoById(videoId);
//             trackEvent('loadVideoById()', { message: `Loading video: ${videoId}` });
//         }
//     };

//     const handleGetCurrentTime = () => {
//         if (playerRef.current && playerRef.current.getCurrentTime) {
//             const time = playerRef.current.getCurrentTime();
//             trackEvent('getCurrentTime()', { message: `Current time: ${time.toFixed(2)}s` });
//         }
//     };

//     const handleGetDuration = () => {
//         if (playerRef.current && playerRef.current.getDuration) {
//             const dur = playerRef.current.getDuration();
//             trackEvent('getDuration()', { message: `Total duration: ${dur.toFixed(2)}s` });
//         }
//     };

//     const clearEvents = () => {
//         setTrackingEvents([]);
//     };

//     const exportEvents = () => {
//         const dataStr = JSON.stringify(trackingEvents, null, 2);
//         const dataBlob = new Blob([dataStr], { type: 'application/json' });
//         const url = URL.createObjectURL(dataBlob);
//         const link = document.createElement('a');
//         link.href = url;
//         link.download = `youtube-events-${new Date().getTime()}.json`;
//         link.click();
//         URL.revokeObjectURL(url);
//     };

//     const formatTime = (seconds) => {
//         const mins = Math.floor(seconds / 60);
//         const secs = Math.floor(seconds % 60);
//         return `${mins}:${secs.toString().padStart(2, '0')}`;
//     };

//     const formatTimestamp = (timestamp) => {
//         const date = new Date(timestamp);
//         return date.toLocaleTimeString('en-US', {
//             hour12: false,
//             hour: '2-digit',
//             minute: '2-digit',
//             second: '2-digit',
//             fractionalSecondDigits: 3
//         });
//     };

//     const getEventColor = (eventName) => {
//         if (eventName.includes('State Change')) return '#f40808';
//         if (eventName.includes('seekTo')) return '#2e7aee';
//         if (eventName.includes('playVideo')) return '#95E1D3';
//         if (eventName.includes('pauseVideo')) return '#FFB84D';
//         if (eventName === 'Player Ready') return '#4ECDC4';
//         return '#8bf381';
//     };

//     return (
//         <Grid container spacing={2} justifyContent="center">
//             {/* Video ID Input Section - Full Width */}

//             <Grid size={{ xs: 12 }}>
//                 <Box sx={{
//                     bgcolor: 'background.paper',
//                     borderRadius: 2,
//                     p: 2,
//                     display: 'flex',
//                     justifyContent: 'center'
//                 }}>
//                     <Stack direction="row" spacing={1} sx={{ maxWidth: '1400px', width: '100%' }}>
//                         <Box sx={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             px: 2,
//                             bgcolor: '#1a1d29',
//                             borderRadius: 1,
//                             flex: 1
//                         }}>
//                             <YouTubeIcon sx={{ color: '#FF0000', mr: 1 }} />
//                             <input
//                                 value={videoId}
//                                 onChange={(e) => setVideoId(e.target.value)}
//                                 placeholder="Enter YouTube Video ID"
//                                 style={{
//                                     background: 'transparent',
//                                     border: 'none',
//                                     outline: 'none',
//                                     color: '#fff',
//                                     flex: 1,
//                                     padding: '12px 0',
//                                     fontSize: '14px'
//                                 }}
//                             />
//                         </Box>
//                         <Button
//                             variant="outlined"
//                             onClick={loadNewVideo}
//                             sx={{
//                                 borderColor: '#3a3d47',
//                                 color: '#fff',
//                                 px: 4,
//                                 textTransform: 'uppercase',
//                                 fontWeight: 'bold',
//                                 '&:hover': {
//                                     borderColor: '#FF0000',
//                                     bgcolor: 'rgba(255, 0, 0, 0.1)'
//                                 }
//                             }}
//                         >
//                             Load
//                         </Button>
//                     </Stack>
//                 </Box>
//             </Grid>

//             <Grid size={{ xs: 12 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'center' }}>
//                     <Grid container spacing={2} sx={{ maxWidth: '1400px', width: '100%' }}>

//                         {/* Video Player Section */}
//                         <Grid size={{ xs: 6 }}>
//                             <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 3 }}>
//                                 {/* Video Player Section */}
//                                 <Box sx={{ bgcolor: '#1a1d29', borderRadius: 2, p: 2, mb: 2 }}>
//                                     <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
//                                         Video Player
//                                     </Typography>
//                                     <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
//                                         Video ID: {videoId}
//                                     </Typography>

//                                     {/* Player Container */}
//                                     <Box sx={{
//                                         position: 'relative',
//                                         width: '100%',
//                                         bgcolor: '#000',
//                                         borderRadius: 1,
//                                         overflow: 'hidden',
//                                         mb: 2
//                                     }}>
//                                         <div ref={playerDivRef} style={{ width: '100%', height: '360px' }}></div>
//                                     </Box>

//                                     {/* Time and State Display */}
//                                     <Stack direction="row" spacing={2} sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
//                                         <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                                             {formatTime(currentTime)}
//                                         </Typography>
//                                         <Typography variant="body2" color="text.secondary">
//                                             {playerState || 'Not Started'}
//                                         </Typography>
//                                         <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
//                                             {formatTime(duration)}
//                                         </Typography>
//                                     </Stack>

//                                     {/* Player Controls */}
//                                     <Stack spacing={2}>
//                                         <Stack direction="row" spacing={1} justifyContent="center">
//                                             <Button
//                                                 variant="contained"
//                                                 startIcon={<PlayArrowIcon />}
//                                                 onClick={handlePlay}
//                                                 sx={{
//                                                     bgcolor: '#4caf50',
//                                                     '&:hover': { bgcolor: '#45a049' }
//                                                 }}
//                                             >
//                                                 Play
//                                             </Button>
//                                             <Button
//                                                 variant="contained"
//                                                 startIcon={<PauseIcon />}
//                                                 onClick={handlePause}
//                                                 sx={{
//                                                     bgcolor: '#ff9800',
//                                                     '&:hover': { bgcolor: '#e68900' }
//                                                 }}
//                                             >
//                                                 Pause
//                                             </Button>
//                                             <Button
//                                                 variant="contained"
//                                                 startIcon={<StopIcon />}
//                                                 onClick={handleStop}
//                                                 sx={{
//                                                     bgcolor: '#f44336',
//                                                     '&:hover': { bgcolor: '#da190b' }
//                                                 }}
//                                             >
//                                                 Stop
//                                             </Button>
//                                         </Stack>

//                                         <Stack direction="row" spacing={1} justifyContent="center">
//                                             <Button
//                                                 variant="outlined"
//                                                 size="small"
//                                                 onClick={() => handleSeek(-10)}
//                                                 sx={{ borderColor: '#3a3d47', color: '#fff' }}
//                                             >
//                                                 -10s
//                                             </Button>
//                                             <Button
//                                                 variant="outlined"
//                                                 size="small"
//                                                 onClick={() => handleSeek(-5)}
//                                                 sx={{ borderColor: '#3a3d47', color: '#fff' }}
//                                             >
//                                                 -5s
//                                             </Button>
//                                             <Button
//                                                 variant="outlined"
//                                                 size="small"
//                                                 sx={{ borderColor: '#3a3d47', color: '#fff' }}
//                                             >
//                                                 {playbackRate}x
//                                             </Button>
//                                             <Button
//                                                 variant="outlined"
//                                                 size="small"
//                                                 onClick={() => handleSeek(5)}
//                                                 sx={{ borderColor: '#3a3d47', color: '#fff' }}
//                                             >
//                                                 +5s
//                                             </Button>
//                                             <Button
//                                                 variant="outlined"
//                                                 size="small"
//                                                 onClick={() => handleSeek(10)}
//                                                 sx={{ borderColor: '#3a3d47', color: '#fff' }}
//                                             >
//                                                 +10s
//                                             </Button>
//                                         </Stack>

//                                         <Stack direction="row" spacing={1} justifyContent="center">
//                                             <Button
//                                                 variant="outlined"
//                                                 onClick={handleGetCurrentTime}
//                                                 sx={{
//                                                     borderColor: '#3a3d47',
//                                                     color: '#fff',
//                                                     textTransform: 'none',
//                                                     fontFamily: 'monospace',
//                                                     '&:hover': { borderColor: '#FF0000', bgcolor: 'rgba(255, 0, 0, 0.1)' }
//                                                 }}
//                                             >
//                                                 getCurrentTime()
//                                             </Button>
//                                             <Button
//                                                 variant="outlined"
//                                                 onClick={handleGetDuration}
//                                                 sx={{
//                                                     borderColor: '#3a3d47',
//                                                     color: '#fff',
//                                                     textTransform: 'none',
//                                                     fontFamily: 'monospace',
//                                                     '&:hover': { borderColor: '#FF0000', bgcolor: 'rgba(255, 0, 0, 0.1)' }
//                                                 }}
//                                             >
//                                                 getDuration()
//                                             </Button>
//                                         </Stack>
//                                     </Stack>
//                                 </Box>
//                             </Box>
//                         </Grid>

//                         {/* Event Log Section */}
//                         <Grid size={{ xs: 6 }}>
//                             <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 3, height: '100%' }}>
//                                 {/* Header */}
//                                 <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
//                                     <Typography variant="h6">
//                                         Event Log <span style={{ color: '#666' }}>({trackingEvents.length} entries)</span>
//                                     </Typography>
//                                     <Stack direction="row" spacing={1}>
//                                         <IconButton
//                                             size="small"
//                                             onClick={exportEvents}
//                                             sx={{
//                                                 color: '#fff',
//                                                 bgcolor: '#3a3d47',
//                                                 '&:hover': { bgcolor: '#4a4d57' }
//                                             }}
//                                             title="Export"
//                                         >
//                                             <FileDownloadIcon fontSize="small" />
//                                         </IconButton>
//                                         <IconButton
//                                             size="small"
//                                             onClick={clearEvents}
//                                             sx={{
//                                                 color: '#fff',
//                                                 bgcolor: '#3a3d47',
//                                                 '&:hover': { bgcolor: '#4a4d57' }
//                                             }}
//                                             title="Clear"
//                                         >
//                                             <DeleteSweepIcon fontSize="small" />
//                                         </IconButton>
//                                     </Stack>
//                                 </Stack>

//                                 {/* Action Buttons */}
//                                 <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
//                                     <Button
//                                         variant="outlined"
//                                         startIcon={<FileDownloadIcon />}
//                                         onClick={exportEvents}
//                                         fullWidth
//                                         sx={{
//                                             borderColor: '#3a3d47',
//                                             color: '#fff',
//                                             '&:hover': {
//                                                 borderColor: '#4ECDC4',
//                                                 bgcolor: 'rgba(78, 205, 196, 0.1)'
//                                             }
//                                         }}
//                                     >
//                                         Export
//                                     </Button>
//                                     <Button
//                                         variant="outlined"
//                                         startIcon={<DeleteSweepIcon />}
//                                         onClick={clearEvents}
//                                         fullWidth
//                                         sx={{
//                                             borderColor: '#3a3d47',
//                                             color: '#fff',
//                                             '&:hover': {
//                                                 borderColor: '#FF6B6B',
//                                                 bgcolor: 'rgba(255, 107, 107, 0.1)'
//                                             }
//                                         }}
//                                     >
//                                         Clear
//                                     </Button>
//                                 </Stack>

//                                 {/* Events Log */}
//                                 <Box
//                                     sx={{
//                                         bgcolor: '#1a1d29',
//                                         borderRadius: 1,
//                                         p: 2,
//                                         height: 'calc(100vh - 350px)',
//                                         minHeight: '400px',
//                                         overflow: 'auto',
//                                         '&::-webkit-scrollbar': {
//                                             width: '8px',
//                                         },
//                                         '&::-webkit-scrollbar-track': {
//                                             background: '#23262f',
//                                         },
//                                         '&::-webkit-scrollbar-thumb': {
//                                             background: '#3a3d47',
//                                             borderRadius: '4px',
//                                         },
//                                         '&::-webkit-scrollbar-thumb:hover': {
//                                             background: '#4a4d57',
//                                         },
//                                     }}
//                                 >
//                                     {trackingEvents.length === 0 ? (
//                                         <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
//                                             No events logged yet. Interact with the player to see events.
//                                         </Typography>
//                                     ) : (
//                                         <Stack spacing={1}>
//                                             {trackingEvents.slice().reverse().map((event, index) => (
//                                                 <Box
//                                                     key={index}
//                                                     sx={{
//                                                         borderLeft: `3px solid ${getEventColor(event.event)}`,
//                                                         pl: 1.5,
//                                                         py: 0.5
//                                                     }}
//                                                 >
//                                                     <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
//                                                         <Typography
//                                                             variant="caption"
//                                                             sx={{
//                                                                 color: '#888',
//                                                                 fontFamily: 'monospace',
//                                                                 minWidth: '90px'
//                                                             }}
//                                                         >
//                                                             {formatTimestamp(event.timestamp)}
//                                                         </Typography>
//                                                         <Typography
//                                                             variant="body2"
//                                                             sx={{
//                                                                 color: getEventColor(event.event),
//                                                                 fontWeight: 'bold'
//                                                             }}
//                                                         >
//                                                             {event.event}
//                                                         </Typography>
//                                                         <Typography
//                                                             variant="body2"
//                                                             sx={{
//                                                                 color: '#aaa',
//                                                             }}
//                                                         >
//                                                             {event.message}
//                                                         </Typography>
//                                                     </Stack>
//                                                 </Box>
//                                             ))}
//                                         </Stack>
//                                     )}
//                                 </Box>
//                             </Box>
//                         </Grid>

//                     </Grid>
//                 </Box>
//             </Grid>

//         </Grid>
//     );
// };

// export default YouTubePlayer;


// UnifiedVideoPlayer.jsx
import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Stack,
  Typography,
  Grid,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import StopIcon from '@mui/icons-material/Stop';
import YouTubeIcon from '@mui/icons-material/YouTube';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

const YouTubePlayer = () => {
  const playerRef = useRef(null);
  const playerContainerRef = useRef(null);
  const [platform, setPlatform] = useState('youtube');
  const [videoId, setVideoId] = useState('dQw4w9WgXcQ');
  const [playerState, setPlayerState] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [trackingEvents, setTrackingEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);



  // ────────────────────────────────────────────────────────────────
  // Load YouTube IFrame API (only once when needed)
  // ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (platform !== 'youtube') return;

    // Prevent duplicate script loading
    if (document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) return;

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.body.appendChild(tag);

    return () => {
      // Optional: keep script loaded if switching back often
      tag.remove();
    };
  }, [platform]);

  // ────────────────────────────────────────────────────────────────
  // Load Vimeo Player SDK (only once when needed)
  // ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (platform !== 'vimeo') return;

    if (document.querySelector('script[src="https://player.vimeo.com/api/player.js"]')) return;

    const tag = document.createElement('script');
    tag.src = 'https://player.vimeo.com/api/player.js';
    tag.async = true;
    document.body.appendChild(tag);

    return () => {
      tag.remove();
    };
  }, [platform]);

  // ────────────────────────────────────────────────────────────────
  // Create / Destroy Player when platform or videoId changes
  // ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!playerContainerRef.current) return;

    // Cleanup previous player
    if (playerRef.current) {
      if (platform === 'youtube' && playerRef.current.destroy) {
        playerRef.current.destroy();
      } else if (platform === 'vimeo' && playerRef.current.destroy) {
        playerRef.current.destroy().catch(() => { });
      }
      playerRef.current = null;
    }

    // Reset state
    setCurrentTime(0);
    setDuration(0);
    // setPlayerState('Loading...');
    setPlaybackRate(1);
    setIsLoading(true);

    // ──────────────────────────────
    // YouTube Player
    // ──────────────────────────────
    if (platform === 'youtube') {
      const initYouTube = () => {
        if (!window.YT || !window.YT.Player) {
          setTimeout(initYouTube, 150);
          return;
        }

        try {
          playerRef.current = new window.YT.Player(playerContainerRef.current, {
            videoId,
            playerVars: {
              autoplay: 0,
              controls: 1,
              rel: 0,
              modestbranding: 1,
            },
            events: {
              onReady: (event) => {
                setIsLoading(false);
                setDuration(event.target.getDuration() || 0);
                trackEvent('Player Ready', { message: `YouTube → ${videoId}` });
              },
              onStateChange: (event) => {
                const states = {
                  '-1': 'Unstarted',
                  0: 'Ended',
                  1: 'Playing',
                  2: 'Paused',
                  3: 'Buffering',
                  5: 'Cued',
                };
                const state = states[event.data] || '';
                setPlayerState(state);

                if (event.data === 1) {
                  trackEvent('playVideo()', { message: `Started at ${event.target.getCurrentTime()?.toFixed(2) || '?'}s` });
                }
                if (event.data === 2) {
                  trackEvent('pauseVideo()', { message: `Paused at ${event.target.getCurrentTime()?.toFixed(2) || '?'}s` });
                }
                if (event.data === 0) {
                  trackEvent('Video Ended', { message: `Finished (${event.target.getDuration()?.toFixed(2) || '?'}s)` });
                }
              },
              onPlaybackRateChange: (event) => {
                setPlaybackRate(event.data || 1);
                trackEvent('Playback Rate Change', { message: `Speed: ${event.data}x` });
              },
              onError: (event) => {
                trackEvent('Player Error', { message: `YouTube error: ${event.data}` });
                setIsLoading(false);
              },
            },
          });

          const timeInterval = setInterval(() => {
            try {
              if (playerRef.current?.getCurrentTime) {
                setCurrentTime(playerRef.current.getCurrentTime() || 0);
              }
            } catch { }
          }, 800);

          return () => clearInterval(timeInterval);
        } catch (err) {
          console.error('YouTube init failed:', err);
          trackEvent('Init Error', { message: String(err) });
          setIsLoading(false);
        }
      };

      initYouTube();
    }

    // ──────────────────────────────
    // Vimeo Player
    // ──────────────────────────────
    else if (platform === 'vimeo') {
      if (!window.Vimeo?.Player) {
        setTimeout(() => {
          // Retry once if SDK not loaded yet
          if (window.Vimeo?.Player) {
            createVimeoPlayer();
          } else {
            setIsLoading(false);
            trackEvent('SDK Error', { message: 'Vimeo SDK not loaded' });
          }
        }, 300);
        return;
      }

      createVimeoPlayer();
    }

    function createVimeoPlayer() {
      try {
        playerRef.current = new window.Vimeo.Player(playerContainerRef.current, {
          id: videoId,
          autoplay: false,
          controls: true,
        });

        playerRef.current.on('loaded', () => {
          setIsLoading(false);
          trackEvent('Player Ready', { message: `Vimeo → ${videoId}` });
          playerRef.current.getDuration()
            .then((dur) => setDuration(dur || 0))
            .catch(() => { });
        });

        playerRef.current.on('play', () => setPlayerState('Playing'));
        playerRef.current.on('pause', () => setPlayerState('Paused'));
        playerRef.current.on('ended', () => setPlayerState('Ended'));

        playerRef.current.on('timeupdate', (data) => {
          setCurrentTime(data.seconds || 0);
        });

        playerRef.current.on('playbackratechange', (data) => {
          setPlaybackRate(data.playbackRate || 1);
          trackEvent('Playback Rate Change', { message: `Speed: ${data.playbackRate}x` });
        });

        playerRef.current.on('error', (err) => {
          trackEvent('Player Error', { message: err.message || 'Vimeo error' });
          setIsLoading(false);
        });
      } catch (err) {
        console.error('Vimeo init failed:', err);
        trackEvent('Init Error', { message: String(err) });
        setIsLoading(false);
      }
    }

    // Cleanup on unmount / platform change
    return () => {
      if (playerRef.current) {
        if (platform === 'youtube' && playerRef.current.destroy) {
          playerRef.current.destroy();
        } else if (platform === 'vimeo' && playerRef.current.destroy) {
          playerRef.current.destroy().catch(() => { });
        }
        playerRef.current = null;
      }
    };
  }, [platform, videoId]);

  const trackEvent = (eventName, data = {}) => {
    const entry = {
      event: eventName,
      timestamp: new Date().toISOString(),
      ...data,
    };
    console.log('🎯', entry);
    setTrackingEvents((prev) => [...prev, entry]);
  };

  const handlePlay = () => {
    if (platform === 'youtube') playerRef.current?.playVideo?.();
    else playerRef.current?.play?.().catch((e) => trackEvent('Play Failed', { message: e.message }));
  };

  const handlePause = () => {
    if (platform === 'youtube') playerRef.current?.pauseVideo?.();
    else playerRef.current?.pause?.();
  };

  const handleStop = () => {
    if (platform === 'youtube') {
      playerRef.current?.stopVideo?.();
      trackEvent('stopVideo()', { message: 'Stopped' });
    } else {
      playerRef.current?.setCurrentTime(0)?.then(() => playerRef.current?.pause?.());
      trackEvent('stop', { message: 'Stopped & reset' });
    }
  };

  const handleSeek = (seconds) => {
    const target = Math.max(0, Math.min(currentTime + seconds, duration));
    if (platform === 'youtube') {
      playerRef.current?.seekTo?.(target, true);
      trackEvent('seekTo()', { message: `→ ${target.toFixed(2)}s` });
    } else {
      playerRef.current?.setCurrentTime(target)?.then(() =>
        trackEvent('seek', { message: `→ ${target.toFixed(2)}s` })
      );
    }
  };

  const loadNewVideo = () => {
    if (!videoId.trim()) return;
    if (platform === 'youtube' && playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(videoId);
      trackEvent('loadVideoById', { message: videoId });
    } else {
      // For Vimeo → changing videoId triggers re-init
      trackEvent('loadVideo', { message: `${platform} → ${videoId}` });
    }
  };

  const handleGetCurrentTime = () => {
    if (platform === 'youtube') {
      const t = playerRef.current?.getCurrentTime?.() || 0;
      trackEvent('getCurrentTime()', { message: `${t.toFixed(2)}s` });
    } else {
      playerRef.current?.getCurrentTime?.().then((t) =>
        trackEvent('getCurrentTime()', { message: `${t.toFixed(2)}s` })
      );
    }
  };

  const handleGetDuration = () => {
    if (platform === 'youtube') {
      const d = playerRef.current?.getDuration?.() || 0;
      trackEvent('getDuration()', { message: `${d.toFixed(2)}s` });
    } else {
      playerRef.current?.getDuration?.().then((d) =>
        trackEvent('getDuration()', { message: `${d.toFixed(2)}s` })
      );
    }
  };

  const clearEvents = () => setTrackingEvents([]);
  const exportEvents = () => {
    const json = JSON.stringify(trackingEvents, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${platform}-events-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatTime = (sec) => {
    if (isNaN(sec) || sec === 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const formatTimestamp = (ts) =>
    new Date(ts).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3,
    });

  const getEventColor = (name) => {
    if (/play/i.test(name) || name === 'Playing') return '#4caf50';
    if (/pause/i.test(name) || name === 'Paused') return '#ff9800';
    if (/end/i.test(name) || name === 'Ended') return '#f44336';
    if (/seek/i.test(name)) return '#2196f3';
    if (/rate/i.test(name)) return '#9c27b0';
    if (/ready/i.test(name)) return '#4ECDC4';
    if (/error/i.test(name)) return '#f44336';
    return '#8bf381';
  };

  return (
    <Grid container spacing={2} justifyContent="center">
      {/* Header – Platform + ID */}
      <Grid size={{ xs: 12 }}>
        <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: { xs: 1.5, md: 2 }, display: 'flex', justifyContent: 'center' }}>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2} 
            alignItems="center" 
            sx={{ maxWidth: '1400px', width: '100%' }}
          >
            <ToggleButtonGroup
              value={platform}
              exclusive
              onChange={(_, val) => {
                if (val && val !== platform) {
                  setPlatform(val);
                  setVideoId('');
                }
              }}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              <ToggleButton value="youtube" sx={{ flex: { xs: 1, sm: 'initial' } }}>
                <YouTubeIcon sx={{ color: '#FF0000', mr: { xs: 0.5, sm: 1 } }} /> 
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>YouTube</Box>
              </ToggleButton>
              <ToggleButton value="vimeo" sx={{ flex: { xs: 1, sm: 'initial' } }}>
                <OndemandVideoIcon sx={{ color: '#1ab7ea', mr: { xs: 0.5, sm: 1 } }} /> 
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Vimeo</Box>
              </ToggleButton>
            </ToggleButtonGroup>

            <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', px: 2, bgcolor: '#1a1d29', borderRadius: 1 }}>
              {platform === 'youtube' ? (
                <YouTubeIcon sx={{ color: '#FF0000', mr: 1 }} />
              ) : (
                <OndemandVideoIcon sx={{ color: '#1ab7ea', mr: 1 }} />
              )}
              <input
                value={videoId}
                onChange={(e) => setVideoId(e.target.value.trim())}
                placeholder={
                  platform === 'youtube'
                    ? 'YouTube ID (e.g. dQw4w9WgXcQ)'
                    : 'Vimeo ID (e.g. 76979871)'
                }
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  flex: 1,
                  padding: '12px 0',
                  fontSize: '14px',
                }}
              />
            </Box>

            <Button
              variant="outlined"
              onClick={loadNewVideo}
              sx={{
                borderColor: platform === 'youtube' ? '#FF0000' : '#1ab7ea',
                color: '#fff',
                px: { xs: 2, sm: 4 },
                width: { xs: '100%', sm: 'auto' },
                '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' },
              }}
            >
              Load
            </Button>
          </Stack>
        </Box>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Grid container spacing={2} sx={{ maxWidth: '1400px', width: '100%' }}>
            {/* Player Area */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: { xs: 2, md: 3 } }}>
                <Box sx={{ bgcolor: '#1a1d29', borderRadius: 2, p: { xs: 1.5, md: 2 }, mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    {platform.toUpperCase()} Player
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                    ID: {videoId || '(empty)'}
                  </Typography>

                  <Box
                    ref={playerContainerRef}
                    sx={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 9',
                      bgcolor: '#000',
                      borderRadius: 1,
                      overflow: 'hidden',
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isLoading && (
                      <Typography color="text.secondary">Loading player...</Typography>
                    )}
                  </Box>

                  <Stack direction="row" spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {formatTime(currentTime)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {playerState || 'Not Started'}
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      {formatTime(duration)}
                    </Typography>
                  </Stack>

                  <Stack spacing={2}>
                    <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                      <Button 
                        variant="contained" 
                        startIcon={<PlayArrowIcon />} 
                        onClick={handlePlay} 
                        sx={{ bgcolor: '#4caf50', minWidth: { xs: '90px', sm: 'auto' } }}
                      >
                        Play
                      </Button>
                      <Button 
                        variant="contained" 
                        startIcon={<PauseIcon />} 
                        onClick={handlePause} 
                        sx={{ bgcolor: '#ff9800', minWidth: { xs: '90px', sm: 'auto' } }}
                      >
                        Pause
                      </Button>
                      <Button 
                        variant="contained" 
                        startIcon={<StopIcon />} 
                        onClick={handleStop} 
                        sx={{ bgcolor: '#f44336', minWidth: { xs: '90px', sm: 'auto' } }}
                      >
                        Stop
                      </Button>
                    </Stack>

                    <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                      <Button variant="outlined" size="small" onClick={() => handleSeek(-10)} sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                        -10s
                      </Button>
                      <Button variant="outlined" size="small" onClick={() => handleSeek(-5)} sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                        -5s
                      </Button>
                      <Button variant="outlined" size="small" sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                        {playbackRate}x
                      </Button>
                      <Button variant="outlined" size="small" onClick={() => handleSeek(5)} sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                        +5s
                      </Button>
                      <Button variant="outlined" size="small" onClick={() => handleSeek(10)} sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                        +10s
                      </Button>
                    </Stack>

                    <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                      <Button 
                        variant="outlined" 
                        onClick={handleGetCurrentTime} 
                        sx={{ 
                          borderColor: '#3a3d47', 
                          color: '#fff', 
                          fontFamily: 'monospace',
                          fontSize: { xs: '0.7rem', sm: '0.875rem' },
                          px: { xs: 1, sm: 2 }
                        }}
                      >
                        getCurrentTime()
                      </Button>
                      <Button 
                        variant="outlined" 
                        onClick={handleGetDuration} 
                        sx={{ 
                          borderColor: '#3a3d47', 
                          color: '#fff', 
                          fontFamily: 'monospace',
                          fontSize: { xs: '0.7rem', sm: '0.875rem' },
                          px: { xs: 1, sm: 2 }
                        }}
                      >
                        getDuration()
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              </Box>
            </Grid>

            {/* Event Log */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: { xs: 2, md: 3 }, height: '100%' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography variant="h6">
                    Event Log ({trackingEvents.length})
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <IconButton size="small" onClick={exportEvents} sx={{ bgcolor: '#3a3d47', color: '#fff' }}>
                      <FileDownloadIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={clearEvents} sx={{ bgcolor: '#3a3d47', color: '#fff' }}>
                      <DeleteSweepIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={exportEvents} fullWidth sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                    Export
                  </Button>
                  <Button variant="outlined" startIcon={<DeleteSweepIcon />} onClick={clearEvents} fullWidth sx={{ borderColor: '#3a3d47', color: '#fff' }}>
                    Clear
                  </Button>
                </Stack>

                <Box
                  sx={{
                    bgcolor: '#1a1d29',
                    borderRadius: 1,
                    p: { xs: 1.5, md: 2 },
                    height: { xs: '400px', md: 'calc(100vh - 380px)' },
                    overflowY: 'auto',
                    '&::-webkit-scrollbar': { width: '6px' },
                    '&::-webkit-scrollbar-thumb': { background: '#3a3d47', borderRadius: '3px' },
                  }}
                >
                  {trackingEvents.length === 0 ? (
                    <Typography color="text.secondary" align="center" sx={{ py: 6 }}>
                      No events yet
                    </Typography>
                  ) : (
                    trackingEvents.slice().reverse().map((ev, i) => (
                      <Box
                        key={i}
                        sx={{
                          borderLeft: `4px solid ${getEventColor(ev.event)}`,
                          pl: 2,
                          py: 0.8,
                          mb: 0.5,
                        }}
                      >
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Typography variant="caption" sx={{ color: '#888', fontFamily: 'monospace', minWidth: '85px' }}>
                            {formatTimestamp(ev.timestamp)}
                          </Typography>
                          <Typography variant="body2" sx={{ color: getEventColor(ev.event), fontWeight: 600 }}>
                            {ev.event}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#ccc' }}>
                            {ev.message}
                          </Typography>
                        </Stack>
                      </Box>
                    ))
                  )}
                </Box>
              </Box>
            </Grid>

          </Grid>
        </Box>
      </Grid>
    </Grid>
  );
};

export default YouTubePlayer;