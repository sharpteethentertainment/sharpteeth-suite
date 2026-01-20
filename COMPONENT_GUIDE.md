# Component Architecture Guide

## Component Hierarchy

```
App.jsx
├── MenuBar.jsx
├── contentArea (grid container)
│   ├── BinsPanel.jsx
│   ├── VideoViewer.jsx (SOURCE)
│   ├── VideoViewer.jsx (PROGRAM)
│   └── EffectsPanel.jsx
├── Timeline.jsx
└── Dock.jsx
```

## State Management

### App.jsx (Parent State)
```javascript
const [activeProject, setActiveProject] = useState(null);
const [timelineClips, setTimelineClips] = useState([]);
```

### Data Flow
```
User clicks project in BinsPanel
    ↓
onSelectProject(project) callback
    ↓
setActiveProject(project) in App.jsx
    ↓
activeProject prop → VideoViewer (SOURCE)
    ↓
ReactPlayer loads new video URL
```

## Component Props

### BinsPanel
```javascript
{
  projects: Array,          // from projects.json
  activeProject: Object,    // currently selected
  onSelectProject: Function // selection callback
}
```

### VideoViewer
```javascript
{
  title: String,    // "SOURCE" or "PROGRAM"
  videoUrl: String  // YouTube/Vimeo URL
}
```

### Timeline
```javascript
{
  clips: Array,         // timeline clips
  onClipClick: Function // clip selection callback
}
```

### EffectsPanel
```javascript
// No props - displays static info
```

### Dock
```javascript
// No props - displays tools and status
```

### MenuBar
```javascript
// No props - static menu
```

## Styling Pattern

Each component follows this pattern:

```javascript
// Component.jsx
import styles from './Component.module.css';

function Component() {
  return (
    <div className={styles.componentName}>
      <div className={styles.header}>...</div>
      <div className={styles.content}>...</div>
    </div>
  );
}
```

```css
/* Component.module.css */
.componentName {
  background: var(--bg-panel);
  border: 1px solid var(--border-dark);
}

.header {
  background: var(--bg-dark);
  color: var(--text-white);
}
```

## CSS Module Classes

### Common Patterns
- `.header` - Panel headers (all components)
- `.content` - Main content area
- `.title` - Section titles
- `.controlBtn` - Button elements
- `.active` - Active/selected state

### Grid Layouts
- `App.module.css` - Main 4-row grid
- `Timeline.module.css` - Tracks grid
- `Dock.module.css` - Tools flexbox

## Video URL Construction

```javascript
// In App.jsx
const getVideoUrl = (project) => {
  if (!project) return null;
  if (project.platform === 'youtube') {
    return `https://www.youtube.com/watch?v=${project.video_id}`;
  } else if (project.platform === 'vimeo') {
    return `https://vimeo.com/${project.video_id}`;
  }
  return null;
};
```

## Projects Data Structure

```javascript
// src/data/projects.json
{
  "showreel": {
    "video_id": "EIfyUGRkZWw",
    "platform": "youtube"
  },
  "projects": [
    {
      "id": 1,
      "title": "WAKE UP",
      "video_id": "EIfyUGRkZWw",
      "platform": "youtube",
      "timeline_color": "#FF0000"
    }
  ]
}
```

## Interactive Features

### BinsPanel
- Expand/collapse bins
- Project selection
- Active state highlight
- Color-coded indicators

### VideoViewer
- ReactPlayer integration
- Transport controls (UI only)
- Timecode display
- Placeholder state

### Timeline
- Mock clips display
- Color-coded by project
- Click to select
- Playhead indicator

### Dock
- Tool buttons (7 tools)
- Status indicators
- Project info display

### EffectsPanel
- Tab switching (Info/Effects/Audio)
- Property display
- Markers section

## Responsive Behavior

Fixed viewport design (100vh x 100vw):
- No mobile optimization
- Fixed panel widths
- Scrollable timeline
- Overflow handling

## CSS Variables Usage

```css
/* Always use variables for consistency */
background: var(--bg-panel);      /* Not: #2B2B2B */
color: var(--text-white);         /* Not: #FFFFFF */
border: 1px solid var(--border-dark); /* Not: #000000 */
```

## Event Handlers

### Project Selection
```javascript
// BinsPanel → App
onClick={() => onSelectProject(project)}

// App receives
setActiveProject(project)
```

### Clip Selection
```javascript
// Timeline → App
onClick={() => onClipClick(clip)}

// App handles
const project = projects.find(p => p.id === clip.id);
setActiveProject(project);
```

## Future Enhancement Hooks

### Add Real Playback Control
```javascript
// In VideoViewer
const [playing, setPlaying] = useState(false);
<ReactPlayer playing={playing} />
```

### Add Timeline Scrubbing
```javascript
// In Timeline
const [playheadPosition, setPlayheadPosition] = useState(0);
```

### Add Drag-and-Drop
```javascript
// In BinsPanel/Timeline
onDragStart, onDragOver, onDrop handlers
```

---

All components are modular and follow React best practices for easy maintenance and extension.
