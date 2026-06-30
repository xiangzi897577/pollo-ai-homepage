import { useMemo, useState } from "react";
import { workspaceStudios } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function WorkspaceHero() {
  const [studio, setStudio] = useState("Creative Studio");
  const [prompt, setPrompt] = useState("");
  const status = useMemo(() => {
    if (!prompt.trim()) return "Generate";
    return "Ready";
  }, [prompt]);

  return (
    <section className="workspace-hero" aria-labelledby="workspace-title">
      <h1 id="workspace-title">
        The Ultimate AI Creative Suite for <span>Creators</span>
        <WorkspaceIcon name="label" size={26} />
      </h1>

      <div className="studio-switcher" role="tablist" aria-label="Studio selector">
        {workspaceStudios.map((item) => (
          <button
            className={studio === item.label ? "is-active" : ""}
            key={item.label}
            role="tab"
            aria-selected={studio === item.label}
            type="button"
            onClick={() => setStudio(item.label)}
          >
            <span className="studio-icon">
              <WorkspaceIcon name={item.icon} size={32} stroke={1.8} />
            </span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="prompt-row">
        <div className="vertical-modes" aria-label="Generation source modes">
          {["sparkle", "photo-up", "face", "mouth"].map((icon, index) => (
            <button className={index === 0 ? "is-active" : ""} key={icon} type="button">
              <WorkspaceIcon name={icon} size={20} />
            </button>
          ))}
        </div>
        <div className="prompt-panel">
          <button className="upload-card" type="button" aria-label="Add asset">
            <WorkspaceIcon name="plus" size={28} />
          </button>
          <label className="sr-only" htmlFor="workspace-prompt">
            Enter your idea to generate
          </label>
          <textarea
            id="workspace-prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Enter your idea to generate"
          />
          <div className="prompt-controls">
            <button type="button">
              <WorkspaceIcon name="cards" size={18} />
              Text/Image to Video
              <WorkspaceIcon name="label" size={18} />
            </button>
            <button type="button">
              <span className="tiny-logo">P</span>
              Pollo 1.5
            </button>
            <button type="button">
              <span className="ratio-box" />
              16:9
            </button>
            <button type="button">
              <WorkspaceIcon name="calendar" size={18} />1
            </button>
            <button type="button" aria-label="Settings">
              <WorkspaceIcon name="settings" size={20} />
            </button>
          </div>
          <button className={`generate-button ${prompt.trim() ? "is-ready" : ""}`} type="button">
            {status}
            <small>10</small>
          </button>
        </div>
      </div>

      <div className="unlock-strip">
        <strong>∞ 10-Day Unlimited</strong>
        <span>Unlock unlimited use of Pollo 2.5 & Kling 3.0</span>
        <a href="#">Get Unlimited →</a>
        <button type="button" aria-label="Dismiss offer">
          ×
        </button>
      </div>
    </section>
  );
}
