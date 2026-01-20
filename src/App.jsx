import { useState, useRef, useEffect } from 'react';
import styles from './App.module.css';
import MenuBar from './components/MenuBar';
import BinsPanel from './components/BinsPanel';
import VideoViewer from './components/VideoViewer';
import Timeline from './components/Timeline';
import EffectsPanel from './components/EffectsPanel';
import Dock from './components/Dock';
import projectsData from './data/projects.json';

function App() {
  const [activeProject, setActiveProject] = useState(projectsData.projects[0]); // Start with first project
  const [currentTime, setCurrentTime] = useState(0); // Current playback time in seconds
  const [duration, setDuration] = useState(0); // Total duration
  const [playing, setPlaying] = useState(false);

  const sourcePlayerRef = useRef(null);
  const programPlayerRef = useRef(null);
  const isChangingPlayingStateRef = useRef(false);

  // Convert duration strings (MM:SS) to seconds
  const durationToSeconds = (durationStr) => {
    const parts = durationStr.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    return 0;
  };

  // Build timeline clips from projects data
  const timelineClips = [
    {
      id: 1,
      project: projectsData.projects[0], // WAKE UP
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
      project: projectsData.projects[2], // RINSE & REPEAT
      title: projectsData.projects[2].title,
      color: projectsData.projects[2].timeline_color,
      start: durationToSeconds(projectsData.projects[0].duration) +
             durationToSeconds(projectsData.projects[1].duration) + 10, // 5 sec gaps
      duration: durationToSeconds(projectsData.projects[2].duration),
      track: 'v1'
    }
  ];

  // Calculate total timeline duration
  const totalDuration = timelineClips.reduce((max, clip) =>
    Math.max(max, clip.start + clip.duration), 0
  );

  const getVideoUrl = (project) => {
    if (!project) return null;
    let url = null;
    if (project.platform === 'youtube') {
      // ReactPlayer handles YouTube URLs - use watch format
      url = `https://www.youtube.com/watch?v=${project.video_id}`;
    } else if (project.platform === 'vimeo') {
      url = `https://vimeo.com/${project.video_id}`;
    }
    console.log('🎬 Video URL for', project?.title, ':', url);
    return url;
  };

  // Handle playhead seek
  const handleSeek = (time) => {
    setCurrentTime(time);

    // Find which clip is at this time
    const activeClip = timelineClips.find(clip =>
      time >= clip.start && time < clip.start + clip.duration
    );

    if (activeClip && activeClip.project) {
      setActiveProject(activeClip.project);

      // Calculate time within the clip
      const clipTime = time - activeClip.start;

      // Seek the source player to this time (wait for player to be ready)
      setTimeout(() => {
        if (sourcePlayerRef.current && typeof sourcePlayerRef.current.seekTo === 'function') {
          sourcePlayerRef.current.seekTo(clipTime, 'seconds');
        }
      }, 300);
    }
  };

  // Handle progress update from video player
  const handleProgress = (state) => {
    console.log('📊 Progress update:', state.playedSeconds, 'playing:', playing);

    if (!playing) return;

    const activeClip = timelineClips.find(clip =>
      clip.project?.id === activeProject?.id
    );

    if (activeClip) {
      const timelineTime = activeClip.start + state.playedSeconds;
      console.log('⏱️ Setting timeline time:', timelineTime);
      setCurrentTime(timelineTime);

      // Check if we've reached the end of this clip
      if (state.playedSeconds >= activeClip.duration - 0.5) { // Small buffer
        // Move to next clip
        const currentIndex = timelineClips.findIndex(clip => clip.id === activeClip.id);
        const nextClip = timelineClips[currentIndex + 1];

        if (nextClip) {
          setActiveProject(nextClip.project);
          setCurrentTime(nextClip.start);
          setTimeout(() => {
            if (sourcePlayerRef.current && typeof sourcePlayerRef.current.seekTo === 'function') {
              sourcePlayerRef.current.seekTo(0, 'seconds');
            }
          }, 300);
        } else {
          setPlaying(false);
        }
      }
    }
  };

  // Handle play/pause toggle
  const handlePlayPause = () => {
    // Prevent rapid state changes that cause AbortError
    if (isChangingPlayingStateRef.current) {
      console.log('⏸️ Ignoring rapid play/pause toggle');
      return;
    }

    isChangingPlayingStateRef.current = true;
    const newPlayingState = !playing;

    console.log(newPlayingState ? '▶️ Starting playback' : '⏸️ Pausing playback');
    setPlaying(newPlayingState);

    // If starting playback and no project is selected, select the first one
    if (newPlayingState && !activeProject) {
      setActiveProject(projectsData.projects[0]);
      setCurrentTime(0);
    }

    // Reset the debounce flag after a delay
    setTimeout(() => {
      isChangingPlayingStateRef.current = false;
    }, 500);
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Spacebar for play/pause
      if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        handlePlayPause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playing, activeProject]); // Dependencies for handlePlayPause

  return (
    <div className={styles.appContainer}>
      <MenuBar />

      <div className={styles.contentArea}>
        <BinsPanel
          projects={projectsData.projects}
          activeProject={activeProject}
          onSelectProject={setActiveProject}
        />

        <VideoViewer
          title="SOURCE"
          videoUrl={getVideoUrl(activeProject)}
          playing={playing}
          onProgress={handleProgress}
          playerRef={sourcePlayerRef}
        />

        <VideoViewer
          title="PROGRAM"
          videoUrl={`https://www.youtube.com/watch?v=${projectsData.showreel.video_id}`}
          playing={false}
          playerRef={programPlayerRef}
        />

        <EffectsPanel activeProject={activeProject} />
      </div>

      <Timeline
        clips={timelineClips}
        currentTime={currentTime}
        totalDuration={totalDuration}
        playing={playing}
        onSeek={handleSeek}
        onPlayPause={handlePlayPause}
        onClipClick={(clip) => {
          setActiveProject(clip.project);
          setCurrentTime(clip.start);
          setTimeout(() => {
            if (sourcePlayerRef.current && typeof sourcePlayerRef.current.seekTo === 'function') {
              sourcePlayerRef.current.seekTo(0, 'seconds');
            }
          }, 300);
        }}
      />

      <Dock playing={playing} />
    </div>
  );
}

export default App;
