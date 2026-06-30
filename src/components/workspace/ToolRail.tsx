import { workspaceTools } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function ToolRail() {
  return (
    <section className="workspace-section tools-rail" id="tools">
      <div className="section-title-row">
        <h2>Popular tools</h2>
        <a href="#">View more ›</a>
      </div>
      <div className="tool-rail-scroll">
        {workspaceTools.map((tool) => (
          <a className="workspace-tool" href="#" key={tool.title}>
            <span>
              <WorkspaceIcon name={tool.icon} size={34} stroke={1.8} />
            </span>
            <strong>{tool.title}</strong>
          </a>
        ))}
        <button className="rail-next" type="button" aria-label="Next tools">
          <WorkspaceIcon name="chevron" />
        </button>
      </div>
    </section>
  );
}
