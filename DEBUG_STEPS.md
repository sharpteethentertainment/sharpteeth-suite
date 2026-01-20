# Step di Debug per Video Loading

## Problema: Video bloccati su "Loading..."

### Step 1: Apri Console Browser
1. Premi `F12` (o `⌘+Option+I` su Mac)
2. Vai su tab "Console"
3. Ricarica la pagina con `F5`

### Step 2: Controlla Log
Dovresti vedere questi messaggi:

```
VideoViewer: URL changed to https://www.youtube.com/watch?v=EIfyUGRkZWw
VideoViewer: Player ready for https://www.youtube.com/watch?v=EIfyUGRkZWw
```

**Se NON vedi "Player ready":**
- C'è un problema di loading del video
- Controlla errori in rosso nella console
- Copia gli errori e condividili

### Step 3: Test Manuale
Nella console, prova:

```javascript
// Controlla se ReactPlayer è caricato
console.log('ReactPlayer available:', typeof window.ReactPlayer);

// Controlla URL generato
console.log('Current video URL:', document.querySelector('iframe')?.src);
```

### Step 4: Verifica Network
1. Vai su tab "Network" in DevTools
2. Filtra per "youtube" o "vimeo"
3. Ricarica pagina
4. Controlla se le richieste hanno status 200 (OK)

**Se status è 403 o 404:**
- Video potrebbe essere privato o bloccato
- Verifica che i video siano accessibili aprendo gli URL direttamente:
  - https://www.youtube.com/watch?v=EIfyUGRkZWw
  - https://www.youtube.com/watch?v=7RT6zLpl7O4
  - https://vimeo.com/1108710622

### Step 5: Hard Reset
Se nulla funziona:

```bash
# Nel terminale dove gira npm run dev
# 1. Stop (Ctrl+C)

# 2. Clear cache
rm -rf node_modules/.vite
rm -rf .vite

# 3. Restart
npm run dev
```

Poi nel browser:
- Hard reload: `Ctrl+Shift+R` (Windows) o `⌘+Shift+R` (Mac)

## Nuove Feature Aggiunte

### ✅ Spacebar Control
- Premi **Spazio** per Play/Pause
- Funziona da qualsiasi punto dell'interfaccia
- Non funziona se sei dentro un campo input

### ✅ Better Error Handling
- Se video fallisce, loading sparisce
- Errori loggati nella console con dettagli
- Container video ridimensionato correttamente

## Test Rapidi

### Test 1: Spacebar
1. Ricarica pagina
2. Premi **Spazio**
3. ✓ Dovrebbe partire il playback

### Test 2: Console Logs
1. F12 → Console
2. Ricarica
3. ✓ Dovresti vedere "VideoViewer: URL changed to..."
4. ✓ Dopo 1-2 sec: "VideoViewer: Player ready for..."

### Test 3: Manual Play
1. Se spacebar non parte, clicca ▶ nella timeline
2. Controlla console per errori

## Problemi Comuni

### "Loading..." infinito
**Causa**: ReactPlayer non riesce a caricare video
**Check**:
1. Console errors?
2. Network requests blocked?
3. Video URL valido?

**Fix**: Verifica URL video direttamente nel browser

### Spacebar non funziona
**Causa**: Focus su elemento input
**Fix**: Clicca sull'area video o timeline prima

### Video nero ma no "Loading..."
**Causa**: Player ready ma video non partito
**Fix**: Clicca play o spacebar

## Info da Raccogliere per Debug

Se il problema persiste, raccogli:

1. **Browser & OS**:
   - Browser: _____________
   - Versione: _____________
   - OS: _____________

2. **Console Errors** (copia esatto):
   ```
   
   ```

3. **Network Status**:
   - YouTube requests: Status ____
   - Vimeo requests: Status ____

4. **Behavior**:
   - Loading appare? ☐ Sì ☐ No
   - Loading sparisce? ☐ Sì ☐ No ☐ Mai
   - Spacebar funziona? ☐ Sì ☐ No
   - ▶ button funziona? ☐ Sì ☐ No

---

**Ultima Modifica**: 2026-01-20
**Version**: 2.0.2
