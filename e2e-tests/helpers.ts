type QueryValue = string | string[] | boolean;

type ApiFetchOptions = {
  path: string;
  queryParameters?: Record<string, QueryValue>;
  includeAuth?: boolean;
};

function getRequiredEnvironment(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getBaseUrl() {
  return getRequiredEnvironment("BASE_URL");
}

export function apiFetch({
  path,
  queryParameters = {},
  includeAuth = true,
}: ApiFetchOptions) {
  const baseUrl = getBaseUrl();
  const url = new URL(`${baseUrl}${path}`);

  for (const [key, value] of Object.entries(queryParameters)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        url.searchParams.append(key, item);
      }
    } else {
      url.searchParams.set(key, String(value));
    }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (includeAuth) {
    headers["Application-User-Id"] = getRequiredEnvironment(
      "APPLICATION_USER_ID",
    );
  }

  return fetch(url, { headers });
}
