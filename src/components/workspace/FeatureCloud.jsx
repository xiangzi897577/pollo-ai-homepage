import { workspaceFeatures } from "../../data/home";

export function FeatureCloud() {
  return (
    <section className="workspace-section feature-cloud" id="features">
      <h2>Explore More AI Features</h2>
      <div className="feature-pill-grid">
        {workspaceFeatures.map((feature) => (
          <a className="feature-pill" href="#" key={feature.title}>
            <img src={feature.image} alt="" loading="lazy" />
            <span>{feature.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
