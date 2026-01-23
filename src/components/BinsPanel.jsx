import { useState } from 'react';
import { memo } from 'react';
import styles from './BinsPanel.module.css';

function BinsPanel({ projects, activeProject, onSelectProject }) {
  const [expandedBin, setExpandedBin] = useState(true);

  return (
    <article className={styles.binsPanel}>
      <header className={styles.header}>
        <h3 style={{ margin: 0, fontSize: '11px', fontWeight: 'bold' }}>BINS</h3>
      </header>

      <div className={styles.binsList}>
        <div className={styles.bin}>
          <div
            className={styles.binHeader}
            onClick={() => setExpandedBin(!expandedBin)}
          >
            <span className={styles.arrow}>{expandedBin ? '▼' : '▶'}</span>
            <h4 style={{ margin: 0, fontSize: '11px', fontWeight: 'normal' }}>Sharpteeth Projects</h4>
          </div>

          {expandedBin && (
            <div className={styles.binContent}>
              {projects?.map((project) => (
                <div
                  key={project.id}
                  className={`${styles.projectItem} ${
                    activeProject?.id === project.id ? styles.active : ''
                  }`}
                  onClick={() => onSelectProject(project)}
                >
                  <div
                    className={styles.colorBar}
                    style={{ background: project.timeline_color }}
                  />
                  <div className={styles.projectInfo}>
                    <div className={styles.projectTitle}>{project.title}</div>
                    <div className={styles.projectMeta}>
                      {project.genre} • {project.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className={styles.binStats}>
        {projects?.length || 0} clips
      </footer>
    </article>
  );
}

export default memo(BinsPanel);
