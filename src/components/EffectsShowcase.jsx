import { ArrowRight } from "lucide-react";
import { effects } from "../data/home";

export function EffectsShowcase() {
  return (
    <section className="effects-section" aria-labelledby="effects-title">
      <div className="effects-grid">
        {effects.map((effect) => (
          <article className="effect-card" key={effect.title}>
            <div className="effect-media">
              <span style={{ background: effect.before }} />
              <ArrowRight className="effect-arrow" size={24} />
              <span style={{ background: effect.after }} />
            </div>
            <h2 id={effect.title === effects[0].title ? "effects-title" : undefined}>{effect.title}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}
