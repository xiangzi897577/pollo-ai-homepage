import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "../data/home";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Pollo AI home">
        <span className="brand-mark">
          <Sparkles size={18} strokeWidth={2.4} />
        </span>
        <span>Pollo.ai</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <div className="nav-item" key={item.label}>
            <a href={item.href}>{item.label}</a>
            {item.children ? (
              <div className="mega-menu">
                <div className="mega-heading">{item.label}</div>
                <div className="mega-grid">
                  {item.children.map((child) => (
                    <a href="#" key={child}>
                      {child}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </nav>

      <div className="header-actions">
        <a className="login-link" href="#">
          Login
        </a>
        <a className="primary-pill" href="#">
          Start for Free
        </a>
        <button
          className="icon-button mobile-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <a href={item.href} key={item.label} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#" onClick={() => setOpen(false)}>
          Login
        </a>
        <a className="primary-pill" href="#" onClick={() => setOpen(false)}>
          Start for Free
        </a>
      </div>
    </header>
  );
}
