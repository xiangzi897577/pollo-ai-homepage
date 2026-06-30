import { showcaseCards } from "../../data/home";
import { WorkspaceIcon } from "./Icon";

export function ShowcaseRail() {
  return (
    <section className="showcase-rail" aria-label="Featured AI creation cards">
      {showcaseCards.map((card) => (
        <a className={`showcase-card ${card.large ? "is-large" : ""}`} href="#" key={card.title}>
          <img src={card.image} alt="" loading="lazy" />
          <span className="showcase-vignette" />
          <strong>{card.title}</strong>
          {!card.large ? (
            <span className="card-curve">
              <WorkspaceIcon name="chevron" size={20} />
            </span>
          ) : null}
        </a>
      ))}
    </section>
  );
}
