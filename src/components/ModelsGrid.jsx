import { ArrowRight } from "lucide-react";
import { models } from "../data/home";

export function ModelsGrid() {
  return (
    <section className="models-section" id="models" aria-labelledby="models-title">
      <div className="section-heading row">
        <h2 id="models-title">Models</h2>
        <a href="#">View All Models</a>
      </div>

      <div className="models-grid">
        {models.map((model) => (
          <article className="model-card" key={model.name}>
            <div className="model-image" style={{ background: model.image }}>
              <span className="model-shine" />
            </div>
            <div className="model-body">
              <div className="model-title-row">
                <h3>{model.name}</h3>
                <a href="#" aria-label={`Try ${model.name}`}>
                  {model.promo}
                  <ArrowRight size={15} />
                </a>
              </div>
              <div className="tag-row">
                {model.tags.map((tag) => (
                  <span key={`${model.name}-${tag}`}>{tag}</span>
                ))}
              </div>
              <p>{model.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
