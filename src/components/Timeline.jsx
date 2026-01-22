import { useState, useRef, useEffect, useMemo } from 'react';
import styles from './Timeline.module.css';
import ContextMenu from './ContextMenu';

function Timeline({ clips, currentTime, totalDuration, playing, onSeek, onPlayPause, onClipClick, onAudioChange, muted }) {
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(3); // pixels per second
  const [selectedClipId, setSelectedClipId] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [audioPan, setAudioPan] = useState('center'); // 'center', 'left', 'right'
  const timelineRef = useRef(null);
  const rafRef = useRef(null);
  const pendingSeekRef = useRef(null);

  // Use controlled muted state from parent
  const isMuted = muted !== undefined ? muted : false;

  // Notify parent of audio changes
  useEffect(() => {
    if (onAudioChange) {
      onAudioChange({ muted: isMuted, pan: audioPan });
    }
  }, [isMuted, audioPan, onAudioChange]);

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
      const clampedTime = Math.max(0, Math.min(time, totalDuration));

      // Store pending seek and use requestAnimationFrame for smooth 60fps updates
      pendingSeekRef.current = clampedTime;

      if (!rafRef.current && onSeek) {
        rafRef.current = requestAnimationFrame(() => {
          if (pendingSeekRef.current !== null) {
            onSeek(pendingSeekRef.current);
            pendingSeekRef.current = null;
          }
          rafRef.current = null;
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      // Cancel any pending animation frame
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      pendingSeekRef.current = null;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isDragging, zoom, totalDuration, onSeek]);

  // Generate ruler timecodes (memoized for performance)
  const rulerMarkers = useMemo(() => {
    const markers = [];
    const step = 60; // Every 60 seconds (1 minute)
    // Generate markers up to at least 20 minutes or totalDuration, whichever is greater
    const minDisplayTime = Math.max(totalDuration, 20 * 60); // 20 minutes minimum
    for (let i = 0; i <= Math.ceil(minDisplayTime / step); i++) {
      const time = i * step;
      markers.push({
        time,
        position: time * zoom,
        label: formatTimecode(time)
      });
    }
    return markers;
  }, [zoom, totalDuration]);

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
            title="Zoom Out"
          >
            -
          </button>
          <span className={styles.zoomLevel}>{Math.round((zoom / 10) * 100)}%</span>
          <button
            className={styles.controlBtn}
            onClick={() => setZoom(Math.min(10, zoom + 1))}
            title="Zoom In"
          >
            +
          </button>
        </div>
      </div>

      <div className={styles.timelineContent}>
        <div className={styles.tracksPanel}>
          <div className={styles.track}>
            <div className={styles.trackLabel}>V1</div>
            <div className={styles.trackControls}>
              <button
                className={`${styles.trackBtn} ${isMuted ? styles.active : ''}`}
                onClick={() => {
                  if (onAudioChange) {
                    onAudioChange({ muted: !isMuted, pan: audioPan });
                  }
                }}
                title="Mute Audio (M)"
              >
                M
              </button>
            </div>
          </div>
          <div className={styles.track}>
            <div className={styles.trackLabel}>A1</div>
            <div className={styles.trackControls}></div>
          </div>
          <div className={styles.track}>
            <div className={styles.trackLabel}>A2</div>
            <div className={styles.trackControls}></div>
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
                  className={`${styles.clip} ${selectedClipId === clip.id ? styles.selected : ''}`}
                  style={{
                    left: `${clip.start * zoom}px`,
                    width: `${clip.duration * zoom}px`,
                    background: clip.color,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedClipId(clip.id);
                    onClipClick?.(clip);
                  }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedClipId(clip.id);
                    setContextMenu({
                      x: e.clientX,
                      y: e.clientY,
                      clipId: clip.id
                    });
                  }}
                  title={clip.title}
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

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={[
            {
              label: 'Cut',
              shortcut: '⌘X',
              action: () => console.log('Cut clip', contextMenu.clipId)
            },
            {
              label: 'Copy',
              shortcut: '⌘C',
              action: () => console.log('Copy clip', contextMenu.clipId)
            },
            {
              label: 'Delete',
              shortcut: '⌫',
              action: () => console.log('Delete clip', contextMenu.clipId)
            },
            { divider: true },
            {
              label: 'Duplicate',
              shortcut: '⌘D',
              action: () => console.log('Duplicate clip', contextMenu.clipId)
            },
            { divider: true },
            {
              label: 'Properties',
              shortcut: null,
              action: () => console.log('Show properties', contextMenu.clipId)
            }
          ]}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  );
}

export default Timeline;
