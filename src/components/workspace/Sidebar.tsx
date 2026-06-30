import { workspaceNav } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function Sidebar() {
  return (
    <aside className="workspace-sidebar">
      <a className="workspace-logo" href="#">
        <span>Pollo</span>
        <em>.ai</em>
      </a>

      <nav className="side-nav" aria-label="Workspace navigation">
        {workspaceNav.map((item) => {
          if (item.muted) {
            return (
              <span className="side-label" key={item.label}>
                {item.label}
              </span>
            );
          }

          return (
            <a
              className={`${item.active ? "is-active" : ""} ${item.dividerBefore ? "has-divider" : ""}`}
              href="#"
              key={item.label}
            >
              <WorkspaceIcon name={item.icon} size={21} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="side-bottom">
        <a className="refer-card" href="#">
          <span>
            <WorkspaceIcon name="gift" size={21} />
            Refer & Earn
          </span>
          <b>New</b>
          <small>Get 200 credits!</small>
        </a>
        <div className="social-row" aria-label="Social links">
          <a href="#">X</a>
          <a href="#">f</a>
          <a href="#">◎</a>
          <a href="#">▶</a>
          <a href="#">♟</a>
        </div>
      </div>
    </aside>
  );
}
