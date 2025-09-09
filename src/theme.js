// Local theme utilities to replace missing exports from @arwes/react in the current Arwes version.
// These implementations are minimal and only cover the features used by src/App.jsx.

// Import Protomolecule font assets so Vite can serve them and we can reference their URLs in @font-face.
import ProtomoleculeWoff2 from './Protomolecule.woff2';
import ProtomoleculeWoff from './Protomolecule.woff';

// Simple helper to convert spacing tokens to CSS values.
const space = (value) => {
    const toUnit = (v) => (typeof v === 'number' ? `${0.25 * v}rem` : String(v));
    if (Array.isArray(value)) {
        return value.map(toUnit).join(' ');
    }
    return toUnit(value);
};

// Simple color palette utilities inspired by Arwes theme API.
const createPrimaryColors = () => {
    // Orange accent palette with neutral/dark backgrounds.
    const baseHue = 28; // warm orange
    const main = (i = 0) => `hsl(${baseHue}, 90%, ${Math.max(30, 52 - i * 6)}%)`;
    const deco = (i = 0) => `hsla(${baseHue}, 85%, ${Math.min(80, 60 + i * 5)}%, 0.5)`;
    // Neutral dark greys for backgrounds regardless of hue.
    const bg = (i = 0) => `hsl(240, 8%, ${Math.max(4, 10 - i * 2)}%)`;
    return {main, deco, bg};
};

export const createAppTheme = () => {
    return {
        space,
        colors: {
            primary: createPrimaryColors()
        }
    };
};

export const createAppStylesBaseline = (theme) => ({
    '@font-face': {
        fontFamily: 'Protomolecule',
        src: `url(${ProtomoleculeWoff2}) format('woff2'), url(${ProtomoleculeWoff}) format('woff')`,
        fontWeight: 'normal',
        fontStyle: 'normal',
        fontDisplay: 'swap'
    },
    '*, *::before, *::after': {
        boxSizing: 'border-box'
    },
    html: {
        fontSize: '16px'
    },
    'html, body, #root': {
        height: '100%'
    },
    body: {
        margin: 0,
        color: '#F2F2F2', // off-white text
        backgroundColor: '#0e0e10', // dark grey background
        fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif",
        lineHeight: 1.5,
        textRendering: 'optimizeLegibility',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale'
    },
    'h1, h2, h3, h4': {
        fontFamily: "'Protomolecule', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    },
    a: {
        color: theme.colors?.primary?.main?.(4) || '#ff9f40',
        textDecoration: 'none'
    },
    'img, svg, video, canvas, audio, iframe, embed, object': {
        display: 'block',
        maxWidth: '100%'
    },
    'button, input, select, textarea': {
        font: 'inherit'
    },
    ':root': {
        '--arwes-frames-bg-color': 'transparent',
        '--arwes-frames-bg-filter': 'none',
        '--arwes-frames-line-color': '#FFBF80',
        'scroll-behavior': 'smooth'
    },
    '.arwes-react-frames-framesvg': {
        '--arwes-frames-bg-color': 'transparent',
        '--arwes-frames-bg-filter': 'none',
        '--arwes-frames-line-color': '#FFBF80'
    },
    '.arwes-react-frames-framesvg [data-name=bg]': {
        '--arwes-frames-line-color': '#ff9f40',
        color: 'transparent'
    },
    '.arwes-react-frames-framesvg [data-name=line]': {
        color: theme.colors?.primary?.main?.(4) || '#ff9f40'
    },
    '.neo-btn': {
        display: 'inline-block',
        padding: theme.space([3, 5]),
        color: 'inherit',
        background: 'linear-gradient(180deg, rgba(14,14,16,0.72), rgba(14,14,16,0.56))',
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        clipPath: 'polygon(8% 0%, 92% 0%, 100% 8%, 100% 92%, 92% 100%, 8% 100%, 0% 92%, 0% 8%)',
        backdropFilter: 'blur(8px) saturate(115%)',
        WebkitBackdropFilter: 'blur(8px) saturate(115%)',
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}, 0 0 12px 0 ${theme.colors.primary.deco(2)}`,
        transition: 'box-shadow 200ms ease, border-color 200ms ease, transform 100ms ease',
        textDecoration: 'none'
    },
    '.neo-btn:hover': {
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(0)}, 0 0 18px 2px ${theme.colors.primary.deco(1)}`,
        borderColor: theme.colors.primary.deco(0)
    },
    '.neo-btn:focus-visible': {
        outline: `2px dashed ${theme.colors.primary.main(4)}`,
        outlineOffset: 2
    },
    '.neo-btn:active': {
        transform: 'translateY(1px)'
    },
    '.chip-wrap': {
        display: 'flex',
        flexWrap: 'wrap',
        gap: theme.space(2)
    },
    '.neo-chip': {
        display: 'inline-block',
        padding: theme.space([1, 2]),
        fontSize: '0.9rem',
        lineHeight: 1.2,
        color: 'inherit',
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        clipPath: 'polygon(10% 0%, 100% 0%, 100% 70%, 90% 100%, 0% 100%, 0% 30%)',
        background: 'linear-gradient(180deg, rgba(14,14,16,0.64), rgba(14,14,16,0.48))',
        backdropFilter: 'blur(6px) saturate(110%)',
        WebkitBackdropFilter: 'blur(6px) saturate(110%)',
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}`,
        transition: 'box-shadow 200ms ease, border-color 200ms ease'
    },
    '.neo-chip:hover': {
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(0)}, 0 0 8px 0 ${theme.colors.primary.deco(2)}`,
        borderColor: theme.colors.primary.deco(0)
    },
    '.neo-chip:focus-visible': {
        outline: `2px dashed ${theme.colors.primary.main(4)}`,
        outlineOffset: 2
    }
});
