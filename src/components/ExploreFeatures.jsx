import { ArrowRight } from "lucide-react";
import { features } from "../data/home";

export function ExploreFeatures() {
  return (
    <section className="features-section" aria-labelledby="features-title">
      <div className="section-heading">
        <h2 id="features-title">Explore More AI Features</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <a className="feature-card" href={feature.href} key={feature.title}>
            <span className="feature-image" style={{ background: feature.image }}>
              <span />
            </span>
            <strong>{feature.title}</strong>
            <ArrowRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
