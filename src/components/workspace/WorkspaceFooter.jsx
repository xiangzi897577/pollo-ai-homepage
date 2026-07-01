import { footerGroups } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function WorkspaceFooter() {
  return (
    <footer className="workspace-footer">
      <div className="footer-links">
        {footerGroups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            {group.links.concat(group.title === "Creative Tools" ? ["AI Video Tools", "LoRAs"] : []).map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </section>
        ))}
      </div>
      <aside className="footer-brand-panel">
        <a className="workspace-logo footer-logo" href="#">
          <span>Pollo</span>
          <em>.ai</em>
        </a>
        <div className="store-row">
          <a href="#">App Store</a>
          <a href="#">Google Play</a>
          <a href="#">Android APK</a>
        </div>
        <button className="language-button" type="button">
          <WorkspaceIcon name="language" /> English
        </button>
        <div className="footer-social">
          <a href="#">𝕏</a>
          <a href="#">f</a>
          <a href="#">◎</a>
          <a href="#">▶</a>
          <a href="#">♪</a>
        </div>
        <p>© 2026 Pollo.ai. All rights reserved.</p>
        <div className="trustpilot">
          <strong>★ Trustpilot</strong>
          <span>★★★★★</span>
          <small>Trustscore 4.4&nbsp;&nbsp; 3600+ reviews</small>
        </div>
      </aside>
    </footer>
  );
}
