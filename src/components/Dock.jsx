import { memo } from 'react';
import styles from './Dock.module.css';

function Dock({ playing }) {
  return (
    <div className={styles.dock}>
      <div className={styles.leftSection}>
        <div className={styles.statusItem}>
          <span className={styles.statusValue}>All works © and prod. by sharpteeth.</span>
        </div>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>FORMAT:</span>
          <span className={styles.statusValue}>1080p24</span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>STATUS:</span>
          <span className={styles.statusValue} style={{ color: playing ? '#00FF00' : 'var(--brand-red)' }}>
            ● {playing ? 'PLAYING' : 'PAUSE'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default memo(Dock);
