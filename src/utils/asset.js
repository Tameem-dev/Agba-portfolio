/** Resolve a file in /public against the deploy base (works on sub-paths too). */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
