# Video Synchronization Features

## Nuove Funzionalità Implementate

### 1. Timeline Sincronizzata con Video

La timeline ora è completamente sincronizzata con i video player. I tre progetti (WAKE UP, Floatin', RINSE & REPEAT) sono posizionati sulla timeline con le loro durate reali.

**Struttura Timeline:**
```
[WAKE UP - 3:15] → [gap 5s] → [Floatin' - 2:45] → [gap 5s] → [RINSE & REPEAT - 4:20]
0s                200s                            370s                           630s
```

### 2. Playhead Draggabile

Il playhead rosso sulla timeline è ora completamente interattivo:

**Come usarlo:**
- **Drag & Drop**: Clicca e trascina il playhead per cercare nella timeline
- **Click sulla Timeline**: Clicca ovunque sulla timeline per saltare a quel punto
- **Cursore ew-resize**: Il cursore cambia per indicare che puoi trascinare

**Comportamento:**
- Il video salta automaticamente al punto selezionato
- Se il playhead è su un clip, quel video viene caricato nel SOURCE viewer
- Il timecode si aggiorna in tempo reale

### 3. Controlli di Playback

**Pulsanti nella Timeline:**
- **▶/⏸**: Play/Pause - Controlla la riproduzione video
- **🔍-**: Zoom Out - Riduce il zoom della timeline (1-10x)
- **🔍+**: Zoom In - Aumenta il zoom della timeline (1-10x)

**Zoom Dinamico:**
Il fattore di zoom (default: 3 pixel/secondo) permette di vedere più o meno dettagli:
- Zoom 1: Vista panoramica completa
- Zoom 10: Vista dettagliata frame-by-frame

### 4. Video Embedding

Tutti e tre i video sono ora correttamente embedded:

**WAKE UP** (YouTube)
- URL: `https://www.youtube.com/watch?v=EIfyUGRkZWw`
- Durata: 3:15 (195 secondi)
- Colore: Rosso (#FF0000)

**Floatin'** (YouTube)
- URL: `https://www.youtube.com/watch?v=7RT6zLpl7O4`
- Durata: 2:45 (165 secondi)
- Colore: Blu (#4A9EFF)

**RINSE & REPEAT** (Vimeo)
- URL: `https://vimeo.com/1108710622`
- Durata: 4:20 (260 secondi)
- Colore: Viola (#B84AFF)

### 5. Sincronizzazione Automatica

**Durante la riproduzione:**
1. Il video parte dal clip corrente
2. Il playhead avanza automaticamente
3. Il timecode si aggiorna in tempo reale (HH:MM:SS:FF)
4. Quando un clip finisce, passa automaticamente al successivo
5. Il SOURCE viewer carica automaticamente il video corretto

**Durante il seek:**
1. Trascina il playhead su un punto della timeline
2. Il sistema identifica quale clip è a quel punto
3. Carica automaticamente il video corretto nel SOURCE
4. Salta alla posizione corretta all'interno del clip

### 6. Indicatori di Stato

**Dock (barra inferiore):**
- **STATUS**: Cambia da "● READY" (rosso) a "● PLAYING" (verde)
- Indica lo stato di riproduzione in tempo reale

**VideoViewer:**
- **Timecode**: Formato professionale HH:MM:SS:FF (24fps)
- Si aggiorna 10 volte al secondo (progressInterval: 100ms)

**EffectsPanel:**
- Mostra automaticamente le info del progetto selezionato
- Title, Genre, Duration, Year, Platform
- Synopsis completa del video

### 7. Configurazione ReactPlayer

**YouTube:**
```javascript
{
  showinfo: 0,
  modestbranding: 1,
  controls: 0,
  rel: 0
}
```

**Vimeo:**
```javascript
{
  controls: false,
  byline: false,
  portrait: false,
  title: false
}
```

Configurazione ottimizzata per un'esperienza pulita e professionale, senza branding o controlli nativi.

## Flusso di Interazione

### Scenario 1: Selezione da Bins
1. Utente clicca su "Floatin'" nel BinsPanel
2. `setActiveProject(floatin')`
3. VideoViewer SOURCE carica il video YouTube
4. Timeline evidenzia il clip blu
5. Playhead salta all'inizio del clip (200s)

### Scenario 2: Click sulla Timeline
1. Utente clicca sulla timeline a 400s
2. Sistema calcola che è dentro "Floatin'" (200s-365s)
3. Carica "Floatin'" nel SOURCE
4. Seek a 400s - 200s = 200s dentro il clip
5. Video salta a 3:20 di "Floatin'"

### Scenario 3: Drag del Playhead
1. Utente trascina playhead da 0s a 500s
2. Durante il drag, `handleMouseMove` calcola continuamente la posizione
3. Sistema identifica "RINSE & REPEAT" (370s-630s)
4. Carica il video Vimeo
5. Seek a 500s - 370s = 130s nel video (2:10)

### Scenario 4: Riproduzione Continua
1. Utente preme Play (▶)
2. "WAKE UP" inizia a suonare
3. Playhead avanza automaticamente
4. A 195s, "WAKE UP" finisce
5. Sistema salta automaticamente a 200s
6. "Floatin'" inizia automaticamente
7. Processo continua fino a "RINSE & REPEAT"
8. A 630s, playback si ferma (fine timeline)

## Struttura dello State

```javascript
// App.jsx
const [activeProject, setActiveProject] = useState(null);    // Progetto corrente
const [currentTime, setCurrentTime] = useState(0);           // Tempo in secondi
const [duration, setDuration] = useState(0);                 // Durata totale
const [playing, setPlaying] = useState(false);               // Play/Pause

// Timeline.jsx
const [isDragging, setIsDragging] = useState(false);         // Stato drag
const [zoom, setZoom] = useState(3);                         // Pixel per secondo

// VideoViewer.jsx
const [currentTime, setCurrentTime] = useState(0);           // Tempo locale
const [duration, setDuration] = useState(0);                 // Durata video
```

## Calcoli Chiave

### Timeline Position → Time
```javascript
const time = clickX / zoom;
```

### Time → Timeline Position
```javascript
const position = time * zoom;
```

### Global Time → Clip Time
```javascript
const clipTime = globalTime - clip.start;
```

### Clip Time → Global Time
```javascript
const globalTime = clip.start + clipTime;
```

## Prestazioni

**Aggiornamenti:**
- Playhead: 100ms interval (10 FPS)
- Drag: Immediato (event-driven)
- Seek: < 500ms (dipende da YouTube/Vimeo)

**Ottimizzazioni:**
- useRef per player refs (no re-render)
- Memoizzazione clip calculations
- Event delegation per timeline click
- CSS transform per playhead (GPU-accelerated)

## Browser Compatibility

- ✅ Chrome/Edge: Pieno supporto
- ✅ Firefox: Pieno supporto  
- ✅ Safari: Pieno supporto
- ⚠️ Mobile: Desktop-only per ora (drag potrebbe richiedere touch events)

## Prossimi Miglioramenti Possibili

- [ ] Waveform audio sulla timeline
- [ ] Markers personalizzabili
- [ ] Multi-clip selection
- [ ] Ripple/roll editing
- [ ] Snap-to-edge quando si draggano clip
- [ ] Keyboard shortcuts (Space = play, J/K/L)
- [ ] Picture-in-picture mode
- [ ] Fullscreen video viewer
- [ ] Export/render functionality

---

**Status**: ✅ Completamente Funzionale
**Test**: Apri http://localhost:5173 e prova tutte le funzionalità
