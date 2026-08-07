export const COLORS = {
  // Primary Clinical Palette
  primary: '#0F766E',       // Deep Clinical Teal
  primaryDark: '#115E59',   // Rich Shadow Teal
  primaryLight: '#14B8A6',  // Vivid Mint Teal
  accent: '#0D9488',        // Accent Mint
  accentLight: '#CCFBF1',    // Ultra Soft Mint Tint

  // Backgrounds & Surface
  background: '#F8FAFC',    // Pure Fresh Clinical Slate Tint
  surface: '#FFFFFF',       // Card Surface White
  surfaceSecondary: '#F1F5F9', // Elevated Card Neutral
  surfaceGlass: 'rgba(255, 255, 255, 0.92)',

  // Text Hierarchy
  textPrimary: '#0F172A',   // High Contrast Dark Slate
  textSecondary: '#475569', // Muted Body Slate
  textMuted: '#94A3B8',     // Subtitle Grey
  textLight: '#FFFFFF',     // Crisp White Text

  // Medical Alert & Badges
  emergency: '#DC2626',     // Urgent Red
  emergencyBg: '#FEF2F2',   // Soft Red Tint
  success: '#16A34A',       // Success Green
  successBg: '#F0FDF4',     // Soft Green Tint
  warning: '#D97706',       // Amber Warning
  warningBg: '#FFFBEB',     // Soft Amber Tint
  info: '#2563EB',          // Informational Blue
  infoBg: '#EFF6FF',        // Soft Blue Tint

  // Borders & Dividers
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  shadow: 'rgba(15, 118, 110, 0.08)'
};

export const SHADOWS = {
  small: {
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  }
};
