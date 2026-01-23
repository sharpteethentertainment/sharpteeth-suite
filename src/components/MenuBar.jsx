import { useState, useEffect, useRef } from 'react';
import styles from './MenuBar.module.css';
import InfoModal from './InfoModal';
import HelpModal from './HelpModal';
import KeyboardShortcutsModal from './KeyboardShortcutsModal';

function MenuBar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showKeyboardShortcutsModal, setShowKeyboardShortcutsModal] = useState(false);
  const menuRef = useRef(null);

  const menus = {
    File: [
      { label: 'Info', shortcut: null },
      { label: 'Contact', shortcut: null },
      { label: 'Instagram', shortcut: null },
      { label: 'X', shortcut: null },
      { label: 'YouTube', shortcut: null }
    ],
    Edit: null, // No dropdown
    Clip: null, // No dropdown
    Bin: null, // No dropdown
    Tools: null, // No dropdown
    Windows: null, // No dropdown
    Help: [
      { label: 'User Guide', shortcut: null },
      { label: 'Keyboard Shortcuts', shortcut: null }
    ]
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    };

    if (activeMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [activeMenu]);

  const handleMenuItemClick = (menuName, itemLabel) => {
    if (menuName === 'File' && itemLabel === 'Info') {
      setShowInfoModal(true);
      setActiveMenu(null);
    }
    if (menuName === 'Help' && itemLabel === 'User Guide') {
      setShowHelpModal(true);
      setActiveMenu(null);
    }
    if (menuName === 'Help' && itemLabel === 'Keyboard Shortcuts') {
      setShowKeyboardShortcutsModal(true);
      setActiveMenu(null);
    }
    // Contact
    if (menuName === 'File' && itemLabel === 'Contact') {
      window.location.href = 'mailto:sharpteethenterteinment@gmail.com';
      setActiveMenu(null);
    }
    // Social media links
    if (menuName === 'File' && itemLabel === 'Instagram') {
      window.open('https://www.instagram.com/sharpteethent/', '_blank');
      setActiveMenu(null);
    }
    if (menuName === 'File' && itemLabel === 'X') {
      window.open('https://x.com/sharpteethentmt?s=21', '_blank');
      setActiveMenu(null);
    }
    if (menuName === 'File' && itemLabel === 'YouTube') {
      window.open('https://www.youtube.com/@SharpTeethEnt', '_blank');
      setActiveMenu(null);
    }
  };

  return (
    <>
      {showInfoModal && <InfoModal onClose={() => setShowInfoModal(false)} />}
      {showHelpModal && <HelpModal onClose={() => setShowHelpModal(false)} />}
      {showKeyboardShortcutsModal && <KeyboardShortcutsModal onClose={() => setShowKeyboardShortcutsModal(false)} />}
    <div className={styles.menuBar}>
      <div className={styles.logoSection}>
        <div className={styles.logo}>
          <span style={{ color: 'var(--brand-red)', fontWeight: 'bold', fontSize: '20px' }}>
            SHARPTEETH
          </span>
        </div>
      </div>

      <div className={styles.menuItems} ref={menuRef}>
        {Object.keys(menus).map((menuName) => (
          <div
            key={menuName}
            className={styles.menuItem}
            onClick={() => {
              // Only toggle dropdown for menus that have items
              if (menus[menuName]) {
                setActiveMenu(activeMenu === menuName ? null : menuName);
              }
            }}
          >
            {menuName}
            {activeMenu === menuName && menus[menuName] && (
              <div
                className={styles.dropdown}
                onClick={(e) => e.stopPropagation()}
              >
                {menus[menuName].map((item, index) => (
                  <div
                    key={index}
                    className={styles.dropdownItem}
                    onClick={() => handleMenuItemClick(menuName, item.label)}
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className={styles.shortcut}>{item.shortcut}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.projectTitle}>
        SHARPTEETH ENTERTAINMENT - EDITING SUITE
      </div>
    </div>
    </>
  );
}

export default MenuBar;
