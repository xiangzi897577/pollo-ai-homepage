export type NavItem = {
  label: string;
  href: string;
  children?: string[];
};

export type StudioCard = {
  title: string;
  image: string;
  accent: string;
};

export type GeneratorMode = {
  title: string;
  placeholder: string;
  controls: string[];
  cta: string;
};

export type ToolIcon =
  | "sparkles"
  | "wand"
  | "layers"
  | "scan"
  | "eraser"
  | "audio"
  | "stretch"
  | "image"
  | "scissors"
  | "droplet";

export type ToolItem = {
  title: string;
  icon: ToolIcon;
  category: "Video" | "Image";
};

export type ModelCard = {
  name: string;
  image: string;
  tags: string[];
  description: string;
  promo?: string;
};

export type FeatureItem = {
  title: string;
  image: string;
  href: string;
};

export type FooterGroup = {
  title: string;
  links: string[];
};

export type WorkspaceNavItem = {
  label: string;
  icon: string;
  active?: boolean;
  muted?: boolean;
  dividerBefore?: boolean;
};

export type WorkspaceStudio = {
  label: string;
  icon: string;
  active?: boolean;
};

export type ShowcaseCard = {
  title: string;
  image: string;
  large?: boolean;
};

export type WorkspaceTool = {
  title: string;
  icon: string;
};

export type WorkspaceModel = {
  name: string;
  logo: string;
  description: string;
  tags: string[];
};

export type WorkspaceFeature = {
  title: string;
  image: string;
};
