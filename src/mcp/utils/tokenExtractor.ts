import { TokenCategory, TokenMeta } from "../types";
import { colors, sizes, shadows, fontWeights, lineHeights, letterSpacings, motion, zIndices, breakpoints } from "../../components/theme/tokens";

// Token index for O(1) lookup
const tokenIndex = new Map<string, TokenMeta>();
let indexBuilt = false;

function buildTokenIndex() {
  if (indexBuilt) return;
  const categories = extractTokens();
  for (const category of categories) {
    for (const token of category.tokens) {
      tokenIndex.set(token.path, token);
    }
  }
  indexBuilt = true;
}

/**
 * Get a token by its path (e.g., "colors.primary.500")
 */
export function getTokenByPath(path: string): TokenMeta | null {
  buildTokenIndex();
  return tokenIndex.get(path) || null;
}

/**
 * Extract all design tokens from the library
 * 
 * @returns Array of token categories with their tokens
 */
export function extractTokens(): TokenCategory[] {
  const categories: TokenCategory[] = [];

  // Colors
  const colorTokens: TokenMeta[] = [];
  for (const [paletteName, palette] of Object.entries(colors)) {
    for (const [shade, value] of Object.entries(palette)) {
      colorTokens.push({
        path: `colors.${paletteName}.${shade}`,
        value: value as string,
        type: "color",
        description: `${paletteName} color, shade ${shade}`,
      });
    }
  }
  categories.push({
    name: "colors",
    description: "Color palettes with 50-900 shade scales",
    tokens: colorTokens,
  });

  // Spacing
  const spacingTokens: TokenMeta[] = Object.entries(sizes.spacing).map(([key, value]) => ({
    path: `spacing.${key}`,
    value: value as string,
    type: "spacing",
    description: `Spacing value: ${key}`,
  }));
  categories.push({
    name: "spacing",
    description: "Spacing scale for margins, paddings, gaps",
    tokens: spacingTokens,
  });

  // Typography sizes
  const textTokens: TokenMeta[] = Object.entries(sizes.text).map(([key, value]) => ({
    path: `text.${key}`,
    value: value as string,
    type: "fontSize",
    description: `Font size: ${key}`,
  }));
  categories.push({
    name: "text",
    description: "Typography size scale",
    tokens: textTokens,
  });

  // Border radius
  const radiusTokens: TokenMeta[] = Object.entries(sizes.borderRadius).map(([key, value]) => ({
    path: `borderRadius.${key}`,
    value: value as string,
    type: "borderRadius",
    description: `Border radius: ${key}`,
  }));
  categories.push({
    name: "borderRadius",
    description: "Border radius scale",
    tokens: radiusTokens,
  });

  // Shadows
  const shadowTokens: TokenMeta[] = Object.entries(shadows).map(([key, value]) => ({
    path: `shadow.${key}`,
    value: value as string,
    type: "shadow",
    description: `Shadow: ${key}`,
  }));
  categories.push({
    name: "shadows",
    description: "Elevation shadow scale",
    tokens: shadowTokens,
  });

  // Font weights
  const fontWeightTokens: TokenMeta[] = Object.entries(fontWeights).map(([key, value]) => ({
    path: `fontWeight.${key}`,
    value: value as number,
    type: "fontWeight",
    description: `Font weight: ${key}`,
  }));
  categories.push({
    name: "fontWeights",
    description: "Font weight scale",
    tokens: fontWeightTokens,
  });

  // Line heights
  const lineHeightTokens: TokenMeta[] = Object.entries(lineHeights).map(([key, value]) => ({
    path: `lineHeight.${key}`,
    value: value as number,
    type: "lineHeight",
    description: `Line height: ${key}`,
  }));
  categories.push({
    name: "lineHeights",
    description: "Line height scale",
    tokens: lineHeightTokens,
  });

  // Letter spacings
  const letterSpacingTokens: TokenMeta[] = Object.entries(letterSpacings).map(([key, value]) => ({
    path: `letterSpacing.${key}`,
    value: value as string,
    type: "letterSpacing",
    description: `Letter spacing: ${key}`,
  }));
  categories.push({
    name: "letterSpacings",
    description: "Letter spacing scale",
    tokens: letterSpacingTokens,
  });

  // Motion durations
  const durationTokens: TokenMeta[] = Object.entries(motion.duration).map(([key, value]) => ({
    path: `duration.${key}`,
    value: value as string,
    type: "duration",
    description: `Animation duration: ${key}`,
  }));
  categories.push({
    name: "motion.duration",
    description: "Animation duration scale",
    tokens: durationTokens,
  });

  // Motion easings
  const easingTokens: TokenMeta[] = Object.entries(motion.easing).map(([key, value]) => ({
    path: `easing.${key}`,
    value: value as string,
    type: "easing",
    description: `Animation easing: ${key}`,
  }));
  categories.push({
    name: "motion.easing",
    description: "Animation easing curves",
    tokens: easingTokens,
  });

  // Z-indices
  const zIndexTokens: TokenMeta[] = Object.entries(zIndices).map(([key, value]) => ({
    path: `zIndex.${key}`,
    value: value as number,
    type: "zIndex",
    description: `Z-index layer: ${key}`,
  }));
  categories.push({
    name: "zIndices",
    description: "Stacking context ladder",
    tokens: zIndexTokens,
  });

  // Breakpoints
  const breakpointTokens: TokenMeta[] = Object.entries(breakpoints).map(([key, value]) => ({
    path: `breakpoint.${key}`,
    value: value as string,
    type: "breakpoint",
    description: `Viewport breakpoint: ${key}`,
  }));
  categories.push({
    name: "breakpoints",
    description: "Responsive breakpoints (em-based)",
    tokens: breakpointTokens,
  });

  return categories;
}