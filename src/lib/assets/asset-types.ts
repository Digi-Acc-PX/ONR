export type AssetCategory =
  | "text"
  | "shapes"
  | "buttons"
  | "sections"
  | "cards"
  | "icons"
  | "illustrations"
  | "images"
  | "ecommerce"
  | "forms"
  | "backgrounds"
  | "data";

export type AssetVariation =
  | "minimal"
  | "modern"
  | "rounded"
  | "glass"
  | "gradient"
  | "bold"
  | "outline"
  | "elegant"
  | "shadow"
  | "borderless"
  | "split"
  | "image-bg"
  | "product-showcase"
  | "typography"
  | "video-bg";

export type EditablePropertyGroup =
  | "text"
  | "typography"
  | "colors"
  | "dimensions"
  | "spacing"
  | "appearance"
  | "ecommerce"
  | "image"
  | "link"
  | "advanced";

export interface AssetProps {
  // Content
  text?: string;
  subtitle?: string;
  body?: string;
  badge?: string;
  buttonText?: string;
  secondaryButtonText?: string;
  linkUrl?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  items?: string[];
  // Ecommerce
  price?: string;
  comparePrice?: string;
  discount?: string;
  rating?: number;
  reviewCount?: number;
  variants?: string[];
  // Visual / Variant
  variation?: AssetVariation;
  shapeKind?: string;
  iconName?: string;
  chartKind?: "bar" | "line" | "pie" | "progress" | "circular" | "counter" | "table" | "comparison" | "steps" | "milestone";
  chartValues?: number[];
  formKind?: string;
  bgKind?: string;
  // Typography
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  lineHeight?: number;
  letterSpacing?: number;
  textAlign?: "left" | "center" | "right";
  textColor?: string;
  // Appearance
  bgColor?: string;
  gradient?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  shadow?: "none" | "soft" | "medium" | "strong";
  opacity?: number;
  blur?: number;
  // Dimensions & Layout
  width?: string;
  height?: string;
  padding?: number;
  margin?: number;
  gap?: number;
  x?: number;
  y?: number;
  rotation?: number;
  zIndex?: number;
  // Responsive visibility
  showDesktop?: boolean;
  showTablet?: boolean;
  showMobile?: boolean;
  // Advanced
  hoverEffect?: "none" | "lift" | "glow" | "scale";
  animation?: "none" | "fade" | "slide" | "zoom";
  customCss?: string;
}

export interface DesignAssetDefinition {
  id: string;
  name: string;
  category: AssetCategory;
  subcategory: string;
  assetType: string;
  description: string;
  tags: string[];
  popular?: boolean;
  recommended?: boolean;
  variations: AssetVariation[];
  editableGroups: EditablePropertyGroup[];
  defaultProps: AssetProps;
  createdAt: string;
  updatedAt: string;
}

export interface CanvasElement {
  instanceId: string;
  assetId: string;
  name: string;
  category: AssetCategory;
  assetType: string;
  props: AssetProps;
  tabletProps?: Partial<AssetProps>;
  mobileProps?: Partial<AssetProps>;
  locked?: boolean;
  hidden?: boolean;
  groupId?: string | null;
}

export interface SavedCustomAsset {
  id: string;
  name: string;
  baseAssetId: string;
  category: AssetCategory;
  assetType: string;
  props: AssetProps;
  createdAt: string;
}

export interface UserAssetCollection {
  id: string;
  name: string;
  assetIds: string[];
  createdAt: string;
}

export const ASSET_CATEGORY_META: Array<{
  id: AssetCategory;
  label: string;
  shortLabel: string;
}> = [
  { id: "text", label: "Typography & Text", shortLabel: "Text" },
  { id: "shapes", label: "Shapes & Geometry", shortLabel: "Shapes" },
  { id: "buttons", label: "Buttons & CTAs", shortLabel: "Buttons" },
  { id: "sections", label: "Website Sections", shortLabel: "Sections" },
  { id: "cards", label: "Cards & Containers", shortLabel: "Cards" },
  { id: "icons", label: "Icons", shortLabel: "Icons" },
  { id: "illustrations", label: "Illustrations", shortLabel: "Illustrations" },
  { id: "images", label: "Image & Media", shortLabel: "Images" },
  { id: "ecommerce", label: "Ecommerce", shortLabel: "Ecommerce" },
  { id: "forms", label: "Forms & Inputs", shortLabel: "Forms" },
  { id: "backgrounds", label: "Backgrounds & Decor", shortLabel: "Backgrounds" },
  { id: "data", label: "Charts & Business", shortLabel: "Data Viz" },
];
