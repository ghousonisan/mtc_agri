import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import ApplyButton from './ApplyButton'
import { NAV_ITEMS } from '../data/navigation'
import useScrollLock from '../hooks/useScrollLock'
import styles from './styles/header.module.css'

// Menu items can nest (Academics › Courses Offered › B.Sc. …), so a section is active when any descendant is.
function isSectionActive(item, pathname) {
  if (item.children) return item.children.some((c) => isSectionActive(c, pathname))
  if (item.to === '/') return pathname === '/'
  return pathname.startsWith(item.to)
}

// Pages with their own detail pages beneath them (Gallery › album), where the menu item stays active.
const hasSubPages = (to) => to === '/life/gallery'

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  // Nested group inside the expanded section (Academics › Courses Offered), collapsed until tapped.
  const [expandedGroup, setExpandedGroup] = useState(null)
  const headerRef = useRef(null)
  // Desktop dropdown dismissed by a click; it stays hidden until the pointer leaves that nav item.
  const [closedDropdown, setClosedDropdown] = useState(null)
  useScrollLock(menuOpen)

  // Publish the header's live height as --header-h so heroes can fill the rest of the screen.
  useEffect(() => {
    const el = headerRef.current
    const root = document.documentElement
    const observer = new ResizeObserver(() => root.style.setProperty('--header-h', `${el.offsetHeight}px`))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu once a link inside it is followed.
  const closeOnNavigate = (e) => {
    if (e.target.closest('a, [data-close-menu]')) {
      setMenuOpen(false)
      setExpanded(null)
      setExpandedGroup(null)
    }
  }

  const closeDropdown = (label) => (e) => {
    const link = e.target.closest('a')
    if (!link) return
    link.blur()
    setClosedDropdown(label)
  }

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.topBar}>
        <Logo />

        <div className={styles.actions}>
          <Link to="/contact" className={styles.contactBtn}>Contact Us</Link>
          <ApplyButton plain className={styles.applyBtn} />
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <img src="/icons/menu.svg" alt="" width="24" height="24" />
        </button>
      </div>

      {/* Contact Us lives in the top bar on desktop, so it is left out of the nav row. */}
      <nav className={styles.desktopNav} aria-label="Primary">
        <ul className={styles.navList}>
          {NAV_ITEMS.filter((item) => item.to !== '/contact').map((item) => (
            <li
              key={item.label}
              className={`${styles.navItem} ${closedDropdown === item.label ? styles.dropdownClosed : ''}`}
              onMouseLeave={() => setClosedDropdown(null)}
            >
              <Link
                to={item.to}
                className={`${styles.navLink} ${isSectionActive(item, pathname) ? styles.active : ''}`}
                aria-haspopup={item.children ? 'true' : undefined}
              >
                {item.label}
                {item.children && <span className={styles.navChevron} aria-hidden="true" />}
              </Link>
              {item.children && (
                <div className={styles.dropdown} onClick={closeDropdown(item.label)}>
                  {item.children.map((child) =>
                    child.children ? (
                      // Sub-menu: its own panel opens to the right, top-aligned with the dropdown (Figma "Courses offered").
                      <div key={child.label} className={styles.subItem}>
                        <span
                          tabIndex={0}
                          aria-haspopup="true"
                          className={`${styles.dropdownLink} ${isSectionActive(child, pathname) ? styles.dropdownActive : ''}`}
                        >
                          {child.label}
                        </span>
                        <div className={styles.subDropdown}>
                          {child.children.map((sub) => (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              end
                              className={({ isActive }) => `${styles.dropdownLink} ${isActive ? styles.dropdownActive : ''}`}
                            >
                              {sub.label}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        end={!hasSubPages(child.to)}
                        className={({ isActive }) => `${styles.dropdownLink} ${isActive ? styles.dropdownActive : ''}`}
                      >
                        {child.label}
                      </NavLink>
                    ),
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Invisible layer behind the open menu: a tap anywhere else closes it, without the tap
          also reaching whatever is underneath. */}
      {menuOpen && (
        <div
          className={styles.menuBackdrop}
          aria-hidden="true"
          onClick={() => {
            setMenuOpen(false)
            setExpanded(null)
            setExpandedGroup(null)
          }}
        />
      )}

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label="Mobile" onClick={closeOnNavigate}>
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  type="button"
                  className={`${styles.mobileLink} ${isSectionActive(item, pathname) ? styles.mobileActive : ''}`}
                  aria-expanded={expanded === item.label}
                  onClick={() => {
                    setExpanded((e) => (e === item.label ? null : item.label))
                    setExpandedGroup(null)
                  }}
                >
                  {item.label}
                  <span className={`${styles.chevron} ${expanded === item.label ? styles.chevronOpen : ''}`} aria-hidden="true" />
                </button>
                {expanded === item.label && (
                  <div className={styles.mobileSub}>
                    {item.children.map((child) =>
                      child.children ? (
                        <div key={child.label} className={styles.mobileGroup}>
                          <button
                            type="button"
                            className={styles.mobileGroupLabel}
                            aria-expanded={expandedGroup === child.label}
                            onClick={() => setExpandedGroup((g) => (g === child.label ? null : child.label))}
                          >
                            {child.label}
                            <span className={`${styles.chevron} ${expandedGroup === child.label ? styles.chevronOpen : ''}`} aria-hidden="true" />
                          </button>
                          {expandedGroup === child.label &&
                            child.children.map((sub) => (
                              <NavLink key={sub.to} to={sub.to} end className={`${styles.mobileSubLink} ${styles.mobileNested}`}>
                                {sub.label}
                              </NavLink>
                            ))}
                        </div>
                      ) : (
                        <NavLink key={child.to} to={child.to} end={!hasSubPages(child.to)} className={styles.mobileSubLink}>
                          {child.label}
                        </NavLink>
                      ),
                    )}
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
