import { workspaceModels } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function ModelList() {
  return (
    <section className="workspace-section models-list" id="models">
      <h2>Models</h2>
      <div className="model-list-grid">
        {workspaceModels.map((model) => (
          <article className="workspace-model" key={model.name}>
            <span className={`model-logo ${model.logo}`}>
              <WorkspaceIcon name={model.logo} size={28} stroke={1.9} />
            </span>
            <div>
              <h3>
                {model.name}
                {model.tags.map((tag) => (
                  <em className={tag.includes("OFF") ? "sale" : tag.includes("Unlimited") ? "free" : ""} key={tag}>
                    {tag}
                  </em>
                ))}
              </h3>
              <p>{model.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
