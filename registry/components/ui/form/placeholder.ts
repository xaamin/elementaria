/**
 * The color of every placeholder of the fields: softer than the help texts
 * (typography-500), so it doesn't read as a value already typed. It replaces
 * the different shades of the primitives (muted-foreground, foreground/60,
 * foreground/50) through tailwind-merge.
 */
export const placeholderClassName = 'placeholder:text-typography-400';

/** The same shade for the placeholders drawn as text, like FileInput's */
export const placeholderTextClassName = 'text-typography-400';
