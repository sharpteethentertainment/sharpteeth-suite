import styles from './EffectsPanel.module.css';

function EffectsPanel({ activeProject }) {
  return (
    <div className={styles.effectsPanel}>
      <div className={styles.header}>
        <span>EFFECTS</span>
      </div>

      <div className={styles.tabs}>
        <div className={`${styles.tab} ${styles.active}`}>Info</div>
        <div className={styles.tab}>Effects</div>
        <div className={styles.tab}>Audio</div>
      </div>

      <div className={styles.content}>
        <div className={styles.section}>
          <div className={styles.sectionTitle}>PROJECT INFO</div>
          <div className={styles.infoRow}>
            <span className={styles.label}>Company:</span>
            <span className={styles.value}>Sharpteeth Entertainment</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>Tagline:</span>
            <span className={styles.value}>Bite into Cinema</span>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>CLIP PROPERTIES</div>
          {activeProject ? (
            <>
              <div className={styles.infoRow}>
                <span className={styles.label}>Title:</span>
                <span className={styles.value}>{activeProject.title}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Genre:</span>
                <span className={styles.value}>{activeProject.genre}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Duration:</span>
                <span className={styles.value}>{activeProject.duration}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Year:</span>
                <span className={styles.value}>{activeProject.year}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Platform:</span>
                <span className={styles.value}>{activeProject.platform}</span>
              </div>
            </>
          ) : (
            <>
              <div className={styles.infoRow}>
                <span className={styles.label}>Format:</span>
                <span className={styles.value}>1920x1080</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>FPS:</span>
                <span className={styles.value}>24.00</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Codec:</span>
                <span className={styles.value}>H.264</span>
              </div>
            </>
          )}
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>DESCRIPTION</div>
          {activeProject ? (
            <div className={styles.description}>{activeProject.synopsis}</div>
          ) : (
            <div className={styles.placeholder}>Select a project</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EffectsPanel;
