/** The name a kit file's HTML is kept under in .kit-data/ref/: its path, flattened. */
export const refId = (file: string): string => file.replace(/[^\w.-]+/g, '_');
