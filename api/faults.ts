import type { IncomingMessage, ServerResponse } from "node:http";
// Relative ".js" imports (instead of @workspace/* package names) so Vercel's
// Node runtime can load the compiled shared code without a bundler.
import { ListFaultsQueryParams, ListFaultsResponse } from "../lib/api-zod/src/generated/api.js";

type JsonResponse = Record<string, unknown> | unknown[];

function sendJson(response: ServerResponse, status: number, body: JsonResponse): void {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(body));
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }

  const url = new URL(request.url ?? "/", "http://localhost");
  const query = Object.fromEntries(url.searchParams.entries());
  const parsed = ListFaultsQueryParams.safeParse(query);

  if (!parsed.success) {
    sendJson(response, 400, { error: parsed.error.message });
    return;
  }

  try {
    // Imported lazily: lib/db throws at import time when DATABASE_URL is missing,
    // and we want that to surface as a 503 instead of crashing the function.
    const { faultDataSource } = await import("../lib/db/src/repositories/faults.js");
    const faults = await faultDataSource.list(parsed.data);
    sendJson(response, 200, ListFaultsResponse.parse(faults));
  } catch (error) {
    console.error("Fault search is temporarily unavailable.", error);
    sendJson(response, 503, { error: "Fault search is temporarily unavailable." });
  }
}
