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
        color: '#ECECEC',
        backgroundColor: '#0b0b0d',
        fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif",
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
        textDecoration: 'none',
        transition: 'color 180ms ease, text-decoration-color 180ms ease'
    },
    'a:hover': {
        textDecoration: 'underline',
        textDecorationColor: theme.colors?.primary?.deco?.(0) || 'rgba(255,159,64,0.6)'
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

    /* Sticky header & navigation */
    '.site-header': {
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backdropFilter: 'blur(10px) saturate(120%)',
        WebkitBackdropFilter: 'blur(10px) saturate(120%)',
        background: 'linear-gradient(180deg, rgba(14,14,16,0.75), rgba(14,14,16,0.45))',
        borderBottom: `1px solid ${theme.colors.primary.deco(1)}`
    },
    '.site-header .container': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.space(4),
        width: 'min(1100px, 100%)',
        margin: '0 auto',
        padding: theme.space([3, 6])
    },
    '.site-brand': {
        display: 'flex',
        alignItems: 'baseline',
        gap: theme.space(2),
        fontFamily: "'Protomolecule', system-ui, sans-serif",
        letterSpacing: '0.12em'
    },
    '.site-brand .accent': {
        color: theme.colors.primary.main(4)
    },
    '.site-nav': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.space(4)
    },
    '.site-nav a': {
        color: 'inherit',
        opacity: 0.9
    },
    '.site-nav a:hover': {
        opacity: 1
    },
    '.site-cta': {
        display: 'inline-block',
        padding: theme.space([2, 4]),
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        borderRadius: 12,
        background: 'linear-gradient(180deg, rgba(14,14,16,0.72), rgba(14,14,16,0.56))',
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}`,
        color: 'inherit'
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
        borderRadius: 12,
        backdropFilter: 'blur(8px) saturate(115%)',
        WebkitBackdropFilter: 'blur(8px) saturate(115%)',
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}`,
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
        padding: theme.space([1, 3]),
        fontSize: '0.9rem',
        lineHeight: 1.2,
        color: 'inherit',
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        borderRadius: 9999,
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
    },

    /* Generic card with cut corners */
    '.card': {
        position: 'relative',
        overflow: 'hidden',
        clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)',
        boxShadow: `0 10px 40px rgba(0,0,0,0.35), inset 0 0 0 1px ${theme.colors.primary.deco(2)}`,
        transition: 'transform 120ms ease, box-shadow 200ms ease'
    },
    '.card::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: `linear-gradient(180deg, transparent, rgba(255,191,128,0.04))`
    },
    '.card:hover': {
        boxShadow: `0 14px 48px rgba(0,0,0,0.45), inset 0 0 0 1px ${theme.colors.primary.deco(1)}`
    },

    /* Multipass (Fifth Element inspired) hero card */
    '.multipass-card': {
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: 'minmax(220px, 320px) 1fr',
        gridAutoRows: 'auto',
        gap: theme.space(6),
        width: '100%',
        padding: theme.space(6),
        color: 'inherit',
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        background: 'linear-gradient(180deg, rgba(14,14,16,0.82), rgba(14,14,16,0.62))',
        backdropFilter: 'blur(10px) saturate(120%)',
        WebkitBackdropFilter: 'blur(10px) saturate(120%)',
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}, 0 0 22px 0 ${theme.colors.primary.deco(2)}`
    },
    '.multipass-card::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(90deg, transparent, ${theme.colors.primary.deco(2)}, transparent)`,
        opacity: 0.08,
        pointerEvents: 'none'
    },

    '.multipass-card .mp-header': {
        gridColumn: '1 / -1',
        display: 'grid',
        gridTemplateColumns: 'auto minmax(0, 1fr) auto',
        gridTemplateAreas: "'label chip id'",
        alignItems: 'center',
        gap: theme.space(3),
        padding: theme.space([2, 3]),
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        background: `linear-gradient(180deg, ${theme.colors.primary.deco(1)}, transparent)`
    },
    '.multipass-card .mp-label': {
        fontFamily: "'Protomolecule', system-ui, sans-serif",
        letterSpacing: '0.16em',
        fontSize: '1.35rem',
        lineHeight: 1,
        gridArea: 'label'
    },
    '.multipass-card .mp-id': {
        fontSize: '0.9rem',
        opacity: 0.9,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        minWidth: 0,
        gridArea: 'id'
    },

    '.multipass-card .mp-chip': {
        justifySelf: 'center',
        width: 56,
        height: 38,
        borderRadius: 6,
        border: '1px solid hsla(42, 90%, 60%, 0.8)',
        background: 'repeating-linear-gradient(90deg, hsla(43, 90%, 50%, 0.55) 0 6px, hsla(43, 90%, 40%, 0.55) 6px 12px)',
        boxShadow: 'inset 0 0 0 2px hsla(43, 90%, 75%, 0.25), 0 0 12px hsla(28, 90%, 50%, 0.2)',
        gridArea: 'chip'
    },

    '.multipass-card .mp-photo': {
        gridColumn: '1 / 2',
        gridRow: '2 / span 2',
        alignSelf: 'stretch'
    },
    '.multipass-card .mp-photo-frame': {
        position: 'relative',
        borderRadius: 12,
        overflow: 'hidden',
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        boxShadow: `inset 0 0 0 1px ${theme.colors.primary.deco(2)}`
    },
    '.multipass-card .mp-photo-frame::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(255, 150, 64, 0.18), rgba(255, 120, 0, 0.12))',
        mixBlendMode: 'screen',
        opacity: 1,
        pointerEvents: 'none',
        transition: 'opacity 200ms ease'
    },
    '.multipass-card .mp-photo-frame::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        // subtle horizontal scanlines for VHS look
        backgroundImage: 'repeating-linear-gradient(180deg, rgba(255, 140, 0, 0.10) 0 1px, rgba(0,0,0,0) 1px 3px)',
        opacity: 0.45,
        pointerEvents: 'none',
        transition: 'opacity 200ms ease'
    },
    '.multipass-card .mp-photo-frame img': {
        display: 'block',
        width: '100%',
        height: 'auto',
        filter: 'contrast(1.18) brightness(0.95) saturate(1.25) sepia(0.35) hue-rotate(-10deg) blur(0.2px)',
        transition: 'filter 200ms ease'
    },
    '.multipass-card .mp-photo-frame:hover::before': {
        opacity: 0
    },
    '.multipass-card .mp-photo-frame:hover::after': {
        opacity: 0
    },
    '.multipass-card .mp-photo-frame:hover img': {
        filter: 'none'
    },

    '.multipass-card .mp-info': {
        gridColumn: '2 / 3',
        gridRow: '2 / 3',
        display: 'grid',
        gap: theme.space(3)
    },
    '.multipass-card .mp-name': {
        margin: 0,
        fontFamily: "'Protomolecule', system-ui, sans-serif",
        letterSpacing: '0.08em',
        fontSize: 'clamp(1.6rem, 4vw, 2.4rem)'
    },
    '.multipass-card .mp-role': {
        margin: 0,
        opacity: 0.9
    },
    '.multipass-card .mp-meta': {
        display: 'flex',
        flexWrap: 'wrap',
        gap: theme.space(2)
    },
    '.multipass-card .mp-meta span': {
        display: 'inline-block',
        padding: theme.space([1, 2]),
        fontSize: '0.85rem',
        lineHeight: 1.2,
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        background: 'linear-gradient(180deg, rgba(14,14,16,0.64), rgba(14,14,16,0.48))'
    },

    '.multipass-card .mp-barcode': {
        height: 56,
        border: `1px solid ${theme.colors.primary.deco(1)}`,
        backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.9) 0 2px, transparent 2px 4px, rgba(255,255,255,0.85) 4px 7px, transparent 7px 9px)',
        opacity: 0.9
    },

    '.multipass-card .mp-cta': {
        gridColumn: '2 / 3',
        gridRow: '3 / 4',
        justifySelf: 'end',
        alignSelf: 'center'
    },

    '.multipass-card .mp-holo': {
        position: 'absolute',
        top: theme.space(3),
        right: theme.space(3),
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'conic-gradient(from 0deg, rgba(255,191,128,0.12), rgba(255,191,128,0.02), rgba(255,191,128,0.12))',
        filter: 'blur(6px)',
        animation: 'mp-spin 12s linear infinite',
        pointerEvents: 'none'
    },

    // Contact grid base styles
    '.contact-grid': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: theme.space(4)
    },

    // Anchor offsets to avoid header overlap
    'section[id]': {
        scrollMarginTop: '84px'
    },

    '@keyframes mp-spin': {
        to: { transform: 'rotate(1turn)' }
    },

    '@media (max-width: 800px)': {
        '.multipass-card': {
            gridTemplateColumns: '1fr',
            gap: theme.space(4)
        },
        '.multipass-card .mp-photo': {
            gridColumn: '1',
            gridRow: '2'
        },
        '.multipass-card .mp-info': {
            gridColumn: '1',
            gridRow: '3'
        },
        '.multipass-card .mp-cta': {
            gridColumn: '1',
            gridRow: '4',
            justifySelf: 'start'
        },
        '.multipass-card .mp-holo': {
            width: 90,
            height: 90
        },
        // Multipass header wraps better on small screens
        '.multipass-card .mp-header': {
            gridTemplateColumns: 'auto auto minmax(0, 1fr)',
            gridTemplateAreas: "'label chip id'",
            rowGap: theme.space(2)
        },
        '.multipass-card .mp-label': {
            fontSize: '1.15rem'
        },
        '.multipass-card .mp-id': {
            fontSize: '0.85rem'
        },
        // Contact grid collapses on tablets/phones
        '.contact-grid': {
            gridTemplateColumns: '1fr'
        }
    },

    // Tighter spacing on small phones
    '@media (max-width: 600px)': {
        '.app-main': {
            padding: `${theme.space(4)} !important`,
            gap: `${theme.space(4)} !important`
        },
        '.card': {
            padding: `${theme.space(5)} !important`
        },
        // Stack Multipass header into two rows on small phones
        '.multipass-card .mp-header': {
            gridTemplateColumns: 'auto auto',
            gridTemplateAreas: "'label chip' 'id id'",
            alignItems: 'center'
        },
        '.multipass-card .mp-chip': {
            width: 48,
            height: 32
        },
        '.multipass-card .mp-id': {
            whiteSpace: 'normal',
            overflow: 'visible',
            textOverflow: 'clip'
        }
    }
});
