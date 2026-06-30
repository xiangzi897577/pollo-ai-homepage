import {
  IconApi,
  IconBell,
  IconBriefcase,
  IconCalendar,
  IconCards,
  IconChevronDown,
  IconChevronRight,
  IconCrown,
  IconDeviceMobile,
  IconEraser,
  IconExchange,
  IconGift,
  IconGridDots,
  IconHeadphones,
  IconHomeFilled,
  IconLanguage,
  IconLayoutBottombar,
  IconLogout,
  IconMenu2,
  IconPalette,
  IconPhotoUp,
  IconPlayerPlay,
  IconScissors,
  IconSettings2,
  IconShoppingBag,
  IconSparkles,
  IconSpeakerphone,
  IconSquareRoundedPlus,
  IconStarFilled,
  IconTool,
  IconUserCircle,
  IconVideo,
  IconVolume,
  IconX,
  IconZoomScan,
} from "@tabler/icons-react";

const iconMap = {
  api: IconApi,
  bag: IconShoppingBag,
  bell: IconBell,
  "badge-hd": IconLayoutBottombar,
  briefcase: IconBriefcase,
  calendar: IconCalendar,
  captions: IconVideo,
  cards: IconCards,
  chevron: IconChevronRight,
  close: IconX,
  crop: IconScissors,
  crown: IconCrown,
  erase: IconEraser,
  exchange: IconExchange,
  face: IconUserCircle,
  gift: IconGift,
  google: IconSparkles,
  grid: IconGridDots,
  headphones: IconHeadphones,
  home: IconHomeFilled,
  horse: IconStarFilled,
  kling: IconExchange,
  label: IconChevronDown,
  language: IconLanguage,
  logout: IconLogout,
  megaphone: IconSpeakerphone,
  menu: IconMenu2,
  mouth: IconVolume,
  palette: IconPalette,
  "photo-up": IconPhotoUp,
  play: IconPlayerPlay,
  seedance: IconVolume,
  settings: IconSettings2,
  sora: IconSparkles,
  sparkle: IconSparkles,
  toolbox: IconTool,
  plus: IconSquareRoundedPlus,
  rotate: IconZoomScan,
} as const;

export type WorkspaceIconName = keyof typeof iconMap;

type IconProps = {
  name: string;
  size?: number;
  stroke?: number;
};

export function WorkspaceIcon({ name, size = 22, stroke = 2 }: IconProps) {
  const Icon = iconMap[name as WorkspaceIconName] ?? IconSparkles;
  return <Icon size={size} stroke={stroke} />;
}
