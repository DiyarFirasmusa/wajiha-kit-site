/** The name a kit file's HTML is kept under in src/site/generated/ref/: its path, flattened. */
export const refId = (file: string): string => file.replace(/[^\w.-]+/g, '_');
