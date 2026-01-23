import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import styles from './App.module.css';
import MenuBar from './components/MenuBar';
import BinsPanel from './components/BinsPanel';
import VideoViewerIframe from './components/VideoViewerIframe';
import ProgramViewer from './components/ProgramViewer';
import Timeline from './components/Timeline';
import EffectsPanel from './components/EffectsPanel';
import Dock from './components/Dock';
import MobileLanding from './components/MobileLanding';
import projectsData from './data/projects.json';

function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeProject, setActiveProject] = useState(projectsData.projects[0]); // Start with RINSE & REPEAT (first clip in timeline)
  const [currentTime, setCurrentTime] = useState(0); // Current playback time in seconds
  const [duration, setDuration] = useState(0); // Total duration
  const [playing, setPlaying] = useState(false);
  const [audioState, setAudioState] = useState({ muted: false, pan: 'center' });
  const [activeTab, setActiveTab] = useState('info'); // Effects panel active tab

  const sourcePlayerRef = useRef(null);
  const programPlayerRef = useRef(null);
  const isChangingPlayingStateRef = useRef(false);
  const lastProgressUpdate = useRef(0);
  const [sourceSeekTime, setSourceSeekTime] = useState(null);
  const lastSeekTime = useRef(0);
  const arrowKeyHeldRef = useRef(null);
  const arrowIntervalRef = useRef(null);
  const isManualSeekingRef = useRef(false);

  // Convert duration strings (MM:SS) to seconds
  const durationToSeconds = (durationStr) => {
    const parts = durationStr.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    return 0;
  };

  // Build timeline clips from projects data (memoized to prevent unnecessary re-renders)
  const timelineClips = useMemo(() => [
    {
      id: 1,
      project: projectsData.projects[0], // RINSE & REPEAT
      title: projectsData.projects[0].title,
      color: projectsData.projects[0].timeline_color,
      start: 0,
      duration: durationToSeconds(projectsData.projects[0].duration),
      track: 'v1'
    },
    {
      id: 2,
      project: projectsData.projects[1], // Floatin'
      title: projectsData.projects[1].title,
      color: projectsData.projects[1].timeline_color,
      start: durationToSeconds(projectsData.projects[0].duration) + 5, // 5 sec gap
      duration: durationToSeconds(projectsData.projects[1].duration),
      track: 'v1'
    },
    {
      id: 3,
      project: projectsData.projects[2], // WAKE UP
      title: projectsData.projects[2].title,
      color: projectsData.projects[2].timeline_color,
      start: durationToSeconds(projectsData.projects[0].duration) +
             durationToSeconds(projectsData.projects[1].duration) + 10, // 5 sec gaps
      duration: durationToSeconds(projectsData.projects[2].duration),
      track: 'v1'
    }
  ], []); // Empty deps - projects data is static

  // Calculate total timeline duration (memoized)
  const totalDuration = useMemo(() =>
    timelineClips.reduce((max, clip) =>
      Math.max(max, clip.start + clip.duration), 0
    ), [timelineClips]);

  // Memoize video URL computation
  const getVideoUrl = useCallback((project) => {
    if (!project) return null;
    let url = null;
    if (project.platform === 'youtube') {
      // ReactPlayer handles YouTube URLs - use watch format
      url = `https://www.youtube.com/watch?v=${project.video_id}`;
    } else if (project.platform === 'vimeo') {
      url = `https://vimeo.com/${project.video_id}`;
    }
    return url;
  }, []);

  // Handle playhead seek with optimized update strategy
  const handleSeek = (time) => {
    // Block progress updates during manual seek
    isManualSeekingRef.current = true;

    // Update UI immediately
    setCurrentTime(time);

    // Find which clip is at this time
    const activeClip = timelineClips.find(clip =>
      time >= clip.start && time < clip.start + clip.duration
    );

    if (activeClip && activeClip.project) {
      // Check if we're switching to a different project
      const isNewProject = activeClip.project.id !== activeProject?.id;

      // Calculate time within the clip
      const clipTime = time - activeClip.start;

      if (isNewProject) {
        // Switching projects - update project first, then seek
        setActiveProject(activeClip.project);
        setSourceSeekTime(null);
        requestAnimationFrame(() => {
          setSourceSeekTime(clipTime);
          // Re-enable progress updates after seek completes
          setTimeout(() => {
            isManualSeekingRef.current = false;
          }, 100);
        });
      } else {
        // Same project - direct immediate seek with no throttling for minimum latency
        setSourceSeekTime(clipTime);
        // Re-enable progress updates after seek completes
        setTimeout(() => {
          isManualSeekingRef.current = false;
        }, 100);
      }
    } else {
      // In a gap between clips - pause playback and clear active project
      setPlaying(false);
      setActiveProject(null);
      isManualSeekingRef.current = false;
    }
  };

  // Handle progress update from video player (optimized with throttling)
  const handleProgress = (state) => {
    // Don't update if user is manually seeking
    if (isManualSeekingRef.current) return;

    // Minimal throttling (33ms = ~30fps) for ultra-smooth feedback
    const now = Date.now();
    if (now - lastProgressUpdate.current < 33) return;
    lastProgressUpdate.current = now;

    if (!playing) return;

    const activeClip = timelineClips.find(clip =>
      clip.project?.id === activeProject?.id
    );

    if (activeClip) {
      const timelineTime = activeClip.start + state.playedSeconds;
      setCurrentTime(timelineTime);

      // Check if we've reached the end of this clip
      if (state.playedSeconds >= activeClip.duration - 0.1) { // Small buffer
        // Stop playback at the end of each clip (don't auto-advance)
        setPlaying(false);
        setCurrentTime(activeClip.start + activeClip.duration);
      }
    }
  };

  // Handle play/pause toggle (memoized to prevent keyboard handler recreation)
  const handlePlayPause = useCallback(() => {
    // Prevent rapid state changes that cause AbortError
    if (isChangingPlayingStateRef.current) {
      return;
    }

    isChangingPlayingStateRef.current = true;
    isManualSeekingRef.current = true;

    setPlaying(prev => {
      const newPlayingState = !prev;

      // If starting playback and no project is selected, select the first clip (RINSE & REPEAT)
      if (newPlayingState && !activeProject) {
        setActiveProject(projectsData.projects[0]); // RINSE & REPEAT
        setCurrentTime(0);
      }

      return newPlayingState;
    });

    // Reset the flags after a delay
    setTimeout(() => {
      isChangingPlayingStateRef.current = false;
      isManualSeekingRef.current = false;
    }, 200); // Shorter delay for more responsive playback
  }, [activeProject]);

  // Memoize frame time constant
  const frameTime = useMemo(() => 1 / 24, []); // 24fps for frame-by-frame navigation

  // Memoize movePlayhead to prevent keyboard handler recreation
  const movePlayhead = useCallback((direction) => {
    setCurrentTime(prev => {
      const newTime = direction === 'left'
        ? Math.max(0, prev - frameTime)
        : Math.min(totalDuration, prev + frameTime);

      // Find active clip and update seek time
      const activeClip = timelineClips.find(clip =>
        newTime >= clip.start && newTime < clip.start + clip.duration
      );

      if (activeClip) {
        const clipTime = newTime - activeClip.start;
        setSourceSeekTime(clipTime);
        if (activeClip.project?.id !== activeProject?.id) {
          setActiveProject(activeClip.project);
        }
      }

      return newTime;
    });
  }, [frameTime, totalDuration, timelineClips, activeProject]);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {

    const handleKeyDown = (e) => {
      // Ignore if typing in input/textarea
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Spacebar for play/pause
      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      }

      // M for mute toggle
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setAudioState(prev => ({ ...prev, muted: !prev.muted }));
      }

      // I for Info tab
      if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        setActiveTab('info');
      }

      // C for Credits tab
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        setActiveTab('effects');
      }

      // D for Description tab
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setActiveTab('audio');
      }

      // @ for Contact (open email)
      if (e.key === '@') {
        e.preventDefault();
        window.location.href = 'mailto:sharpteethenterteinment@gmail.com';
      }

      // 1 for RINSE & REPEAT (projectsData.projects[0])
      if (e.key === '1') {
        e.preventDefault();
        const clip = timelineClips.find(c => c.id === 1);
        if (clip) {
          setActiveProject(clip.project);
          setCurrentTime(clip.start);
          setSourceSeekTime(0);
          setPlaying(true);
        }
      }

      // 2 for Floatin' (projectsData.projects[1])
      if (e.key === '2') {
        e.preventDefault();
        const clip = timelineClips.find(c => c.id === 2);
        if (clip) {
          setActiveProject(clip.project);
          setCurrentTime(clip.start);
          setSourceSeekTime(0);
          setPlaying(true);
        }
      }

      // 3 for WAKE UP (projectsData.projects[2])
      if (e.key === '3') {
        e.preventDefault();
        const clip = timelineClips.find(c => c.id === 3);
        if (clip) {
          setActiveProject(clip.project);
          setCurrentTime(clip.start);
          setSourceSeekTime(0);
          setPlaying(true);
        }
      }

      // Arrow keys - Frame-by-frame navigation with hold support
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();

        const direction = e.key === 'ArrowLeft' ? 'left' : 'right';

        // If key is already held, ignore (prevent key repeat)
        if (arrowKeyHeldRef.current === direction) return;

        arrowKeyHeldRef.current = direction;

        // Move immediately on first press
        movePlayhead(direction);

        // Start continuous movement after short delay
        setTimeout(() => {
          if (arrowKeyHeldRef.current === direction) {
            arrowIntervalRef.current = setInterval(() => {
              movePlayhead(direction);
            }, 50); // 20fps for smooth held movement
          }
        }, 300); // 300ms delay before continuous movement
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        arrowKeyHeldRef.current = null;
        if (arrowIntervalRef.current) {
          clearInterval(arrowIntervalRef.current);
          arrowIntervalRef.current = null;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (arrowIntervalRef.current) {
        clearInterval(arrowIntervalRef.current);
      }
    };
  }, [movePlayhead, timelineClips, activeProject, handlePlayPause]); // Added handlePlayPause

  // Show mobile landing page on mobile devices
  if (isMobile) {
    return <MobileLanding />;
  }

  return (
    <div className={styles.appContainer}>
      <header>
        <MenuBar />
      </header>

      <main className={styles.contentArea} role="main" aria-label="Video editing workspace">
        <section aria-label="Project bins">
          <BinsPanel
            projects={projectsData.projects}
            activeProject={activeProject}
            onSelectProject={setActiveProject}
          />
        </section>

        <section aria-label="Video viewers">
          <VideoViewerIframe
          title="SOURCE"
          videoUrl={getVideoUrl(activeProject)}
          playing={playing}
          seekTime={sourceSeekTime}
          muted={audioState.muted}
          audioPan={audioState.pan}
          onProgress={handleProgress}
          onReady={(player) => {
            sourcePlayerRef.current = player;
          }}
        />

        <ProgramViewer
          title="PROGRAM"
        />
        </section>

        <aside aria-label="Effects panel">
          <EffectsPanel
            activeProject={activeProject}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </aside>
      </main>

      <footer aria-label="Timeline controls">
        <Timeline
        clips={timelineClips}
        currentTime={currentTime}
        totalDuration={totalDuration}
        playing={playing}
        muted={audioState.muted}
        onSeek={handleSeek}
        onPlayPause={handlePlayPause}
        onAudioChange={setAudioState}
        onClipClick={(clip) => {
          setActiveProject(clip.project);
          setCurrentTime(clip.start);
          setSourceSeekTime(0); // Seek to start of the clip
        }}
      />

      </footer>

      <Dock playing={playing} />
    </div>
  );
}

export default App;
