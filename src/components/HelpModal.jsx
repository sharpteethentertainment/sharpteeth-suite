import { useRef } from 'react';
import styles from './HelpModal.module.css';
import { useModalDrag } from '../hooks/useModalDrag';

function HelpModal({ onClose }) {
  const modalRef = useRef(null);
  const {
    position,
    handleMouseDown,
    isMinimized,
    isMaximized,
    handleMinimize,
    handleMaximize
  } = useModalDrag({ x: 120, y: 120 });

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
          <div className={styles.title}>Sharpteeth Suite - User Guide</div>
        </div>

        {!isMinimized && (
          <div className={styles.content}>
            <h2>Sharpteeth Editing Suite - User Guide</h2>

            <section className={styles.section}>
              <h3>Overview</h3>
              <p>
                Sharpteeth Editing Suite is a professional video editing interface
                inspired by Avid Media Composer, designed to showcase and manage
                Sharpteeth Entertainment's video projects.
              </p>
            </section>

            <section className={styles.section}>
              <h3>Main Panels</h3>
              <ul>
                <li>
                  <strong>BINS</strong> - Left panel containing all video projects.
                  Click on a project to load it in the SOURCE viewer.
                </li>
                <li>
                  <strong>SOURCE</strong> - Main viewer displaying the selected project's video.
                  Shows current timecode at the bottom.
                </li>
                <li>
                  <strong>PROGRAM</strong> - Viewer showing Sharpteeth Entertainment's
                  final showreel output.
                </li>
                <li>
                  <strong>TIMELINE</strong> - Timeline area where video clips are positioned.
                  The white playhead indicates current playback position. Features track
                  controls (V1, A1, A2) with mute buttons.
                </li>
                <li>
                  <strong>PROJECT DETAILS</strong> - Right panel with three tabs: Info (project details),
                  Credits (director and crew), and Description (synopsis).
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Playback Controls</h3>
              <ul>
                <li>
                  <strong>Space Bar</strong> - Press SPACE to play/pause video playback.
                </li>
                <li>
                  <strong>Play/Pause Button</strong> - In timeline controls, click ▶/⏸
                  to control playback.
                </li>
                <li>
                  <strong>Playhead</strong> - Click and drag the white playhead in the timeline
                  to scrub through the video.
                </li>
                <li>
                  <strong>Arrow Keys</strong> - Use Left/Right arrows for frame-by-frame navigation.
                  Hold for continuous movement.
                </li>
                <li>
                  <strong>Timeline Clips</strong> - Click directly on colored clips to jump
                  to that project.
                </li>
                <li>
                  <strong>Right-Click Menu</strong> - Right-click on clips for context menu
                  with Cut, Copy, Delete, Duplicate, and Properties options.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Timeline Features</h3>
              <ul>
                <li>
                  <strong>Zoom Controls</strong> - Use + / - buttons to zoom in/out timeline.
                  Zoom level displayed as percentage.
                </li>
                <li>
                  <strong>Track Controls</strong> - V1 track features mute button (M).
                  A1 and A2 are audio tracks with waveform visualization.
                </li>
                <li>
                  <strong>Time Ruler</strong> - Shows timecodes at 1-minute intervals
                  (00:00:00 format) up to 20 minutes.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Menu Bar</h3>
              <ul>
                <li>
                  <strong>File</strong> - Access Info modal, Contact email, and social media links
                  (Instagram, X, YouTube).
                </li>
                <li>
                  <strong>Help</strong> - Access this User Guide and Keyboard Shortcuts reference.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Status Dock</h3>
              <p>
                Bottom bar shows current playback status:
              </p>
              <ul>
                <li>
                  <strong>PAUSE</strong> (red) - Playback stopped
                </li>
                <li>
                  <strong>PLAYING</strong> (green) - Playback in progress
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Modal Windows</h3>
              <p>
                Info, Help, and Keyboard Shortcuts windows can be:
              </p>
              <ul>
                <li>
                  <strong>Dragged</strong> - Click and drag title bar to reposition.
                </li>
                <li>
                  <strong>Closed</strong> - Red button (top left).
                </li>
                <li>
                  <strong>Minimized</strong> - Yellow button to hide content.
                </li>
                <li>
                  <strong>Maximized</strong> - Green button to expand fullscreen.
                </li>
              </ul>
            </section>

            <section className={styles.section}>
              <h3>Available Projects</h3>
              <p>
                The suite features three video projects:
              </p>
              <ul>
                <li><strong>RINSE &amp; REPEAT</strong> - Music video (Vimeo)</li>
                <li><strong>Floatin'</strong> - Music video (YouTube)</li>
                <li><strong>WAKE UP</strong> - Music video (YouTube)</li>
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default HelpModal;
