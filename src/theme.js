// Local theme utilities to replace missing exports from @arwes/react in the current Arwes version.
// These implementations are minimal and only cover the features used by src/App.jsx.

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
    }
});
