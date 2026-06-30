import { Sparkles, Star } from "lucide-react";
import { footerGroups } from "../data/home";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand-row">
        <a className="brand" href="#">
          <span className="brand-mark">
            <Sparkles size={18} />
          </span>
          <span>Pollo.ai</span>
        </a>
        <a className="trust-link" href="#">
          <Star size={16} />
          Trustscore 4.4 3600+ reviews
        </a>
      </div>

      <div className="footer-grid">
        {footerGroups.map((group) => (
          <div className="footer-column" key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>English</span>
        <span>© 2026 Pollo.ai. All rights reserved.</span>
      </div>
    </footer>
  );
}
