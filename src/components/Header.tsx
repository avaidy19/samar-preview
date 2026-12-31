import { useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Brand } from './Brand';
import { Button } from './Button';

type HeaderProps = { onContact: () => void };

export function Header({ onContact }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) { closeMenu(); toggle.current?.focus(); }
    }}>
      <Brand />
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={menuOpen}
        aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
      </button>
      <nav id="site-navigation" aria-label="Main navigation" className={`navigation ${menuOpen ? 'is-open' : ''}`}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/microscopy" onClick={closeMenu}>Microscopy</NavLink>
        <NavLink to="/thin-film-coating" onClick={closeMenu}>Coating</NavLink>
        <NavLink to="/resources" onClick={closeMenu}>Resources</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About us</NavLink>
      </nav>
      <Button className="header-contact" onClick={onContact}>Contact our team</Button>
    </header>
  );
}
