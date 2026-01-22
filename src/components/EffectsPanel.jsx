import { memo } from 'react';
import styles from './EffectsPanel.module.css';

function EffectsPanel({ activeProject, activeTab, setActiveTab }) {

  return (
    <div className={styles.effectsPanel}>
      <div className={styles.header}>
        <span>PROJECT DETAILS</span>
      </div>

      <div className={styles.tabs}>
        <div
          className={`${styles.tab} ${activeTab === 'info' ? styles.active : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Info
        </div>
        <div
          className={`${styles.tab} ${activeTab === 'effects' ? styles.active : ''}`}
          onClick={() => setActiveTab('effects')}
        >
          Credits
        </div>
        <div
          className={`${styles.tab} ${activeTab === 'audio' ? styles.active : ''}`}
          onClick={() => setActiveTab('audio')}
        >
          Description
        </div>
      </div>

      <div className={styles.content}>
        {activeTab === 'info' && (
          <>
            <div className={styles.section}>
              <div className={styles.sectionTitle}>PROJECT INFO</div>
              <div className={styles.infoRow}>
                <span className={styles.label}>Production:</span>
                <span className={styles.value}>Sharpteeth</span>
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
          </>
        )}

        {activeTab === 'effects' && (
          <>
            <div className={styles.section}>
              <div className={styles.sectionTitle}>CREDITS</div>
              {activeProject?.credits ? (
                <>
                  {activeProject.credits.director && (
                    <div className={styles.infoRow}>
                      <span className={styles.label}>Director:</span>
                      <span className={styles.value}>{activeProject.credits.director}</span>
                    </div>
                  )}
                  {activeProject.credits.crew && activeProject.credits.crew.length > 0 && (
                    <>
                      <div className={styles.sectionTitle} style={{ marginTop: '16px' }}>CREW</div>
                      {activeProject.credits.crew.map((member, index) => (
                        <div key={index} className={styles.infoRow}>
                          <span className={styles.label}>{member.role}:</span>
                          <span className={styles.value}>{member.name}</span>
                        </div>
                      ))}
                    </>
                  )}
                  {activeProject.credits.cast && activeProject.credits.cast.length > 0 && (
                    <>
                      <div className={styles.sectionTitle} style={{ marginTop: '16px' }}>CAST</div>
                      {activeProject.credits.cast.map((member, index) => (
                        <div key={index} className={styles.infoRow}>
                          <span className={styles.label}>{member.actor}:</span>
                          <span className={styles.value}>{member.character}</span>
                        </div>
                      ))}
                    </>
                  )}
                </>
              ) : (
                <div className={styles.placeholder}>No credits available</div>
              )}
            </div>
          </>
        )}

        {activeTab === 'audio' && (
          <>
            <div className={styles.section}>
              <div className={styles.sectionTitle}>SYNOPSIS</div>
              {activeProject ? (
                <div className={styles.description}>{activeProject.synopsis}</div>
              ) : (
                <div className={styles.placeholder}>Select a project</div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default memo(EffectsPanel);
