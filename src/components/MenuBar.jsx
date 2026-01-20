import styles from './MenuBar.module.css';

function MenuBar() {
  return (
    <div className={styles.menuBar}>
      <div className={styles.logoSection}>
        <div className={styles.logo}>
          <span style={{ color: 'var(--brand-red)', fontWeight: 'bold', fontSize: '20px' }}>
            SHARPTEETH
          </span>
        </div>
      </div>

      <div className={styles.menuItems}>
        <div className={styles.menuItem}>File</div>
        <div className={styles.menuItem}>Edit</div>
        <div className={styles.menuItem}>Clip</div>
        <div className={styles.menuItem}>Bin</div>
        <div className={styles.menuItem}>Tools</div>
        <div className={styles.menuItem}>Windows</div>
        <div className={styles.menuItem}>Help</div>
      </div>

      <div className={styles.projectTitle}>
        SHARPTEETH ENTERTAINMENT - EDITING SUITE
      </div>
    </div>
  );
}

export default MenuBar;
