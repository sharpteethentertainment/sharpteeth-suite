# Troubleshooting Guide

## Problema: Video non visibili

### Causa 1: Player non ancora pronto
**Soluzione**: Ora è stato aggiunto un loading indicator. Se vedi "Loading..." vuol dire che il video si sta caricando.

### Causa 2: Problema di connessione
**Soluzione**: 
1. Verifica la connessione internet
2. Controlla se YouTube/Vimeo sono accessibili dal tuo browser
3. Apri la console browser (F12) e cerca errori

### Causa 3: Nessun progetto selezionato
**Soluzione**: Ora il primo progetto (WAKE UP) viene selezionato automaticamente all'avvio.

## Problema: Play button non funziona

### Fix Applicati:
✅ Aggiunto `handlePlayPause()` dedicato
✅ Auto-selezione primo progetto se nessuno è selezionato
✅ Migliore gestione dello stato playing

### Come Testare:
1. Ricarica la pagina (⌘R / Ctrl+R)
2. Dovresti vedere "WAKE UP" caricato nel SOURCE
3. Clicca il pulsante ▶ nella timeline
4. Il video dovrebbe iniziare e il playhead muoversi

## Problema: Playhead non si muove

### Verifica:
1. Il video è caricato? (Vedi l'iframe YouTube/Vimeo?)
2. Il pulsante mostra ⏸ (pausa)? Se sì, è in play
3. Guarda il timecode sotto il video - si aggiorna?

### Soluzioni:
- **Se il timecode si aggiorna ma il playhead no**: Problema di rendering CSS - ricarica
- **Se il timecode non si aggiorna**: Il video non sta suonando - verifica console errori
- **Se il video è "Loading..."**: Aspetta che si carichi completamente

## Problema: Video si blocca tra clip

### Fix Applicati:
✅ Aggiunto buffer di 0.5s prima della fine del clip
✅ Timeout di 100ms prima del seek al clip successivo
✅ Migliore logica di trovamento del clip successivo

## Problema: Console Errors

### Errori Comuni:

#### "Cannot read property 'seekTo' of null"
**Causa**: Il player ref non è ancora pronto
**Fix**: Già gestito con check `if (sourcePlayerRef.current)`

#### "YouTube API Error"
**Causa**: Rate limiting o video privato
**Soluzione**: Aspetta qualche secondo e riprova

#### "Vimeo Error"
**Causa**: Video privato o embedding disabilitato
**Soluzione**: Verifica che il video Vimeo sia pubblico

## Debugging Steps

### 1. Apri Console Browser
```
Chrome/Edge: F12
Firefox: F12
Safari: ⌘⌥I
```

### 2. Controlla Network Tab
Cerca richieste a:
- `youtube.com/embed/`
- `player.vimeo.com/video/`

Status dovrebbe essere 200 (OK)

### 3. Controlla React DevTools
```bash
# Installa React DevTools extension
# Poi controlla lo stato dei componenti:
```

**App State:**
- `activeProject`: Dovrebbe essere il progetto corrente
- `playing`: true/false
- `currentTime`: Numero in secondi

**VideoViewer State:**
- `isReady`: Dovrebbe diventare true dopo il caricamento
- `currentTime`: Dovrebbe aggiornarsi durante play

### 4. Test Manuale ReactPlayer

Apri console e prova:
```javascript
// Verifica che ReactPlayer sia caricato
console.log(window.ReactPlayer);

// Testa manualmente il seek
// (Sostituisci con il tuo player ref)
sourcePlayerRef.current.seekTo(10, 'seconds');
```

## Performance Issues

### Playhead Lag
**Sintomo**: Il playhead si muove a scatti
**Causa**: Troppi re-render
**Fix**: Il `progressInterval` è già impostato a 100ms (10fps), dovrebbe essere smooth

### Video Buffering
**Sintomo**: Video si ferma per caricare
**Causa**: Connessione lenta
**Soluzione**: 
- Riduci qualità video nelle impostazioni YouTube
- Aspetta pre-buffer completo prima di play

## Hard Reset

Se nulla funziona:

```bash
# 1. Stop server
# Ctrl+C nel terminale

# 2. Clear cache
rm -rf node_modules/.vite

# 3. Reinstall
npm install

# 4. Restart
npm run dev

# 5. Hard reload browser
# Chrome: Ctrl+Shift+R / ⌘+Shift+R
# Firefox: Ctrl+F5
```

## Still Not Working?

### Check List:
- [ ] Browser aggiornato (Chrome 120+, Firefox 120+, Safari 17+)?
- [ ] JavaScript abilitato?
- [ ] Ad-blocker disabilitato?
- [ ] VPN/Proxy che potrebbe bloccare YouTube/Vimeo?
- [ ] Console mostra errori?
- [ ] Network tab mostra richieste fallite?

### Collect Debug Info:

1. **Browser & OS**:
   - Browser: _____________
   - Version: _____________
   - OS: _____________

2. **Console Errors**:
   ```
   (Copia/incolla errori qui)
   ```

3. **Network Tab**:
   - YouTube request status: _____
   - Vimeo request status: _____

4. **Video Test**:
   - WAKE UP loads? Yes/No
   - Floatin' loads? Yes/No
   - RINSE & REPEAT loads? Yes/No

## FAQ

**Q: Perché il PROGRAM viewer mostra sempre lo showreel?**
A: È intenzionale. Il PROGRAM è per vedere l'output finale (showreel), mentre SOURCE è per i clip individuali.

**Q: Posso cambiare quale video è nello showreel?**
A: Sì, modifica `projectsData.showreel.video_id` in `src/data/projects.json`

**Q: I video possono andare fullscreen?**
A: ReactPlayer supporta fullscreen, ma i controlli sono disabilitati. Puoi abilitarli modificando `controls: false` → `controls: true` in VideoViewer.jsx

**Q: Posso aggiungere più video?**
A: Sì! Aggiungi progetti in `projects.json` e saranno automaticamente aggiunti alla timeline.

---

**Ultima Modifica**: 2026-01-20
**Version**: 2.0.1 (Hotfix)
