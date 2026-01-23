# Sharpteeth Entertainment - Editing Suite

A React-based portfolio interface that simulates Avid Media Composer's professional editing environment, showcasing Sharpteeth Entertainment's video projects.

## Features

- **Avid-Style Interface**: Professional NLE (Non-Linear Editor) layout with bins, dual video viewers, timeline, and effects panel
- **Project Management**: Browse and select projects from the bins panel
- **Video Playback**: Integrated YouTube and Vimeo player support via ReactPlayer
- **Timeline Visualization**: Color-coded clips representing different projects
- **Professional Color Palette**: Dark UI inspired by Avid Media Composer

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React** - UI framework
- **CSS Modules** - Scoped styling
- **React Player** - Video embedding support

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

Visit http://localhost:5173

### Build
```bash
npm run build
```

## Layout

The interface uses a 4-row grid layout:

1. **Menu Bar** (40px) - File, Edit, Clip, Bin, Tools, Windows, Help
2. **Content Area** (flexible) - 4-column layout:
   - Bins Panel (250px) - Project browser
   - Source Viewer (1fr) - Selected project preview
   - Program Viewer (1fr) - Showreel playback
   - Effects Panel (220px) - Project info
3. **Timeline** (300px) - Multi-track timeline with clips
4. **Dock** (80px) - Tool shortcuts and status

## Credits

**Company**: Sharpteeth Entertainment
**Tagline**: Bite into Cinema
**Contact**: sharpteethentertainment@gmail.com
**Instagram**: @sharpteehent
