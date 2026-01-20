# Guida Test Rapido

## URL Dev Server
http://localhost:5173

## Test Checklist

### ✅ Test 1: Embedding Video
1. Apri l'applicazione
2. Verifica che il video dello showreel sia visibile nel pannello "PROGRAM"
3. Clicca su "WAKE UP" nel BinsPanel
4. ✓ Il video dovrebbe apparire nel pannello "SOURCE"

### ✅ Test 2: Playhead Draggabile
1. Guarda la timeline in basso
2. Trova il playhead rosso (linea verticale)
3. Clicca e trascina il playhead a sinistra/destra
4. ✓ Il playhead dovrebbe muoversi fluidamente
5. ✓ Il timecode sotto il video dovrebbe aggiornarsi

### ✅ Test 3: Timeline Sync con Video
1. Trascina il playhead sul clip rosso "WAKE UP"
2. ✓ "WAKE UP" dovrebbe caricarsi nel SOURCE
3. Trascina il playhead sul clip blu "Floatin'"
4. ✓ "Floatin'" dovrebbe caricarsi nel SOURCE
5. Trascina il playhead sul clip viola "RINSE & REPEAT"
6. ✓ "RINSE & REPEAT" dovrebbe caricarsi nel SOURCE

### ✅ Test 4: Click Timeline
1. Clicca direttamente sulla timeline (non sul playhead)
2. ✓ Il playhead dovrebbe saltare al punto cliccato
3. ✓ Il video dovrebbe caricarsi e fare seek

### ✅ Test 5: Play/Pause
1. Clicca il pulsante ▶ nella timeline
2. ✓ Il playhead dovrebbe iniziare a muoversi
3. ✓ Il video dovrebbe iniziare a suonare
4. ✓ Lo status nel dock dovrebbe dire "● PLAYING" (verde)
5. Clicca ⏸
6. ✓ Tutto dovrebbe fermarsi

### ✅ Test 6: Zoom Timeline
1. Clicca 🔍+ nella timeline
2. ✓ I clip dovrebbero espandersi
3. Clicca 🔍- più volte
4. ✓ I clip dovrebbero comprimersi
5. ✓ Il playhead dovrebbe rimanere alla stessa posizione temporale

### ✅ Test 7: Project Info
1. Clicca "WAKE UP" nel bins
2. Guarda il pannello Effects a destra
3. ✓ Dovrebbe mostrare:
   - Title: WAKE UP
   - Genre: Music Video
   - Duration: 3:15
   - Year: 2024
   - Platform: youtube
   - Description: Synopsis completa

### ✅ Test 8: Clip Cambio Automatico
1. Posiziona il playhead alla fine di "WAKE UP" (~195s)
2. Premi Play ▶
3. ✓ Quando "WAKE UP" finisce, dovrebbe automaticamente passare a "Floatin'"
4. ✓ Il video dovrebbe cambiare automaticamente

### ✅ Test 9: Timecode Accuracy
1. Guarda il timecode sotto il video SOURCE
2. Premi Play
3. ✓ Dovrebbe contare: 00:00:00:00, 00:00:00:01, etc.
4. ✓ Formato: HH:MM:SS:FF (frames a 24fps)

### ✅ Test 10: Click su Clip
1. Clicca direttamente sul clip blu "Floatin'" nella timeline
2. ✓ "Floatin'" dovrebbe caricarsi nel SOURCE
3. ✓ Il playhead dovrebbe saltare all'inizio del clip

## Problemi Comuni

### Video non si carica
- Controlla la connessione internet
- YouTube/Vimeo potrebbero avere rate limiting
- Prova a ricaricare la pagina

### Playhead non si muove durante play
- Controlla la console browser (F12)
- Verifica che il video player sia caricato
- Prova a cambiare progetto

### Drag non funziona
- Assicurati di cliccare esattamente sul playhead rosso
- Il cursore dovrebbe diventare ↔ (ew-resize)
- Se non funziona, ricarica la pagina

## Dev Tools Console

Apri F12 e controlla eventuali errori nella console.

### Log Attesi (normali):
- ReactPlayer mounting messages
- Vite HMR updates

### Log Non Attesi (problemi):
- YouTube/Vimeo API errors
- CORS errors (non dovrebbero esserci)
- TypeError su refs (potrebbero indicare race conditions)

## Performance

### Metriche Attese:
- Initial Load: < 2s
- Playhead Drag: 60fps smooth
- Video Seek: < 500ms
- Timeline Zoom: Istantaneo

### Se Performance Scarse:
1. Chiudi altre tab pesanti
2. Disabilita estensioni browser
3. Riduci lo zoom della timeline
4. Prova in Chrome/Edge (migliori performance)

---

**Test Completati**: ___/10
**Problemi Trovati**: ___________
**Note**: _______________________
