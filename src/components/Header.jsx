import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import ApplyButton from './ApplyButton'
import { NAV_ITEMS } from '../data/navigation'
import styles from './styles/header.module.css'

function isSectionActive(item, pathname) {
  if (item.to === '/') return pathname === '/'
  if (item.children) return item.children.some((c) => pathname.startsWith(c.to))
  return pathname.startsWith(item.to)
}

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)

  // Close the mobile menu once a link inside it is followed.
  const closeOnNavigate = (e) => {
    if (e.target.closest('a, [data-close-menu]')) {
      setMenuOpen(false)
      setExpanded(null)
    }
  }

  return (
    <header className={styles.header}>
      <Logo />

      <nav className={styles.desktopNav} aria-label="Primary">
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className={styles.navItem}>
              <Link
                to={item.to}
                className={`${styles.navLink} ${isSectionActive(item, pathname) ? styles.active : ''}`}
                aria-haspopup={item.children ? 'true' : undefined}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className={styles.dropdown}>
                  {item.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      end
                      className={({ isActive }) => `${styles.dropdownLink} ${isActive ? styles.dropdownActive : ''}`}
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <ApplyButton plain className={styles.applyBtn} />
      </nav>

      <button
        type="button"
        className={styles.menuToggle}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
      >
        <img src="/icons/menu.svg" alt="" width="24" height="24" />
      </button>

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label="Mobile" onClick={closeOnNavigate}>
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  type="button"
                  className={`${styles.mobileLink} ${isSectionActive(item, pathname) ? styles.mobileActive : ''}`}
                  aria-expanded={expanded === item.label}
                  onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                >
                  {item.label}
                  <span className={`${styles.chevron} ${expanded === item.label ? styles.chevronOpen : ''}`} aria-hidden="true" />
                </button>
                {expanded === item.label && (
                  <div className={styles.mobileSub}>
                    {item.children.map((child) => (
                      <NavLink key={child.to} to={child.to} end className={styles.mobileSubLink}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className={`${styles.mobileLink} ${isSectionActive(item, pathname) ? styles.mobileActive : ''}`}
              >
                {item.label}
              </Link>
            ),
          )}
          <ApplyButton plain className={styles.mobileApply} data-close-menu />
        </nav>
      )}
    </header>
  )
}
