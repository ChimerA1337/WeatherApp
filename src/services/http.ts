import { ErrorKind } from "../models/weather";

export class ApiError extends Error {
  kind: ErrorKind;
  status?: number;

  constructor(kind: ErrorKind, message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

export async function fetchJson(
  url: string,
  timeoutMs = 10000,
  extraHeaders: Record<string, string> = {},
): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json", ...extraHeaders },
    });
    if (!response.ok) {
      throw new ApiError(
        "server",
        `The weather service answered with HTTP ${response.status}.`,
        response.status,
      );
    }
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiError("network", "The request timed out. Try again.");
    }
    throw new ApiError("network", "Could not reach the server. Check your internet connection.");
  } finally {
    clearTimeout(timer);
  }
}
