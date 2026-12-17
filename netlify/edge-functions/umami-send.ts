import type { Context } from "https://edge.netlify.com";

const UMAMI_COLLECT = "https://gateway.umami.is/api/send";

export default async (request: Request, context: Context) => {
  const headers = new Headers(request.headers);

  headers.delete("host");

  const clientIp =
    context.ip || request.headers.get("x-nf-client-connection-ip") || "";
  if (clientIp) headers.set("x-umami-client-ip", clientIp);

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  return fetch(UMAMI_COLLECT, { method: request.method, headers, body });
};

export const config = { path: "/kc/api/send" };
