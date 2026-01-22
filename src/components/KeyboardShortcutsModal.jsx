import { useRef } from 'react';
import styles from './HelpModal.module.css';
import { useModalDrag } from '../hooks/useModalDrag';

function KeyboardShortcutsModal({ onClose }) {
  const modalRef = useRef(null);
  const {
    position,
    handleMouseDown,
    isMinimized,
    isMaximized,
    handleMinimize,
    handleMaximize
  } = useModalDrag({ x: 140, y: 140 });

  return (
    <div className={styles.overlay}>
      <div
        ref={modalRef}
        className={`${styles.modal} ${isMaximized ? styles.maximized : ''} ${isMinimized ? styles.minimized : ''}`}
        style={
          isMaximized
            ? {}
            : {
                left: `${position.x}px`,
                top: `${position.y}px`
              }
        }
        onMouseDown={(e) => handleMouseDown(e, styles.controlButton)}
      >
        <div className={styles.titleBar}>
          <div className={styles.windowControls}>
            <button
              className={`${styles.controlButton} ${styles.close}`}
              onClick={onClose}
            />
            <button
              className={`${styles.controlButton} ${styles.minimize}`}
              onClick={handleMinimize}
            />
            <button
              className={`${styles.controlButton} ${styles.maximize}`}
              onClick={handleMaximize}
            />
          </div>
          <div className={styles.title}>Keyboard Shortcuts</div>
        </div>

        {!isMinimized && (
          <div className={styles.content}>
            <h2>Keyboard Shortcuts</h2>

            <section className={styles.section}>
              <h3>Playback Controls</h3>
              <ul>
                <li>
                  <strong>Space</strong> - Play/Pause
                </li>
                <li>
                  <strong>M</strong> - Mute/Unmute audio
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Tab Navigation (Effects Panel)</h3>
              <ul>
                <li>
                  <strong>I</strong> - Open Info tab
                </li>
                <li>
                  <strong>C</strong> - Open Credits tab
                </li>
                <li>
                  <strong>D</strong> - Open Description tab
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Project Selection</h3>
              <ul>
                <li>
                  <strong>1</strong> - Jump to RINSE & REPEAT and start playback
                </li>
                <li>
                  <strong>2</strong> - Jump to Floatin' and start playback
                </li>
                <li>
                  <strong>3</strong> - Jump to WAKE UP and start playback
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Contact</h3>
              <ul>
                <li>
                  <strong>@</strong> - Open contact email (mailto)
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Timeline</h3>
              <ul>
                <li>
                  <strong>Click on Playhead</strong> - Drag to scrub through video
                </li>
                <li>
                  <strong>Click on Clip</strong> - Select and jump to project
                </li>
                <li>
                  <strong>Right-Click on Clip</strong> - Context menu with options
                </li>
                <li>
                  <strong>+ / -</strong> - Zoom in/out timeline
                </li>
                <li>
                  <strong>Arrow Left</strong> - Move backward 1 frame (hold for continuous)
                </li>
<li>
                  <strong>Arrow Right</strong> - Move forward 1 frame (hold for continuous)
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Notes</h3>
              <p>
                Keyboard shortcuts are disabled when typing in input fields or textareas.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default KeyboardShortcutsModal;
