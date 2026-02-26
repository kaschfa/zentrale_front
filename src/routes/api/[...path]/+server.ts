import type { RequestHandler } from "@sveltejs/kit";

const UPSTREAM = "http://localhost:3000";

const forward: RequestHandler = async ({ request, params, fetch, url }) => {
  const path = params.path ?? "";
  const upstreamUrl = `${UPSTREAM}/${path}${url.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  const res = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body,
  });

  return new Response(res.body, {
    status: res.status,
    headers: res.headers,
  });
};

export const GET = forward;
export const POST = forward;
export const PUT = forward;
export const PATCH = forward;
export const DELETE = forward;
export const OPTIONS = forward;
