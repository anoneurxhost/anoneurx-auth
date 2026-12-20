/** The API that holds accounts. Unset: accounts are closed, only Black Link sign-in works. */
export const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) ?? "").replace(/\/+$/, "");
export const ACCOUNTS_OPEN = API_URL !== "";

export const MAIN_SITE = ((import.meta.env.VITE_MAIN_SITE_URL as string | undefined) ?? "https://anoneurx.com/en-us").replace(/\/+$/, "");
export const DASHBOARDS = ((import.meta.env.VITE_DASHBOARDS_URL as string | undefined) ?? "https://dashboards.anoneurx.com").replace(/\/+$/, "");
