/** The only file that reads `process.env`. `NEXT_PUBLIC_*` values are sent to the browser: no secrets. */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

/** The TaskMagix website, or null when it is not configured. */
export const TASKMAGIX_URL = process.env.NEXT_PUBLIC_TASKMAGIX_URL || null;
