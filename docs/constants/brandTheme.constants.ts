import {
  createTheme,
  DARK_THEME,
  GITHUB_DARK,
  GITHUB_LIGHT,
  LIGHT_THEME,
} from '@phytech/react-native-markdown';

const BRAND_RADII = { sm: 2, md: 3, lg: 4 };

export const BRAND_LIGHT_THEME = createTheme(
  {
    colors: {
      background: '#FAFAF9',
      text: '#2A2A2C',
      textMuted: '#616164',
      heading: '#0F0F0F',
      link: '#C23A00',
      accent: '#FF4F00',
      accentContrast: '#FFFFFF',
      border: '#D0D0CD',
      surface: '#F1F1EF',
      surfaceStrong: '#E6E6E3',
      tableStripe: '#F5F5F3',
      codeText: '#0F0F0F',
      inlineCodeBackground: '#E9E9E6',
      blockquoteBorder: '#0F0F0F',
      placeholder: '#E6E6E3',
    },
    radii: BRAND_RADII,
    code: GITHUB_LIGHT,
  },
  LIGHT_THEME,
);

export const BRAND_DARK_THEME = createTheme(
  {
    colors: {
      background: '#151515',
      text: '#DCDCD9',
      textMuted: '#8F8F8B',
      heading: '#EDEDEB',
      link: '#FF7A3D',
      accent: '#FF5A0F',
      accentContrast: '#0C0C0C',
      border: '#2A2A2A',
      surface: '#101010',
      surfaceStrong: '#1F1F1F',
      tableStripe: '#191919',
      codeText: '#EDEDEB',
      inlineCodeBackground: '#232323',
      blockquoteBorder: '#EDEDEB',
      placeholder: '#232323',
    },
    radii: BRAND_RADII,
    code: GITHUB_DARK,
  },
  DARK_THEME,
);
