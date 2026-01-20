import { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import styles from './VideoViewer.module.css';

function VideoViewer({ title, videoUrl, playing = false, onProgress, playerRef }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Reset ready state when video URL changes
  useEffect(() => {
    console.log('VideoViewer: URL changed to', videoUrl);
    setIsReady(false);
  }, [videoUrl]);

  const formatTimecode = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 24); // 24fps

    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
  };

  const handleProgress = (state) => {
    setCurrentTime(state.playedSeconds);
    if (onProgress) {
      onProgress(state);
    }
  };

  const handleDuration = (duration) => {
    console.log('⏱️ VideoViewer: Duration set to', duration);
    setDuration(duration);
  };

  const handleReady = () => {
    console.log('✅ VideoViewer: Player READY for', videoUrl);
    console.log('Player ref:', playerRef?.current);
    console.log('Player ref methods:', playerRef?.current ? Object.keys(playerRef.current) : 'no ref');

    // Force a check on the internal player
    if (playerRef?.current) {
      const internalPlayer = playerRef.current.getInternalPlayer();
      console.log('Internal player:', internalPlayer);
    }

    setIsReady(true);
  };

  const handleError = (error) => {
    // Suppress AbortError - this is normal when rapidly toggling play/pause
    if (error && error.name === 'AbortError') {
      console.log('⚠️ VideoViewer: AbortError (normal during play/pause toggle)');
      return;
    }
    console.error('❌ VideoViewer: Player ERROR for', videoUrl, error);
    setIsReady(true); // Remove loading overlay even on error
  };

  const handleStart = () => {
    console.log('▶️ VideoViewer: Player STARTED for', videoUrl);
  };

  return (
    <div className={styles.videoViewer}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
      </div>

      <div className={styles.videoContainer}>
        {videoUrl ? (
          <>
            <ReactPlayer
              ref={playerRef}
              url={videoUrl}
              width="100%"
              height="100%"
              controls={false}
              playing={playing}
              progressInterval={100}
              onProgress={handleProgress}
              onReady={handleReady}
              onStart={handleStart}
              onError={handleError}
              config={{
                youtube: {
                  playerVars: {
                    modestbranding: 1,
                    controls: 0,
                    rel: 0,
                    showinfo: 0,
                    fs: 0,
                    disablekb: 1
                  },
                  embedOptions: {
                    host: 'https://www.youtube-nocookie.com'
                  }
                },
                vimeo: {
                  playerOptions: {
                    controls: false,
                    byline: false,
                    portrait: false,
                    title: false
                  }
                }
              }}
            />
            {!isReady && (
              <div className={styles.loadingOverlay}>
                <div className={styles.loadingText}>Loading...</div>
              </div>
            )}
          </>
        ) : (
          <div className={styles.placeholder}>
            <div className={styles.placeholderText}>NO CLIP LOADED</div>
          </div>
        )}
      </div>

      <div className={styles.timecode}>
        {formatTimecode(currentTime)}
      </div>
    </div>
  );
}

export default VideoViewer;
