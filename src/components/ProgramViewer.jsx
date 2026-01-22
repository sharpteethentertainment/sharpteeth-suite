import styles from './VideoViewer.module.css';

function ProgramViewer({ title }) {
  return (
    <div className={styles.videoViewer}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
      </div>

      <div className={styles.videoContainer}>
        <div className={styles.logoContainer}>
          <img
            src="/sharpteeth-logo.png"
            alt="Sharpteeth Logo"
            className={styles.logo}
          />
        </div>
      </div>

      <div className={styles.timecode}>
        <span className={styles.timecodeValue}>00:00:00</span>
      </div>
    </div>
  );
}

export default ProgramViewer;
