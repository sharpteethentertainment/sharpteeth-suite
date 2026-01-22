import { useRef } from 'react';
import styles from './InfoModal.module.css';
import { useModalDrag } from '../hooks/useModalDrag';

function InfoModal({ onClose }) {
  const modalRef = useRef(null);
  const {
    position,
    handleMouseDown,
    isMinimized,
    isMaximized,
    handleMinimize,
    handleMaximize
  } = useModalDrag({ x: 100, y: 100 });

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
        <div
          className={styles.titleBar}
        >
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
          <div className={styles.title}>Company Info</div>
        </div>

        {!isMinimized && (
          <div className={styles.content}>
            <h2>Executive Summary</h2>
            <p>
              SharpTeeth Entertainment is a budding indie short film production and distribution company founded by an ambitious and passionate 18-year-old filmmaker. Our vision is to become the foremost influencer in the indie film industry by 2030, fostering creative freedom and supporting emerging directors to bring their unique visions to life. Our commitment is not just to produce compelling short films but to cultivate a culture of artistic expression and innovation.
            </p>

            <h2 style={{ marginTop: '32px' }}>Company Description</h2>
            <p>
              Founded in 2023, SharpTeeth Entertainment aims to disrupt the indie film landscape by offering talented directors the tools and creative autonomy to produce impactful short films. Our primary mission is to empower small, yet promising filmmakers by providing them with resources, mentorship, and platforms to showcase their talent. The founder, Vajk Chiminello, aims to become the youngest director nominated for an Oscar while establishing SharpTeeth Entertainment as a beacon of creative ingenuity in modern cinema.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default InfoModal;
