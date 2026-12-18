export const colors = {
  bg: '#05040B',
  ink: '#FFFFFF',
  inkSoft: 'rgba(255,255,255,0.62)',
  inkFaint: 'rgba(255,255,255,0.38)',
  glassBorder: 'rgba(255,255,255,0.16)',
  glassEdge: 'rgba(255,255,255,0.28)',
  glassFill: 'rgba(255,255,255,0.07)',
  accent: '#FA5C8A',
  accentAlt: '#8B5CF6',
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 26,
  xl: 34,
  pill: 999,
};

export type Palette = readonly [string, string, string];

export const defaultPalette: Palette = ['#FA5C8A', '#8B5CF6', '#16102E'];
