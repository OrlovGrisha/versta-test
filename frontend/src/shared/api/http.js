const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5232";

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function extractErrorMessage(response) {
  try {
    const problem = await response.json();
    return problem.detail ?? problem.title ?? `Ошибка запроса (${response.status})`;
  } catch {
    return `Ошибка запроса (${response.status})`;
  }
}

async function request(path, { body, headers, ...options } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError(response.status, await extractErrorMessage(response));
  }

  if (response.status === 204) return undefined;

  const text = await response.text();
  return text ? JSON.parse(text) : undefined;
}

export const http = {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) => request(path, { method: "POST", body }),
};
