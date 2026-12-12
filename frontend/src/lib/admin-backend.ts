import "server-only";

import { headers } from "next/headers";
import { adminApiBase } from "@/lib/admin-api-base";

export async function adminFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const authorization = (await headers()).get("authorization");
  if (!authorization?.startsWith("Basic ")) throw new Error("Admin sign-in required.");

  const requestHeaders = new Headers(init?.headers);
  requestHeaders.set("Authorization", authorization);
  if (typeof init?.body === "string" && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(`${adminApiBase}${path}`, {
    ...init,
    headers: requestHeaders,
    cache: "no-store",
    redirect: "error",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Admin API request failed (${response.status}): ${body.slice(0, 240)}`);
  }

  if (response.status === 204) return null as T;
  return (await response.json()) as T;
}
