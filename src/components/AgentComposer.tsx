import { Bot, ImagePlus, Mic2, Send, Sparkles, Video, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { generatorModes } from "../data/home";

const modeIcons = [Bot, Video, ImagePlus, WandSparkles, Mic2];

export function AgentComposer() {
  const [active, setActive] = useState(0);
  const [idea, setIdea] = useState("");
  const selected = generatorModes[active];

  const status = useMemo(() => {
    if (!idea.trim()) {
      return "Ready for your idea";
    }
    return `Mock request prepared for ${selected.title}`;
  }, [idea, selected.title]);

  return (
    <section className="agent-section" id="agent" aria-labelledby="agent-title">
      <div className="section-heading compact">
        <h2 id="agent-title">Create with Pollo Agent here</h2>
        <p>Share your vision or drop any assets/links, and let our AI handle the rest</p>
      </div>

      <div className="agent-panel">
        <div className="composer-card">
          <div className="composer-topline">
            <span>
              <Bot size={18} />
              Pollo Agent
            </span>
            <span className="live-dot">Mock</span>
          </div>

          <label className="sr-only" htmlFor="idea-input">
            Enter your idea
          </label>
          <textarea
            id="idea-input"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder={selected.placeholder}
          />

          <div className="composer-controls">
            <div className="control-group">
              {selected.controls.map((control) => (
                <button type="button" key={control}>
                  {control}
                </button>
              ))}
            </div>
            <button className="send-button" type="button">
              {selected.cta}
              <Send size={16} />
            </button>
          </div>
        </div>

        <div className="mode-grid" role="tablist" aria-label="Generation modes">
          {generatorModes.map((mode, index) => {
            const Icon = modeIcons[index] ?? Sparkles;
            return (
              <button
                className={`mode-card ${active === index ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                key={mode.title}
                onClick={() => setActive(index)}
              >
                <span className="mode-icon">
                  <Icon size={20} />
                </span>
                <span>{mode.title}</span>
                <small>{mode.cta}</small>
              </button>
            );
          })}
        </div>

        <div className="mock-output" aria-live="polite">
          <div className="output-preview">
            <span className="play-orb">
              <Sparkles size={24} />
            </span>
          </div>
          <div>
            <strong>{status}</strong>
            <p>No backend call is made. This area mirrors Pollo's creation-result surface.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
