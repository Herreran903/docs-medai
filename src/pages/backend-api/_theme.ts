import type {ColorMode} from '@docusaurus/theme-common';
import type {RedocRawOptions} from 'redoc';

const colours = {
  light: {
    primary: '#1a5c49',
    success: '#1d8127',
    warning: '#a35c00',
    error: '#c62828',
    text: '#1a2622',
    textSoft: '#53625b',
    border: 'rgba(0, 0, 0, 0.1)',
    nested: '#f3f7f4',
    code: '#b3261e',
    codeBackground: 'rgba(12, 52, 40, 0.06)',
    side: '#f3f7f4',
    sideActive: '#dfe9e2',
    panel: '#0c3428',
    sample: '#06211a',
  },
  dark: {
    primary: '#7fcbb3',
    success: '#7fd196',
    warning: '#ffb95c',
    error: '#ff9a8f',
    text: '#e3e3e3',
    textSoft: '#b4bdb9',
    border: 'rgba(255, 255, 255, 0.15)',
    nested: '#242827',
    code: '#ffa79d',
    codeBackground: 'rgba(255, 255, 255, 0.08)',
    side: '#1b1b1d',
    sideActive: '#2b3431',
    panel: '#14201c',
    sample: '#0b1310',
  },
};

export function redocTheme(mode: ColorMode): RedocRawOptions['theme'] {
  const c = colours[mode];
  const font = 'var(--ifm-font-family-base)';
  return {
    colors: {
      primary: {main: c.primary, light: c.primary},
      success: {main: c.success},
      warning: {main: c.warning},
      error: {main: c.error},
      gray: {50: c.nested, 100: c.nested},
      text: {primary: c.text, secondary: c.textSoft},
      border: {dark: c.border, light: c.border},
      // The tabs are on the right panel, which is dark in both modes.
      responses: {
        success: {tabTextColor: '#7fd196'},
        error: {tabTextColor: '#ff9a8f'},
        redirect: {tabTextColor: '#ffb95c'},
        info: {tabTextColor: '#87ceeb'},
      },
    },
    schema: {
      linesColor: c.primary,
      nestedBackground: c.nested,
    },
    typography: {
      fontSize: '15px',
      fontFamily: font,
      headings: {fontFamily: font, fontWeight: '600'},
      code: {
        fontFamily: 'var(--ifm-font-family-monospace)',
        color: c.code,
        backgroundColor: c.codeBackground,
      },
      links: {color: c.primary, hover: c.primary},
    },
    sidebar: {
      backgroundColor: c.side,
      textColor: c.text,
      activeTextColor: c.primary,
      groupItems: {activeBackgroundColor: c.sideActive},
      level1Items: {activeBackgroundColor: c.sideActive},
    },
    rightPanel: {
      backgroundColor: c.panel,
      servers: {
        overlay: {backgroundColor: c.side, textColor: c.text},
        url: {backgroundColor: c.nested},
      },
    },
    codeBlock: {backgroundColor: c.sample},
    fab: {backgroundColor: '#1a5c49', color: '#ffffff'},
  };
}
