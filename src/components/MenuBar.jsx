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
    <nav className={styles.menuBar} role="navigation" aria-label="Main menu">
      <div className={styles.logoSection}>
        <div className={styles.logo}>
          <h1 style={{ color: 'var(--brand-red)', fontWeight: 'bold', fontSize: '20px', margin: 0 }}>
            SHARPTEETH
          </h1>
        </div>
      </div>

      <ul className={styles.menuItems} ref={menuRef} role="menubar">
        {Object.keys(menus).map((menuName) => (
          <li
            key={menuName}
            className={styles.menuItem}
            role="menuitem"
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
          </li>
        ))}
      </ul>

      <div className={styles.projectTitle}>
        <h2 style={{ fontSize: '11px', fontWeight: 'normal', margin: 0 }}>SHARPTEETH ENTERTAINMENT - EDITING SUITE</h2>
      </div>
    </nav>
    </>
  );
}

export default MenuBar;
