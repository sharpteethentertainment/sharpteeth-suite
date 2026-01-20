import { useState, useRef, useEffect } from 'react';
import styles from './Timeline.module.css';

function Timeline({ clips, currentTime, totalDuration, playing, onSeek, onPlayPause, onClipClick }) {
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(3); // pixels per second
  const timelineRef = useRef(null);

  // Calculate playhead position in pixels
  const playheadPosition = currentTime * zoom;

  const formatTimecode = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleTimelineClick = (e) => {
    if (!timelineRef.current) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const time = x / zoom;

    if (onSeek) {
      onSeek(Math.max(0, Math.min(time, totalDuration)));
    }
  };

  const handlePlayheadMouseDown = (e) => {
    e.stopPropagation();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const time = x / zoom;

      if (onSeek) {
        onSeek(Math.max(0, Math.min(time, totalDuration)));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, zoom, totalDuration, onSeek]);

  // Generate ruler timecodes
  const rulerMarkers = [];
  const step = 60; // Every 60 seconds (1 minute)
  for (let i = 0; i <= Math.ceil(totalDuration / step); i++) {
    const time = i * step;
    rulerMarkers.push({
      time,
      position: time * zoom,
      label: formatTimecode(time)
    });
  }

  return (
    <div className={styles.timeline}>
      <div className={styles.header}>
        <div className={styles.title}>TIMELINE</div>
        <div className={styles.timelineControls}>
          <button
            className={styles.controlBtn}
            onClick={onPlayPause}
          >
            {playing ? '⏸' : '▶'}
          </button>
          <button
            className={styles.controlBtn}
            onClick={() => setZoom(Math.max(1, zoom - 1))}
          >
            🔍-
          </button>
          <button
            className={styles.controlBtn}
            onClick={() => setZoom(Math.min(10, zoom + 1))}
          >
            🔍+
          </button>
        </div>
      </div>

      <div className={styles.timelineContent}>
        <div className={styles.tracksPanel}>
          <div className={styles.track}>
            <div className={styles.trackLabel}>V1</div>
          </div>
          <div className={styles.track}>
            <div className={styles.trackLabel}>A1</div>
          </div>
          <div className={styles.track}>
            <div className={styles.trackLabel}>A2</div>
          </div>
        </div>

        <div
          className={styles.timelineArea}
          ref={timelineRef}
          onClick={handleTimelineClick}
        >
          <div className={styles.ruler}>
            {rulerMarkers.map((marker, index) => (
              <div
                key={index}
                className={styles.timecode}
                style={{ left: `${marker.position}px` }}
              >
                {marker.label}
              </div>
            ))}
          </div>

          <div className={styles.tracks}>
            <div className={styles.trackClips}>
              {clips?.map((clip) => (
                <div
                  key={clip.id}
                  className={styles.clip}
                  style={{
                    left: `${clip.start * zoom}px`,
                    width: `${clip.duration * zoom}px`,
                    background: clip.color,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onClipClick?.(clip);
                  }}
                >
                  <div className={styles.clipTitle}>{clip.title}</div>
                </div>
              ))}
            </div>
            <div className={styles.trackClips}></div>
            <div className={styles.trackClips}></div>
          </div>

          <div
            className={styles.playhead}
            style={{ left: `${playheadPosition}px` }}
            onMouseDown={handlePlayheadMouseDown}
          >
            <div className={styles.playheadHandle}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;
