import { getCollection } from 'astro:content';

export const prerender = false;

export async function GET() {
  return new Response('Hello from Astro + Cloudflare!');
}
