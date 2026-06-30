import { ArrowRight, Bot, Clapperboard, Image, Megaphone, ShoppingBag } from "lucide-react";
import type { CSSProperties } from "react";
import { studioCards } from "../data/home";

const studioIcons = [Clapperboard, Megaphone, ShoppingBag];

export function Hero() {
  return (
    <section className="hero" id="apps">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-tabs" aria-label="Main sections">
          <a href="#">Home</a>
          <a href="#agent">Create</a>
          <a href="#agent">
            <Bot size={16} />
            Agent
          </a>
          <a href="#models">Creative Suite</a>
        </div>

        <h1>The Ultimate AI Creative Suite for Creators Marketers Sellers</h1>

        <div className="studio-row">
          {studioCards.map((studio, index) => {
            const Icon = studioIcons[index] ?? Image;
            return (
              <a
                className="studio-card"
                href="#agent"
                key={studio.title}
                style={{ "--accent": studio.accent, "--studio-image": studio.image } as CSSProperties}
              >
                <span className="studio-art">
                  <span className="studio-symbol">
                    <Icon size={24} />
                  </span>
                </span>
                <span>{studio.title}</span>
                <ArrowRight size={17} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
