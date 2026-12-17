// Lets inline styles set CSS variables, like style={{ '--startX': '20vw' }}.
declare module 'react' {
    interface CSSProperties {
        [variable: `--${string}`]: string | number | undefined;
    }
}

// Makes this file a module, so the block above adds to React's types
// instead of replacing them.
export {};
