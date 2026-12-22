import { keptPhoto } from "@/lib/content/file-store";

/** The photos that are kept in the folder next to the site. With Sanity they come from there instead. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const jpeg = await keptPhoto((await params).name);
  if (!jpeg) return new Response(null, { status: 404 });
  /* A photo is called after what is in it, so under this name it can never be another one. */
  return new Response(jpeg, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
}
