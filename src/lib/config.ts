/** The API that holds accounts. Unset: the forms show, but submitting says the service is unavailable. */
export const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) ?? "").replace(/\/+$/, "");

export const MAIN_SITE = ((import.meta.env.VITE_MAIN_SITE_URL as string | undefined) ?? "https://anoneurx.com/en-us").replace(/\/+$/, "");
export const DASHBOARDS = ((import.meta.env.VITE_DASHBOARDS_URL as string | undefined) ?? "https://dashboards.anoneurx.com").replace(/\/+$/, "");
