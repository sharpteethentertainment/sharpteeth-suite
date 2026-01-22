import { useState, useEffect, useRef, useMemo, memo } from 'react';
import styles from './VideoViewer.module.css';

function VideoViewerIframe({ title, videoUrl, playing = false, onProgress, onReady, seekTime, muted = false, audioPan = 'center' }) {
  const [currentTime, setCurrentTime] = useState(0);
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const containerRef = useRef(null);

  const formatTimecode = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Get video ID from URL
  const getVideoId = (url) => {
    if (!url) return null;

    if (url.includes('youtube.com/watch')) {
      return url.split('v=')[1]?.split('&')[0];
    }
    if (url.includes('vimeo.com')) {
      return url.split('vimeo.com/')[1];
    }

    return null;
  };

  // Convert YouTube watch URL to embed URL
  const getEmbedUrl = (url) => {
    if (!url) return null;

    // YouTube - add enablejsapi for API control
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=0&controls=0&modestbranding=1&rel=0&showinfo=0&fs=0&iv_load_policy=3&disablekb=1&playsinline=1&mute=0`;
    }

    // Vimeo - add api parameter
    if (url.includes('vimeo.com')) {
      const videoId = url.split('vimeo.com/')[1];
      return `https://player.vimeo.com/video/${videoId}?api=1&autoplay=0&controls=0&byline=0&portrait=0&title=0`;
    }

    return url;
  };

  // Memoize computed values to prevent unnecessary re-renders
  const embedUrl = useMemo(() => getEmbedUrl(videoUrl), [videoUrl]);
  const videoId = useMemo(() => getVideoId(videoUrl), [videoUrl]);
  const isYouTube = useMemo(() => videoUrl?.includes('youtube.com'), [videoUrl]);
  const isVimeo = useMemo(() => videoUrl?.includes('vimeo.com'), [videoUrl]);

  // Load YouTube iframe API
  useEffect(() => {
    if (!isYouTube) return;

    // Load YouTube iframe API script
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    window.onYouTubeIframeAPIReady = () => {
      // YouTube API Ready
    };
  }, [isYouTube]);

  // Initialize YouTube player when iframe loads
  useEffect(() => {
    if (!isYouTube || !videoId) {
      // Clean up YouTube player when switching away from YouTube
      if (playerRef.current && playerRef.current.destroy) {
        // Destroying YouTube player (switching away)
        try {
          playerRef.current.destroy();
        } catch (e) {
          // Error destroying YouTube player
        }
        playerRef.current = null;
      }
      return;
    }

    // Cleanup previous YouTube player
    if (playerRef.current && playerRef.current.destroy) {
      // Destroying previous YouTube player
      try {
        playerRef.current.destroy();
      } catch (e) {
        console.log('Error destroying YouTube player:', e);
      }
      playerRef.current = null;
    }

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) {
        setTimeout(initPlayer, 50);
        return;
      }

      if (!containerRef.current) {
        setTimeout(initPlayer, 50);
        return;
      }

      // Initializing YouTube player

      // Create a div for YouTube to manage
      const playerDiv = document.createElement('div');
      playerDiv.id = `youtube-player-${videoId}`;
      containerRef.current.innerHTML = ''; // Clear any existing content
      containerRef.current.appendChild(playerDiv);

      playerRef.current = new window.YT.Player(playerDiv, {
        videoId: videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          fs: 0,
          iv_load_policy: 3,
          disablekb: 1,
          playsinline: 1,
          mute: 0,
          enablejsapi: 1,
          loop: 0,
          // Nasconde il tasto play rosso e i video suggeriti
          color: 'white',
          widget_referrer: null
        },
        events: {
          onReady: (event) => {
            if (onReady) onReady(event.target);

            // If seekTime is set, seek to it immediately
            if (seekTime !== null && seekTime !== undefined) {
              event.target.seekTo(seekTime, true);
            }
          },
          onStateChange: (event) => {
            // YouTube state change
          }
        }
      });
    };

    const timer = setTimeout(initPlayer, 50);
    return () => {
      clearTimeout(timer);
    };
  }, [isYouTube, videoId]); // Removed 'title' - shouldn't trigger reinit

  // Load Vimeo player API
  useEffect(() => {
    if (!isVimeo) return;

    if (!window.Vimeo) {
      const script = document.createElement('script');
      script.src = 'https://player.vimeo.com/api/player.js';
      document.head.appendChild(script);

      script.onload = () => {
        // Vimeo API loaded
      };
    }
  }, [isVimeo]);

  // Initialize Vimeo player
  useEffect(() => {
    if (!isVimeo) {
      // Clean up Vimeo player when switching away from Vimeo
      if (playerRef.current && playerRef.current.destroy) {
        // Destroying Vimeo player (switching away)
        try {
          playerRef.current.destroy();
        } catch (e) {
          // Error destroying Vimeo player
        }
        playerRef.current = null;
      }
      return;
    }

    // Cleanup previous Vimeo player
    if (playerRef.current && playerRef.current.destroy) {
      // Destroying previous Vimeo player
      try {
        playerRef.current.destroy();
      } catch (e) {
        console.log('Error destroying Vimeo player:', e);
      }
      playerRef.current = null;
    }

    if (!iframeRef.current) {
      // Waiting for iframe ref
      return;
    }

    const initVimeoPlayer = () => {
      if (!window.Vimeo) {
        // Waiting for Vimeo API to load
        setTimeout(initVimeoPlayer, 50);
        return;
      }

      // Initializing Vimeo player

      try {
        playerRef.current = new window.Vimeo.Player(iframeRef.current);

        playerRef.current.ready().then(async () => {
          if (onReady) onReady(playerRef.current);

          // If seekTime is set, seek to it immediately
          if (seekTime !== null && seekTime !== undefined) {
            await playerRef.current.setCurrentTime(seekTime);
          }
        }).catch(err => {
          // Vimeo player ready error
        });
      } catch (err) {
        // Error creating Vimeo player
      }
    };

    const timer = setTimeout(initVimeoPlayer, 100);
    return () => {
      clearTimeout(timer);
    };
  }, [isVimeo, videoId]); // Removed 'embedUrl' - memoized, shouldn't trigger reinit

  // Progress tracking
  useEffect(() => {
    if (!playing || !playerRef.current) {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      return;
    }

    progressIntervalRef.current = setInterval(async () => {
      if (isYouTube && playerRef.current?.getCurrentTime) {
        const time = await playerRef.current.getCurrentTime();
        setCurrentTime(time);
        if (onProgress) onProgress({ playedSeconds: time });
      } else if (isVimeo && playerRef.current?.getCurrentTime) {
        const time = await playerRef.current.getCurrentTime();
        setCurrentTime(time);
        if (onProgress) onProgress({ playedSeconds: time });
      }
    }, 100); // Optimized to 10fps for smooth playback with less CPU load

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [playing, isYouTube, isVimeo, onProgress]);

  // Handle seeking from parent
  useEffect(() => {
    if (seekTime === undefined || seekTime === null) return;
    if (!playerRef.current) {
      // Player not ready yet for seek
      return;
    }

    // Seeking to time - immediate execution for instant feedback
    if (isYouTube && playerRef.current.seekTo) {
      playerRef.current.seekTo(seekTime, true);
    } else if (isVimeo && playerRef.current.setCurrentTime) {
      playerRef.current.setCurrentTime(seekTime).catch(() => {
        // Silently handle seek errors
      });
    }
  }, [seekTime, isYouTube, isVimeo]);

  // Handle play/pause from parent with proper promise handling
  useEffect(() => {
    if (!playerRef.current) return;

    const handlePlayPause = async () => {
      try {
        if (playing) {
          if (isYouTube && playerRef.current.playVideo) {
            playerRef.current.playVideo();
          } else if (isVimeo && playerRef.current.play) {
            await playerRef.current.play();
          }
        } else {
          if (isYouTube && playerRef.current.pauseVideo) {
            playerRef.current.pauseVideo();
          } else if (isVimeo && playerRef.current.pause) {
            await playerRef.current.pause();
          }
        }
      } catch (error) {
        // Silently handle play/pause interruption errors
      }
    };

    handlePlayPause();
  }, [playing, isYouTube, isVimeo]);

  // Handle mute changes
  useEffect(() => {
    if (!playerRef.current) return;

    const handleMute = async () => {
      try {
        if (isYouTube) {
          if (muted && playerRef.current.mute) {
            playerRef.current.mute();
          } else if (!muted && playerRef.current.unMute) {
            playerRef.current.unMute();
          }
        } else if (isVimeo) {
          if (playerRef.current.setMuted) {
            await playerRef.current.setMuted(muted);
          }
        }
      } catch (error) {
        // Silently handle mute errors
      }
    };

    handleMute();
  }, [muted, isYouTube, isVimeo]);

  // Handle audio pan changes (volume balance)
  useEffect(() => {
    if (!playerRef.current) return;

    const handlePan = async () => {
      try {
        if (isYouTube && playerRef.current.setVolume) {
          // YouTube doesn't support stereo panning directly
          // We simulate it by adjusting volume
          if (audioPan === 'center') {
            playerRef.current.setVolume(100);
          } else if (audioPan === 'left') {
            // Reduce volume to simulate left pan
            playerRef.current.setVolume(70);
          } else if (audioPan === 'right') {
            // Reduce volume to simulate right pan
            playerRef.current.setVolume(70);
          }
        } else if (isVimeo && playerRef.current.setVolume) {
          // Vimeo also doesn't support stereo panning
          // We simulate it by adjusting volume
          if (audioPan === 'center') {
            await playerRef.current.setVolume(1);
          } else if (audioPan === 'left' || audioPan === 'right') {
            await playerRef.current.setVolume(0.7);
          }
        }
      } catch (error) {
        // Silently handle pan errors
      }
    };

    handlePan();
  }, [audioPan, isYouTube, isVimeo]);

  useEffect(() => {
    // URL changed
  }, [videoUrl, embedUrl]);

  return (
    <div className={styles.videoViewer}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
      </div>

      <div className={styles.videoContainer}>
        {embedUrl ? (
          <>
            {isYouTube ? (
              // YouTube: Let the API create and control the iframe
              <div
                ref={containerRef}
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
              />
            ) : isVimeo ? (
              // Vimeo: Use iframe directly with key to force remount
              <iframe
                key={videoId}
                ref={iframeRef}
                src={embedUrl}
                title={title}
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  backgroundColor: '#000'
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : null}
            {/* Overlay to block clicks on video - only for this container */}
            {isYouTube && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 2,
                  pointerEvents: 'all',
                  background: 'transparent'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
              />
            )}
          </>
        ) : (
          <div className={styles.placeholder}></div>
        )}
      </div>

      <div className={styles.timecode}>
        {formatTimecode(currentTime)}
      </div>
    </div>
  );
}

export default memo(VideoViewerIframe);
