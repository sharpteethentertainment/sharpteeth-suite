import styles from './Dock.module.css';

function Dock({ playing }) {
  const tools = [
    { icon: '✂️', name: 'Cut' },
    { icon: '🔗', name: 'Link' },
    { icon: '🎨', name: 'Effects' },
    { icon: '🎵', name: 'Audio' },
    { icon: '📊', name: 'Levels' },
    { icon: '🎬', name: 'Markers' },
    { icon: '📁', name: 'Export' },
  ];

  return (
    <div className={styles.dock}>
      <div className={styles.toolsSection}>
        {tools.map((tool, index) => (
          <div key={index} className={styles.tool} title={tool.name}>
            <div className={styles.toolIcon}>{tool.icon}</div>
          </div>
        ))}
      </div>

      <div className={styles.statusSection}>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>PROJECT:</span>
          <span className={styles.statusValue}>Sharpteeth Showreel 2024</span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>FORMAT:</span>
          <span className={styles.statusValue}>1080p24</span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>STATUS:</span>
          <span className={styles.statusValue} style={{ color: playing ? '#00FF00' : 'var(--brand-red)' }}>
            ● {playing ? 'PLAYING' : 'READY'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Dock;
