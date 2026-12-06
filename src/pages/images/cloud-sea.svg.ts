import * as cloudSea from "@/lib/cloud-sea";
import { svg } from "ascii.rest/svg";
import type { APIRoute } from "astro";

// A single frame for first paint, reduced motion, and browsers without scripts.
export const GET: APIRoute = () =>
  new Response(svg(cloudSea, { seconds: 0, fps: 1, scale: 5, dark: true }), {
    headers: { "Content-Type": "image/svg+xml" },
  });
