const DEFAULT_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_BASE_URL_DEV
    : process.env.NEXT_PUBLIC_BASE_URL_PROD;

console.info("process.env.NODE_ENV:", process.env.NODE_ENV);
console.info("base url:", BASE_URL);

const defaultNextFetchConfig = {
  revalidate: 3600,
  tags: ["footer-data"],
};

type URL = Parameters<typeof fetch>[0];
type FetchConfig = Parameters<typeof fetch>[1];

async function extendedFetch(url: URL, config?: FetchConfig) {
  const response = await fetch(BASE_URL! + url, {
    next: defaultNextFetchConfig,
    headers: DEFAULT_HEADERS,
    ...config,
  });
  return await response.json();
}

function objectToQueryString(params?: Record<string, string>) {
  if (!params || typeof params !== "object") {
    return "";
  }

  const queryParams: string[] = [];

  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) {
      queryParams.push(
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
      );
    }
  }

  return queryParams.length > 0 ? `?${queryParams.join("&")}` : "";
}

export const api = {
  get: async (
    url: URL,
    config?: FetchConfig,
    params?: Record<string, string>
  ) => {
    return await extendedFetch(url + objectToQueryString(params), {
      method: "GET",
      ...config,
    });
  },
  post: async (
    url: URL,
    config?: FetchConfig,
    params?: Record<string, string>
  ) => {
    const response = await extendedFetch(url + objectToQueryString(params), {
      method: "POST",
      ...config,
    });
    return response;
  },
};
