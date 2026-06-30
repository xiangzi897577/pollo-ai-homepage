import type {
  FeatureItem,
  FooterGroup,
  GeneratorMode,
  ModelCard,
  NavItem,
  StudioCard,
  ToolItem,
  ShowcaseCard,
  WorkspaceFeature,
  WorkspaceModel,
  WorkspaceNavItem,
  WorkspaceStudio,
  WorkspaceTool,
} from "../types/home";

export const navItems: NavItem[] = [
  {
    label: "Apps",
    href: "#apps",
    children: [
      "Ad Video",
      "UGC Video Ads",
      "Product Video",
      "Clone Viral Video",
      "Anime Video",
      "Story Video",
    ],
  },
  {
    label: "Video AI",
    href: "#video-ai",
    children: [
      "AI Video Generator",
      "Image to Video AI",
      "Text to Video AI",
      "Reference to Video",
      "AI Video Editor",
    ],
  },
  {
    label: "Image AI",
    href: "#image-ai",
    children: ["AI Image Generator", "Image to Image AI", "AI Photo Editor", "GPT Image 2", "Recraft"],
  },
  {
    label: "AI Tools",
    href: "#tools",
    children: ["Video Upscaler", "Remove BG", "Object Remover", "Image Enhancer", "Lip Sync AI"],
  },
  { label: "API", href: "#api" },
  { label: "Pricing", href: "#pricing" },
];

export const studioCards: StudioCard[] = [
  {
    title: "Creative Studio",
    accent: "#ff4f8f",
    image: "linear-gradient(135deg, #fff0f8 0%, #ffd2ef 42%, #8367ff 100%)",
  },
  {
    title: "Marketing Studio",
    accent: "#745cff",
    image: "linear-gradient(135deg, #eef0ff 0%, #cdd6ff 48%, #ff6a94 100%)",
  },
  {
    title: "Commerce Studio",
    accent: "#ff8c3f",
    image: "linear-gradient(135deg, #fff7de 0%, #ffcb78 48%, #fd5d73 100%)",
  },
];

export const generatorModes: GeneratorMode[] = [
  {
    title: "Pollo Agent",
    placeholder: "Share your vision or drop any assets/links, and let our AI handle the rest",
    controls: ["Auto", "Style"],
    cta: "Send",
  },
  {
    title: "Text/Image to Video",
    placeholder: "Enter your idea to generate",
    controls: ["Video", "Auto"],
    cta: "Generate",
  },
  {
    title: "Text/Image to Image",
    placeholder: "Enter your idea to generate",
    controls: ["Image", "Style"],
    cta: "Generate",
  },
  {
    title: "Avatar",
    placeholder: "Upload a photo and create a talking avatar",
    controls: ["Video"],
    cta: "Generate",
  },
  {
    title: "Text to Speech",
    placeholder: "Type text to convert to speech...",
    controls: ["Voice"],
    cta: "Generate",
  },
];

export const effects = [
  {
    title: "AI Transition",
    before: "linear-gradient(135deg, #feead9, #f5bf80 48%, #29304a)",
    after: "linear-gradient(135deg, #251f44, #6f5cff 45%, #ff6d9d)",
  },
  {
    title: "Camera Control",
    before: "linear-gradient(135deg, #d8f3ff, #77b6ff 42%, #1f315c)",
    after: "linear-gradient(135deg, #12141c, #3746a6 42%, #ffb86c)",
  },
];

export const popularTools: ToolItem[] = [
  { title: "Video Upscaler", category: "Video", icon: "sparkles" },
  { title: "Video Enhancer", category: "Video", icon: "wand" },
  { title: "Video Background Remover", category: "Video", icon: "layers" },
  { title: "Face Swap Video", category: "Video", icon: "scan" },
  { title: "Video Subtitle Remover", category: "Video", icon: "eraser" },
  { title: "Lip Sync AI", category: "Video", icon: "audio" },
  { title: "AI Video Extender", category: "Video", icon: "stretch" },
  { title: "Image Upscaler", category: "Image", icon: "image" },
  { title: "Background Remover", category: "Image", icon: "scissors" },
  { title: "Photo Face Swap", category: "Image", icon: "scan" },
  { title: "Magic Eraser", category: "Image", icon: "eraser" },
  { title: "Object Remover", category: "Image", icon: "wand" },
  { title: "AI Watermark Remover", category: "Image", icon: "droplet" },
  { title: "AI Background Changer", category: "Image", icon: "layers" },
];

export const models: ModelCard[] = [
  {
    name: "Seedance 2.0",
    tags: ["New", "50% OFF"],
    description: "Fluid, cohesive multi-shot video outputs",
    promo: "Try",
    image: "linear-gradient(135deg, #07101c, #3566ff 52%, #f5d76e)",
  },
  {
    name: "Sora 2",
    tags: ["Audio"],
    description: "Realistic visuals & audio (supports face uploads)",
    promo: "Try",
    image: "linear-gradient(135deg, #160b2d, #5c38e8 44%, #ff7ca8)",
  },
  {
    name: "Veo 3.1",
    tags: ["Audio"],
    description: "Frame to frame control & multi-image reference",
    promo: "Try",
    image: "linear-gradient(135deg, #0e1e2a, #1da7a5 50%, #f4e5b0)",
  },
  {
    name: "Kling 3.0",
    tags: ["Audio", "Unlimited Free"],
    description: "Multi-shot cinematic storytelling",
    promo: "Try",
    image: "linear-gradient(135deg, #201b17, #bc713b 48%, #ffd49b)",
  },
  {
    name: "HappyHorse 1.0",
    tags: ["New", "30% OFF"],
    description: "Cinematic realism with native audio-visual sync",
    promo: "Try",
    image: "linear-gradient(135deg, #182233, #7367ff 46%, #ffbf72)",
  },
  {
    name: "Nano Banana 2",
    tags: ["New", "Unlimited Free"],
    description: "Faster high-fidelity image generation",
    promo: "Try",
    image: "linear-gradient(135deg, #fff2a9, #ffcc36 50%, #7b5cff)",
  },
  {
    name: "GPT Image 2.0",
    tags: ["New", "Unlimited Free"],
    description: "Near-perfect text and extreme precision",
    promo: "Try",
    image: "linear-gradient(135deg, #eef4ff, #79a7ff 42%, #1f1f31)",
  },
  {
    name: "Seedream 5.0 Lite",
    tags: ["New", "Unlimited Free"],
    description: "Real-time web retrieval & precise editing controls",
    promo: "Try",
    image: "linear-gradient(135deg, #f9edff, #dd87ff 48%, #292049)",
  },
  {
    name: "Flux Kontext Max",
    tags: ["New"],
    description: "For superior typography generation",
    promo: "Try",
    image: "linear-gradient(135deg, #0d0e12, #53575f 45%, #f1f1f1)",
  },
];

export const features: FeatureItem[] = [
  { title: "AI Video Generator", href: "#", image: "linear-gradient(135deg, #10131f, #5469ff, #ff719b)" },
  { title: "Text to Video AI", href: "#", image: "linear-gradient(135deg, #21182e, #a166ff, #ffc368)" },
  { title: "Image to Video AI", href: "#", image: "linear-gradient(135deg, #102235, #3db9ff, #f9d66b)" },
  { title: "Reference to Video", href: "#", image: "linear-gradient(135deg, #202a22, #52c77b, #fff3a1)" },
  { title: "Video to Video AI", href: "#", image: "linear-gradient(135deg, #27131a, #ff6590, #865dff)" },
  { title: "Photo to Video Avatar", href: "#", image: "linear-gradient(135deg, #171420, #ffae73, #7466ff)" },
  { title: "AI Video Editor", href: "#", image: "linear-gradient(135deg, #071319, #30b8a7, #d4f28a)" },
  { title: "Mimic Motion", href: "#", image: "linear-gradient(135deg, #17171f, #e85cff, #74dbff)" },
  { title: "Face Swap Video", href: "#", image: "linear-gradient(135deg, #251b12, #ff8a3d, #ffd5af)" },
  { title: "Animate a Picture", href: "#", image: "linear-gradient(135deg, #131c2d, #5e8dff, #f5f7ff)" },
  { title: "Video Upscaler", href: "#", image: "linear-gradient(135deg, #181818, #868686, #ffffff)" },
  { title: "Motion Control", href: "#", image: "linear-gradient(135deg, #17212a, #55c1e7, #ffedb2)" },
  { title: "Remove Object from Video", href: "#", image: "linear-gradient(135deg, #2a151c, #ff5b84, #fecfd8)" },
  { title: "AI Video Extender", href: "#", image: "linear-gradient(135deg, #111a31, #3868ff, #8bffdc)" },
  { title: "AI Animation Generator", href: "#", image: "linear-gradient(135deg, #211428, #b86dff, #fff169)" },
  { title: "AI Sound Effect Generator", href: "#", image: "linear-gradient(135deg, #101820, #11a58b, #ffdb74)" },
  { title: "Lip Sync AI", href: "#", image: "linear-gradient(135deg, #25111a, #f45775, #755cff)" },
  { title: "Denoise Video", href: "#", image: "linear-gradient(135deg, #101114, #585d6a, #e4ebff)" },
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Creative Tools",
    links: [
      "Pollo Agent",
      "AI Video Generator",
      "Text to Video AI",
      "Image to Video AI",
      "Reference to Video",
      "Photo to Video Avatar",
      "AI Video Editor",
      "AI Image Generator",
      "AI Voice Generator",
    ],
  },
  {
    title: "Video Models",
    links: ["Pollo 2.5", "Veo 3", "Sora 2", "Kling 3.0", "Seedance 2.0", "Happy Horse", "Runway", "Luma AI"],
  },
  {
    title: "Image Models",
    links: ["GPT Image 2", "Nano Banana 2", "Recraft", "Ideogram", "Stable Diffusion", "FLUX AI", "Dall-E", "Imagen"],
  },
  {
    title: "Apps",
    links: [
      "Clone Viral Video",
      "UGC Video Ads",
      "Anime Video",
      "Story Video",
      "Music Video",
      "News Video",
      "Explainer Video",
    ],
  },
  {
    title: "Company",
    links: [
      "About Us",
      "Contact Us",
      "Pricing",
      "API",
      "What's New",
      "MCP Server",
      "Download App",
      "Resources",
      "Privacy Policy",
      "Terms and Conditions",
    ],
  },
];

export const workspaceNav: WorkspaceNavItem[] = [
  { label: "Home", icon: "home", active: true },
  { label: "Create", icon: "sparkle" },
  { label: "Agent", icon: "headphones" },
  { label: "Creative Suite", icon: "label", muted: true },
  { label: "Creative Studio", icon: "palette" },
  { label: "Marketing Studio", icon: "megaphone" },
  { label: "Commerce Studio", icon: "bag" },
  { label: "Use Cases", icon: "grid", dividerBefore: true },
  { label: "Tools", icon: "toolbox" },
  { label: "Effects", icon: "cards" },
  { label: "Assets", icon: "calendar", dividerBefore: true },
  { label: "App", icon: "phone", dividerBefore: true },
  { label: "API", icon: "api" },
];

export const workspaceStudios: WorkspaceStudio[] = [
  { label: "Creative Studio", icon: "palette", active: true },
  { label: "Marketing Studio", icon: "megaphone" },
  { label: "Commerce Studio", icon: "bag" },
];

export const showcaseCards: ShowcaseCard[] = [
  {
    title: "GPT Image 2",
    large: true,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "POLLO AGENT",
    large: true,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Video Effects",
    image:
      "https://images.unsplash.com/photo-1542204637-e67bc7d41e48?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "AI Transition",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "Camera Control",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=720&q=80",
  },
];

export const workspaceTools: WorkspaceTool[] = [
  { title: "Video Upscaler", icon: "badge-hd" },
  { title: "Video Enhancer", icon: "sparkle" },
  { title: "Video Background Remover", icon: "crop" },
  { title: "Face Swap Video", icon: "face" },
  { title: "Video Subtitle Remover", icon: "captions" },
  { title: "Lip Sync AI", icon: "mouth" },
  { title: "AI Video Extender", icon: "rotate" },
  { title: "Image Upscaler", icon: "photo-up" },
  { title: "Background Remover", icon: "erase" },
];

export const workspaceModels: WorkspaceModel[] = [
  {
    name: "Seedance 2.0",
    logo: "seedance",
    tags: ["New", "50% OFF"],
    description: "Fluid, cohesive multi-shot video outputs",
  },
  {
    name: "Sora 2",
    logo: "sora",
    tags: ["Audio"],
    description: "Realistic visuals & audio (supports face uploads)",
  },
  {
    name: "Veo 3.1",
    logo: "google",
    tags: ["Audio"],
    description: "Frame to frame control & multi-image reference",
  },
  {
    name: "Kling 3.0",
    logo: "kling",
    tags: ["Audio", "Unlimited Free"],
    description: "Multi-shot cinematic storytelling",
  },
  {
    name: "HappyHorse 1.0",
    logo: "horse",
    tags: ["New", "30% OFF"],
    description: "Cinematic realism with native audio-visual sync",
  },
  {
    name: "Nano Banana 2",
    logo: "google",
    tags: ["New", "Unlimited Free"],
    description: "Faster high-fidelity image generation",
  },
  {
    name: "GPT Image 2.0",
    logo: "sora",
    tags: ["New", "Unlimited Free"],
    description: "Near-perfect text and extreme precision",
  },
  {
    name: "Seedream 5.0 Lite",
    logo: "seedance",
    tags: ["New", "Unlimited Free"],
    description: "Real-time web retrieval & precise editing controls",
  },
];

export const workspaceFeatures: WorkspaceFeature[] = [
  {
    title: "AI Video Generator",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Text to Video AI",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Image to Video AI",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Reference to Video",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Video to Video AI",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Photo to Video Avatar",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "AI Video Editor",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Mimic Motion",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Face Swap Video",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Animate a Picture",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Video Upscaler",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Motion Control",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Remove Object from Video",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "AI Video Extender",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "AI Animation Generator",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "AI Sound Effect Generator",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Lip Sync AI",
    image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Denoise Video",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Video Background Remover",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Video to Anime",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "AI Hug Generator",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Drunk Dance",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=460&q=70",
  },
  {
    title: "Earth Zoom In",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=460&q=70",
  },
];
