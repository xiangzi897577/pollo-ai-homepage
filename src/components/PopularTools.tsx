import {
  AudioLines,
  Droplets,
  Eraser,
  Image,
  Layers,
  ScanFace,
  Scissors,
  Sparkles,
  StretchHorizontal,
  WandSparkles,
} from "lucide-react";
import type { ComponentType } from "react";
import { popularTools } from "../data/home";
import type { ToolIcon } from "../types/home";

const icons: Record<ToolIcon, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  sparkles: Sparkles,
  wand: WandSparkles,
  layers: Layers,
  scan: ScanFace,
  eraser: Eraser,
  audio: AudioLines,
  stretch: StretchHorizontal,
  image: Image,
  scissors: Scissors,
  droplet: Droplets,
};

export function PopularTools() {
  return (
    <section className="tools-section" id="tools" aria-labelledby="tools-title">
      <div className="section-heading row">
        <h2 id="tools-title">Popular tools</h2>
        <a href="#">View more</a>
      </div>

      <div className="tool-grid">
        {popularTools.map((tool) => {
          const Icon = icons[tool.icon];
          return (
            <a className="tool-card" href="#" key={tool.title}>
              <span className="tool-icon">
                <Icon size={21} strokeWidth={2.2} />
              </span>
              <span>{tool.title}</span>
              <small>{tool.category}</small>
            </a>
          );
        })}
      </div>
    </section>
  );
}
