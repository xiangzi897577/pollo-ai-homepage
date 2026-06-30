import { useState } from "react";
import { WorkspaceIcon } from "./Icon";

type TopBarProps = {
  onToggleSidebar: () => void;
};

export function TopBar({ onToggleSidebar }: TopBarProps) {
  const [credits, setCredits] = useState(20);

  return (
    <header className="workspace-topbar">
      <button className="mobile-menu-button" type="button" aria-label="Open navigation" onClick={onToggleSidebar}>
        <WorkspaceIcon name="menu" />
      </button>
      <div className="topbar-spacer" />
      <button className="credit-pill" type="button" onClick={() => setCredits((value) => value + 1)}>
        {credits}
        <span>⊕</span>
      </button>
      <a className="upgrade-button" href="#">
        <WorkspaceIcon name="crown" size={19} />
        Upgrade Now
      </a>
      <button className="top-icon" type="button" aria-label="Rewards">
        <WorkspaceIcon name="gift" />
      </button>
      <button className="top-icon has-badge" type="button" aria-label="Notifications">
        <WorkspaceIcon name="bell" />
      </button>
      <button className="top-icon" type="button" aria-label="Language">
        <WorkspaceIcon name="language" />
      </button>
      <button className="avatar-button" type="button" aria-label="Project menu">
        X
      </button>
      <button className="project-button" type="button">
        Demo Project
        <WorkspaceIcon name="label" size={19} />
      </button>
    </header>
  );
}
